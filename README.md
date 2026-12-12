# 3D Genius

GitHub-ready update with a cohesive professional SVG icon system.

## Included
- Custom vector icon family for navigation and major actions
- Premium neon glow, active states and motion
- Improved visual polish on cards and buttons
- All V4 pages and functionality retained
- Netlify and PWA files included

## Deploy
Replace the current repository files with everything in this package and commit to `main`.
Netlify will publish automatically.

## Important
This is a working front-end release. Real AI generation, photogrammetry, authentication,
cloud storage, payments and model processing require backend services and API keys.

## Photo-to-3D preview

Photo generation runs locally in a WebGPU browser with shader-f16 support.
The first generation requires downloading roughly 840 MB of model weights.
Use one well-lit photo with a plain background. Generated STL files use the
selected longest dimension in millimetres. Video reconstruction is pending.

The original [TripoSR model and code](https://github.com/VAST-AI-Research/TripoSR)
are by Tripo AI and Stability AI and are distributed under the MIT licence.
The [browser ONNX export](https://huggingface.co/dcharlot65-aurasense/triposr-onnx-web)
is downloaded from its source and is labelled Apache-2.0 on its model card.
