# P7 release candidate | 2026-12-24

Local production build on Windows, Node 24.16.0, Next.js App Router, Chromium 156.0.8078.4. See [run instructions](../../../README.md) and [source decisions](../../DECISIONS.md). No public deployment.

## Hardware measurement

The [native run](hardware.json) used an Intel Core 7 150U and Intel Graphics through ANGLE Direct3D 11, 1280 x 900 CSS pixels at DPR 1. A fresh browser context on loopback reported a 222 ms document load and a first WebGL color clear at 762 ms. This is a browser cold start against a running local server. It excludes server startup and does not measure the first fully presented image.

After four seconds of warmup, the test scrolled bottom to top and back three times. It recorded WebGL color clears in normal demand mode with the diagnostics panel disabled. Approximately 60 submissions per second were observed. The test measures CPU-side frame submission intervals, not GPU completion or display FPS.

| Round | Time | Submissions | Median | p95 | Maximum | Experience commits |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 8.018 s | 481 | 16.6 ms | 18.4 ms | 20.7 ms | 10 |
| 2 | 8.018 s | 481 | 16.7 ms | 17.7 ms | 18.6 ms | 12 |
| 3 | 8.018 s | 481 | 16.7 ms | 17.8 ms | 18.7 ms | 12 |

The experience component committed at chapter and UI boundaries. After settling, submission count stayed unchanged for 700 ms and increased on pointer movement. The opening [baseline](baseline.json) used 58,886 triangles versus 71,522 in [P6](../phase-6/baseline.json), with 39 draws in both samples. Open grass blades save 12,636 triangles. No additional textures, transparency layers or postprocessing were needed.

## Regression evidence

The [browser suite](browser-summary.json) uses SwiftShader independently of the GPU run. [Software timing](software.json) shows substantial stalls even after adaptive resolution drops to 0.75. Use the videos for visual sequencing only. The continuous diagnostics mode differs from normal demand rendering. [Resource counts](world-resources.json) track three complete journeys. Stable counts indicate no observed growth in renderer geometry and texture allocations. They do not rule out all memory leaks.

| View | Desktop | Portrait | What to inspect |
| --- | --- | --- | --- |
| Garden | [Opening](garden.png) | [Portrait](portrait-garden.png) | Silver foliage, roots and a moon behind the foreground |
| Sanctuary | [Vault](sanctuary.png) | [Portrait](portrait-sanctuary.png) | Pointed arches, interrupted rays and distant bridge |
| Seal | [Dormant](dormant.png) | [Portrait](low-dormant.png) | Continuous curved boundary before separation |
| Fracture | [Rupture](rupture.png) | [Portrait](low-rupture.png) | Illuminated cut faces and offset rings |
| Crossing | [Below](below.png) | [Portrait](low-below.png) | Lower world through the physical breach |
| Ritual | [Peak](corruption-peak.png) | [Portrait](low-corruption-peak.png) | Crimson incisions, suspended stones and decaying rings |
| Throne | [Ending](throne.png) | [Portrait](portrait-throne.png) | Recess, pale horizon, exact final words and return control |

[Route](bidirectional.webm), [seal](fracture-bidirectional.webm), [ritual](corruption-bidirectional.webm) and [repeated traversal](world-bidirectional.webm) recordings include diagnostic overlays. Additional evidence includes [fallback](webgl-fallback.png), [context loss](context-lost.png), [compact portrait](compact-320.png) and [compact landscape](compact-568.png).

## Scope and limitations

Native scroll and history, camera continuity, keyboard focus, interrupted travel, skip, reduced motion, touch emulation, responsive controls, simulated visibility changes, WebGL loss, recovery, blocked initialization and the JavaScript-free story are covered. Physical phone performance, display presentation timing, Firefox, Safari and a formal accessibility audit remain unverified. No audio. Foliage and petals are static, glass is opaque and mist is shader shading on a distant plane. The work is procedural and stylized.
