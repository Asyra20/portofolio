# Phase 4 verification - 2026-11-20

Scope: sacred sky fracture and crossing in the existing five-chapter graybox. Phase 5 corruption and Phase 6 final art are not complete.

## Reproduce

Use the commands in the root README. Build first, then run `node node_modules/@playwright/test/cli.js test`. Tests own production port 3001 and explicitly use SwiftShader. Open the development preview with `?diagnostics=1`, or `?diagnostics=1&quality=low` for the reduced geometry tier. Scroll upward from the bottom, traverse the fracture in both directions, and inspect the actual garden during the brief downward glance.

Pure checks: 30 unit tests, including both geometry tiers, deterministic stages/transforms, camera continuity, solid wall geometry, 501 sampled camera clearances per tier with responsive/pointer offsets, and tilted-ring clearance. Typecheck, ESLint and production build pass.

## Visual evidence

| Required view | Evidence | Scope |
| --- | --- | --- |
| Moonlit garden | [garden](garden.png) | Graybox tree, vegetation and ruins |
| Forgotten sanctuary | [sanctuary](sanctuary.png) | Real architecture and depth |
| Seal before rupture | [dormant](dormant.png), [awakening](awakening.png) | Closed curved ceiling, glyph activation |
| Seal rupture | [failure](failure.png), [rupture](rupture.png) | Seams, thick separated surfaces, misaligned rings |
| Physical crossing | [crossing](crossing.png) | Clear passage, depth beyond the seal |
| Failed ritual | [ritual](ritual.png), [beyond](beyond.png) | Existing fragmented cathedral; not six corruption effects |
| Empty throne | [throne](throne.png) | Monumental ending and exact final line |

[Below](below.png) shows the actual garden through the cleared seal; [portrait below](low-below.png) preserves that reveal. Low-tier stages use the `low-` filename prefix. The `portrait-` chapter views resize an existing standard-tier renderer, verifying responsive framing without reallocating its tier. The dedicated low-stage tests start directly in low quality.

Recordings: [fracture forward/reverse](fracture-bidirectional.webm), [full repeated traversal](world-bidirectional.webm), [native route](bidirectional.webm). Recordings contain diagnostics; still captures hide that panel. Stage screenshots were opened and inspected, including the wall-emission correction. All seven mandatory desktop viewpoints and a [sampled fracture video frame](fracture-video-frame.png) were opened and inspected. All seven portrait chapter captures and all low-tier fracture stages were also opened and inspected.

## Cost and limitations

Chromium 156.0.8078.4, Windows 11, Node 24.16.0, explicit SwiftShader, DPR 1. Host inventory: Intel Core 7 150U / Intel Graphics, but that GPU is not used by these tests. Stage viewport 1100x800; low/reduced 390x844; repeated world 1280x900. World seed 7319; fracture layout 47031; dust 47032.

[Baseline](baseline.json), [standard samples](fracture-samples.json), [low samples](low-fracture-samples.json), [resource history](world-resources.json) retain actual counts and timings. Render counts are sampled from the previous rendered frame; they are not total allocations or a GPU memory measurement. Standard and portrait draw counts differ with culling and framing, so these are not an equal-viewport performance comparison. Low geometry reduces angular/radial subdivisions from 10/4 to 5/2, ring segments 128 to 64, and particles 120 to 40, while retaining all 24 pieces and thickness. No optional full-screen postprocessing pass was added.

Software frame intervals do not certify hardware FPS. Reduced-demand mode can report zero samples, which is not zero rendering cost. Physical GPU/mobile, physical touch, Safari/Firefox and OS backgrounding remain unverified. Final visual polish is deferred. No external asset or audio was added.

## Browser execution record

The initial full run passed 12/13 tests; the repeated-world test timed out after 300 seconds during portrait screenshots, after completing three stable round trips. See [initial summary](browser-initial-summary.json). Its budget was increased to 480 seconds without removing assertions. The final targeted rerun covers this test, both fracture tiers and both narrative fallbacks following the shader/copy correction. Final results follow below.


Rerun detail: both fracture tiers and both narrative fallbacks passed on the final build. The world test then exposed a resize/event-order race in automation: a programmatic jump was sent before the browser delivered the viewport resize, whose existing controller policy correctly restores the prior normalized position. The test now waits two animation frames after setViewportSize, explicitly checks that the prior endpoint is preserved, then begins portrait traversal. Only the world test is rerun after this test-only correction. No assertions or chapter captures were removed. The intermediate four-pass/one-failure result is retained in browser-targeted-summary.json.


Final result: corrected world test passed in 4.5 minutes with all three round trips and fourteen chapter captures. All 13 unique checks are verified across runs; this is not a single clean full-suite execution. See [combined summary](browser-summary.json), [intermediate rerun](browser-targeted-summary.json) and [final world result](browser-final-world-summary.json). Both final-build fracture tiers and both narrative fallback checks passed before the test-only resize synchronization fix. Resource counts stayed at 19 geometries / 1 texture across all three loops, with one renderer and no errors. Baseline software p95 306.70 ms; fracture sample 326.50 ms. The exact final world sample is retained in world-resources.json. P4 accepted within software-WebGL verification scope; physical hardware acceptance remains open.
