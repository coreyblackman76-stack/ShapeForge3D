import { buildStl, checkMesh, transposeTokens } from "./mesh-data.mjs";

const byId = id => document.getElementById(id);
const button = byId("generateMesh");
const status = byId("meshStatus");
const result = byId("meshResult");
const camera = byId("photoScanCamera");
const files = byId("photoScanInput");
const video = byId("videoScanInput");
const size = byId("meshSize");
const modelBase = "https://huggingface.co/dcharlot65-aurasense/triposr-onnx-web/resolve/main/";
let selection;
let mesh;
let stopPreview;

for (const input of [camera, files, video]) {
  input.addEventListener("change", () => {
    if (input.files[0]) selection = input.files[0];
  }, true);
}

async function pixels(photo) {
  const bitmap = await createImageBitmap(photo);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  try {
    const scale = 448 / Math.max(bitmap.width, bitmap.height);
    const width = bitmap.width * scale;
    const height = bitmap.height * scale;
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 512, 512);
    ctx.drawImage(bitmap, (512 - width) / 2, (512 - height) / 2, width, height);
    const rgba = ctx.getImageData(0, 0, 512, 512).data;
    const count = 512 * 512;
    const rgb = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      for (let c = 0; c < 3; c++) rgb[c * count + i] = rgba[i * 4 + c] / 255;
    }
    return rgb;
  } finally {
    bitmap.close();
  }
}

async function infer(photo) {
  if (!navigator.gpu) throw new Error("This browser does not support WebGPU.");
  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter?.features.has("shader-f16")) {
    throw new Error("This device does not support the graphics features needed by this model.");
  }
  const [{ default: isosurface }, ort] = await Promise.all([
    import("https://esm.sh/isosurface@1.0.0"),
    import("https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/ort.webgpu.bundle.min.mjs")
  ]);
  ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/";
  const options = { executionProviders: ["webgpu"] };
  async function runModel(name, inputs) {
    const session = await ort.InferenceSession.create(modelBase + name, options);
    try {
      return await session.run(inputs);
    } finally {
      await session.release();
    }
  }
  const image = new ort.Tensor("float32", await pixels(photo), [1, 3, 512, 512]);
  status.textContent = "Loading the image encoder and processing your photo…";
  const { tokens } = await runModel("encoder_fp16.onnx", { image });
  const image_tokens = new ort.Tensor("float32", transposeTokens(tokens.data, tokens.dims), [1, 1025, 768]);
  status.textContent = "Loading the 3D model and reconstructing the object…";
  const { scene_codes } = await runModel("backbone_fp16.onnx", { image_tokens });
  const triplane = new ort.Tensor("float32", scene_codes.data, [3, 40, 64, 64]);
  const resolution = 64;
  const plane = resolution * resolution;
  const density = new Float32Array(resolution ** 3);
  const step = 1.74 / (resolution - 1);
  const decoder = await ort.InferenceSession.create(modelBase + "decoder_fp16.onnx", options);
  try {
    for (let start = 0; start < density.length; start += plane) {
      const values = new Float32Array(plane * 3);
      for (let index = 0; index < plane; index++) {
        const cell = start + index;
        values[index * 3] = (cell % resolution) * step - .87;
        values[index * 3 + 1] = (Math.floor(cell / resolution) % resolution) * step - .87;
        values[index * 3 + 2] = Math.floor(cell / plane) * step - .87;
      }
      const output = await decoder.run({ triplane, points: new ort.Tensor("float32", values, [plane, 3]) });
      density.set(output.density.data, start);
    }
    const surface = isosurface.marchingCubes([resolution, resolution, resolution], (x, y, z) => {
      if (x === 0 || y === 0 || z === 0 || x === resolution - 1 || y === resolution - 1 || z === resolution - 1) return 25;
      return 25 - density[x + y * resolution + z * plane];
    }, [[0, 0, 0], [resolution, resolution, resolution]]);
    if (!surface.cells.length) throw new Error("No surface was found. Try a clearer photo of a single object.");

    status.textContent = "Reconstructing the surface colours…";
    const colors = new Float32Array(surface.positions.length * 3);
    for (let start = 0; start < surface.positions.length; start += plane) {
      const vertices = surface.positions.slice(start, start + plane);
      const values = Float32Array.from(vertices.flat(), value => value * step - .87);
      const { color } = await decoder.run({
        triplane,
        points: new ort.Tensor("float32", values, [vertices.length, 3])
      });
      if (color?.data.length !== values.length) throw new Error("Unexpected surface colour output.");
      colors.set(color.data, start * 3);
    }
    return { ...surface, colors };
  } finally {
    await decoder.release();
  }
}

