# Phase 2 verification — 2026-10-29

Scope: reverse native scroll, continuous camera route and accessible navigation. Geometry is a route calibration study, not the five-chapter graybox or final artwork.

## Results

- Production build, TypeScript and ESLint pass.
- 17 unit tests pass, covering rendering policy, progress/inverse mapping, zero range, chapter boundaries, camera continuity/reversibility/monotonicity, damping and projected depth parallax.
- All 10 production Chromium browser tests pass in 67.0 seconds, zero failures/skips/flakes: [saved summary](browser-summary.json).
- After refining screenshot settling/capture styling, both affected route/touch tests pass again in 27.8 seconds. Runtime code is unchanged from the full passing suite.
- Inputs verified: wheel, real scrollbar drag, Home/End, keyboard chapter activation, controls, navigation interruption and emulated native touch. Reload, back/forward, narrative return, resize, reduced motion, fallback, context loss/restoration and renderer identity pass.

Commands: `npx --yes pnpm@10.34.9 build`, `npx --yes pnpm@10.34.9 test:browser`; local `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/eslint/bin/eslint.js .`, `node node_modules/vitest/vitest.mjs run`. Browser tests launch and stop their production server. No new dependencies were added.

## Rendered evidence

- [Desktop entry](desktop.png), [portrait reduced motion](mobile-reduced.png), [touch route](touch-route.png).
- Route: [0%](route-0.png), [20%](route-20.png), [40%](route-40.png), [60%](route-60.png), [82%](route-82.png), [100%](route-100.png).
- [Forward/reverse recording](bidirectional.webm), [sampled video frame](video-frame.png), [camera/progress samples](route-samples.json).
- [WebGL fallback](webgl-fallback.png), [context loss](context-lost.png).

Desktop, portrait, route and touch captures and a sampled recording frame were opened and inspected. Actual WebGL geometry remains visible along the route; controls remain readable. Clean route captures hide only the optional diagnostic overlay; recording retains diagnostics. This evidence does not satisfy the seven final-art views required in later phases.

## Environment and limits

Windows 11 host inventory: Intel Core 7 150U / Intel Graphics. Test browser: Chromium 156.0.8078.4, explicitly using ANGLE SwiftShader software WebGL. Node 24.16.0, pnpm 10.34.9. Desktop baseline 1440×900 at DPR 1; portrait/touch 390×844; traversal recording 1000×700.

[Measured baseline](baseline.json): 34 draw calls, 8,966 triangles, 7 geometries, 1 texture; rolling software p95 frame time 90.00 ms over 104 samples. This is a calibration-entry resource measurement, not hardware FPS, final-world timing or a performance-target pass. Later route frames cull different geometry.

Physical phone/touch, host GPU performance, Safari/Firefox and OS-level backgrounding remain unverified. Touch emulation preserves native direction: finger down moves the document upward. Required SWIPE UP TO ASCEND copy is accompanied by this explanation and an Ascend button. Browser history is tested; actual bfcache adoption is browser-dependent. Final chapters, fracture, corruption, polish and full-world repeated resource measurements remain pending.

Phase 2 is complete under its explicit device-verification limits. Phase 3 requires the next instruction. No Git repository is initialized; source changes and master hash are recorded in [the phase ledger](../../PHASES.md).
