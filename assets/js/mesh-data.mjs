export function transposeTokens(data, dimensions) {
  if (dimensions.join() === "1,1025,768") return data;
  if (dimensions.join() !== "1,768,1025") throw new Error("Unexpected image encoder output.");
  const tokens = new Float32Array(data.length);
  for (let token = 0; token < 1025; token++) {
    for (let channel = 0; channel < 768; channel++) {
      tokens[token * 768 + channel] = data[channel * 1025 + token];
    }
  }
  return tokens;
}

export function buildStl({ positions, cells }, sizeMm) {
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];
  for (const point of positions) {
    for (let axis = 0; axis < 3; axis++) {
      low[axis] = Math.min(low[axis], point[axis]);
      high[axis] = Math.max(high[axis], point[axis]);
    }
  }
  const longest = Math.max(...high.map((value, axis) => value - low[axis]));
  if (!Number.isFinite(longest) || longest <= 0 || !Number.isFinite(sizeMm) || sizeMm <= 0) {
    throw new Error("A valid mesh and target size are required.");
  }
  const scale = sizeMm / longest;
  const buffer = new ArrayBuffer(84 + cells.length * 50);
  const view = new DataView(buffer);
  view.setUint32(80, cells.length, true);
  for (const [index, face] of cells.entries()) {
    const offset = 84 + index * 50;
    const [a, b, c] = face.map(vertex => positions[vertex].map((value, axis) => (value - low[axis]) * scale));
    const u = b.map((value, axis) => value - a[axis]);
    const v = c.map((value, axis) => value - a[axis]);
    const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const magnitude = Math.hypot(...normal) || 1;
    [...normal.map(value => value / magnitude), ...a, ...b, ...c].forEach((value, component) => {
      view.setFloat32(offset + component * 4, value, true);
    });
  }
  return buffer;
}

export function checkMesh({ positions, cells }) {
  const edges = new Map();
  let degenerate = 0;
  for (const [a, b, c] of cells) {
    const u = positions[b].map((value, axis) => value - positions[a][axis]);
    const v = positions[c].map((value, axis) => value - positions[a][axis]);
    if (Math.hypot(u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]) < 1e-9) {
      degenerate++;
    }
    for (const [from, to] of [[a, b], [b, c], [c, a]]) {
      const key = from < to ? `${from}:${to}` : `${to}:${from}`;
      edges.set(key, (edges.get(key) || 0) + 1);
    }
  }
  let openEdges = 0;
  let nonManifoldEdges = 0;
  for (const count of edges.values()) {
    if (count === 1) openEdges++;
    if (count > 2) nonManifoldEdges++;
  }
  return { openEdges, nonManifoldEdges, degenerate };
}
