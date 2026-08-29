# Galactic Core — Three.js

A generative starfield with a noise-displaced point tube drifting through it.
Every reload produces a different piece.

**[Live demo](https://franpiaggio.github.io/galactic-core-threejs/)**

Drag to orbit the camera. Press `d` to save the current frame as a PNG.

```sh
npm install
npm run dev
```

## What it uses

Three.js `0.143.0`, pinned, and nothing else at runtime. Vite for the dev server
and the build.

| Piece | What it does here |
|---|---|
| `WebGLRenderer` | WebGL 2 context, `preserveDrawingBuffer` so the frame can be saved |
| `ShaderMaterial` + `Points` | The star field — one draw call, custom GLSL, `AdditiveBlending` |
| `BufferGeometry` | Per-star attributes: position, colour, scale, and two ray parameters |
| `CylinderGeometry` | The tube, open-ended, displaced vertex by vertex with Perlin noise |
| `PointsMaterial` | Renders the displaced cylinder as vertex-coloured points |
| `EffectComposer` + `RenderPass` | The post-processing chain |
| `UnrealBloomPass` | The glow — the piece is mostly this |
| `BokehPass` | Depth of field, at a very small aperture |
| `SMAAPass` | Antialiasing, only when the device has no WebGL 2 |
| `OrbitControls` | Damped camera drag, with pan and zoom disabled |

The shaders are hand-written GLSL: a vertex stage that sizes each star by
`gl_PointSize` with distance attenuation, and a fragment stage that draws the
glow and the ray flares inside the point sprite.

## Structure

| File | Role |
|---|---|
| `src/main.js` | Scene, camera, renderer, post-processing chain, animation loop |
| `src/stars.js` | Star field: buffer geometry, per-star attributes, shader material |
| `src/tube.js` | Noise-displaced cylinder rendered as points, in two looping segments |
| `src/shaders/` | GLSL vertex and fragment shaders for the stars |
| `src/noise.js` | Perlin improved noise |
| `src/utils.js` | Random helpers and the colour palette |

## A note on the star count

The star field allocates its buffers from an explicit count. An earlier version
of this code sized the position array as `count` rather than `count * 3` while
writing three floats per star, so two thirds of the writes fell outside the
array and were silently dropped — it drew a third of the stars it asked for.
The count here is the number actually drawn.