async function showPreview(surface) {
  const [three, { OrbitControls }] = await Promise.all([
    import("https://esm.sh/three@0.179.1"),
    import("https://esm.sh/three@0.179.1/examples/jsm/controls/OrbitControls.js")
  ]);
  const target = byId("meshPreview");
  const geometry = new three.BufferGeometry();
  geometry.setAttribute("position", new three.Float32BufferAttribute(surface.positions.flat(), 3));
  const color = new three.Color();
  const linearColors = new Float32Array(surface.colors.length);
  for (let i = 0; i < surface.colors.length; i += 3) {
    color.setRGB(surface.colors[i], surface.colors[i + 1], surface.colors[i + 2], three.SRGBColorSpace);
    color.toArray(linearColors, i);
  }
  geometry.setAttribute("color", new three.BufferAttribute(linearColors, 3));
  geometry.setIndex(surface.cells.flat());
  geometry.center();
  geometry.computeVertexNormals();
  const viewer = new three.WebGLRenderer({ alpha: true, antialias: true });
  viewer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new three.Scene();
  const view = new three.PerspectiveCamera(42, 1, .1, 2000);
  view.position.set(85, 70, 120);
  const material = new three.MeshBasicMaterial({ side: three.DoubleSide, vertexColors: true });
  scene.add(new three.Mesh(geometry, material));
  target.replaceChildren(viewer.domElement);
  const controls = new OrbitControls(view, viewer.domElement);
  const draw = () => viewer.render(scene, view);
  const observer = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = target;
    if (!width || !height) return;
    view.aspect = width / height;
    view.updateProjectionMatrix();
    viewer.setSize(width, height);
    draw();
  });
  observer.observe(target);
  controls.addEventListener("change", draw);
  return () => {
    observer.disconnect();
    controls.dispose();
    geometry.dispose();
    material.dispose();
    viewer.dispose();
    target.replaceChildren();
  };
}

button.addEventListener("click", async () => {
  if (!selection?.type.startsWith("image/")) {
    status.textContent = "Choose or take a photo first. Video reconstruction is in development.";
    return;
  }
  const photo = selection;
  button.disabled = true;
  for (const input of [camera, files, video]) input.disabled = true;
  stopPreview?.();
  mesh = undefined;
  result.hidden = true;
  try {
    mesh = await infer(photo);
    const checks = checkMesh(mesh);
    byId("meshCheck").textContent = Object.values(checks).some(Boolean)
      ? `Mesh check: ${checks.openEdges} open edges, ${checks.nonManifoldEdges} non-manifold edges, ${checks.degenerate} collapsed triangles. Inspect or repair in your slicer.`
      : "Mesh check: no open edges, non-manifold edges or collapsed triangles detected.";
    result.hidden = false;
    status.textContent = "Colour preview ready. Set a size before saving the geometry as STL.";
    try {
      stopPreview = await showPreview(mesh);
    } catch {
      status.textContent = "Model ready. Preview unavailable on this device. You can still save the STL.";
    }
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
    for (const input of [camera, files, video]) input.disabled = false;
  }
});

function modelFile() {
  if (!mesh || !size.reportValidity()) return null;
  return new File([buildStl(mesh, size.valueAsNumber)], "3D-Genius-model.stl", { type: "model/stl" });
}

byId("downloadMesh").addEventListener("click", () => {
  const file = modelFile();
  if (!file) return;
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const share = byId("shareMesh");
share.hidden = !(navigator.share && navigator.canShare?.({
  files: [new File([""], "model.stl", { type: "model/stl" })]
}));
share.addEventListener("click", async () => {
  const file = modelFile();
  if (!file) return;
  try {
    await navigator.share({ files: [file] });
  } catch (error) {
    if (error.name !== "AbortError") status.textContent = "Sharing is unavailable. Use Download STL to save the model.";
  }
});
