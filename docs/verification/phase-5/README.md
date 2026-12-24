# Phase 5 verification - 2026-11-21

Scope: all six reversible ritual corruption behaviors and transition to the quiet throne. Final artistic refinement remains Phase 6.

## Implementation and evidence

| Behavior | Implementation | Visual evidence |
| --- | --- | --- |
| Shadow propagation | Branching architectural-coordinate masks grow vertically over stone and dark monuments | [Growth](corruption-growth.png), [peak](corruption-peak.png) |
| Sacred geometry decay | Glyph emission erodes, 24 solid ring sectors detach and tilt | [Growth](corruption-growth.png), [peak](corruption-peak.png) |
| Crimson leakage | Thin emissive incisions inside dark surface masks, rather than screen tint | [Peak](corruption-peak.png), [portrait peak](low-corruption-peak.png) |
| Fragmentation | 32 instanced altar blocks separate into a coherent rising/curling field | [Growth](corruption-growth.png), [peak](corruption-peak.png) |
| Spatial instability | Bounded smooth spatial warp; reduced mode uses 30% amplitude | [Peak](corruption-peak.png), [low/reduced](low-corruption-peak.png) |
| Environmental response | Ambient/key light fall, crimson local light grows, fog tightens, existing debris shifts | [Peak](corruption-peak.png), [release](corruption-release.png) |
| Silence | Structural motion freezes by .80, crimson/oppression reach zero by .92 | [Silence](corruption-silence.png), [portrait silence](low-corruption-silence.png) |

[Early omen](corruption-omen.png) retains restrained sanctuary witnesses. Low/reduced captures use the `low-corruption-` prefix. These are original procedural approximations: the shadows are surface shader masks, not volumetric smoke or simulated roots. Geometry, materials and broader environment fidelity still await Phase 6.

[Corruption ascent/descent video](corruption-bidirectional.webm) records continuous travel in both directions; a [sample frame](corruption-video-frame.png) was extracted and inspected. Standard and low/reduced state and actual first-shard instance matrices are saved in [standard samples](corruption-samples.json) and [low samples](low-corruption-samples.json). Browser assertions compare the same positions reached in reverse, check direct jumps, skip, final text, one renderer and absence of page/console/shader errors.

## Seven mandatory views and regressions

[Garden](garden.png), [sanctuary](sanctuary.png), [dormant seal](dormant.png), [rupture](rupture.png), [physical crossing](crossing.png), [high corruption](corruption-peak.png), [throne](throne.png). Chapter captures also have `portrait-` variants. Fracture captures retain all five stages, below-world reveal, reverse traversal and low tier. The full-world recording is [here](world-bidirectional.webm); route/input recording is [here](bidirectional.webm).

## Verification procedure

From the root: `node node_modules/typescript/bin/tsc --noEmit`, `node node_modules/eslint/bin/eslint.js .`, `node node_modules/vitest/vitest.mjs run`, `node node_modules/next/dist/bin/next build`, then `node node_modules/@playwright/test/cli.js test`. Equivalent pnpm scripts are in the root README. Tests start their own production server on port 3001, preserve any preview on 3000 and stop the test server afterward.

35 unit tests pass, including five new corruption tests for stage bounds/continuity, deterministic reconstruction, source altar occupancy, frozen ending state and conservative camera/deformation clearance. Lint, typecheck and production build pass. Low/reduced corruption preflight passed; the full suite contains 15 tests. Final browser outcome and visual completion are appended after the suite finishes.

## Environment and limits

Windows 11; Chromium 156.0.8078.4; Node 24.16.0; explicit SwiftShader software WebGL; DPR 1. Standard corruption viewport 1100x800; low/reduced 390x844; repeated world 1280x900. Host inventory Intel Core 7 150U / Intel Graphics, but the host GPU is not exercised. World seed 7319, altar seed 51021. No new dependencies or external assets.

[Baseline](baseline.json), [fracture cost](fracture-samples.json) and [repeated resources](world-resources.json) retain the combined world's measurements. Software frame intervals are not hardware FPS; reduced-demand zero samples do not mean zero cost. Instance populations are fixed; geometry/texture counts do not represent every allocation or GPU memory. Physical mobile/touch, hardware GPU performance, Safari/Firefox and OS backgrounding are unverified. No final-art or hardware performance acceptance is claimed.


Initial full-run correction: the foundation baseline test exceeded its 45-second overall budget after gathering 117 samples, resizing and reaching the narrative. The trace showed the narrative rendered, not an initialization/shader failure. Its timeout alone was increased to 90 seconds for two renderer loads, sampling and navigation; all assertions remain. A targeted rerun is required before completion. The initial execution history will be retained.


Visual inspection so far: all seven mandatory desktop viewpoints opened, plus standard/portrait corruption growth, peak, release and silence, early omen, below-world crossing reveal and a sampled corruption recording frame. Surface incisions, detached ring/altar blocks and surviving cathedral silhouettes are visible. Final central copy is exact, crimson is absent at the endpoint, and prior garden/sanctuary/fracture views remain intact. This establishes the procedural implementation, not Phase 6 artistic completion.


Full run: 14/15 passed in 10.7 minutes, with only the baseline timeout. Repeated-world test passed in 3.6 minutes; three round trips retained one renderer and 21 geometries / 1 texture, no errors. All fourteen chapter screenshots were opened and inspected. A final shader gate removes residual mask coverage when shadow is zero; geometry, timeline and later-stage visuals are unchanged. The rebuilt artifact passes typecheck/lint/build; both corruption modes and baseline are rerun on that artifact. Initial summary: [full run](browser-initial-summary.json).


## Final result

All 15 unique browser checks verified across the initial full run and final-build targeted rerun. The final three checks passed; baseline took 47.4 seconds under its corrected 90-second budget. No checks were removed. See [combined summary](browser-summary.json), [final rerun](browser-final-summary.json) and [source hashes](source-manifest.json). Git base is 87acb00 with existing uncommitted Phase 3/4 work preserved; hashes identify the final Phase 5 sources. This is not a single clean full-suite run.

Three full round trips preserved one renderer, 21 geometries and 1 texture, with zero page/console errors. World sample: 40 draws, 41,948 triangles, software p95 362.50 ms. Final-build peak and low/reduced silence captures were opened again. Seven desktop and seven portrait chapter views, corruption stage sets and recording sample have been visually inspected. All eight P5 tasks accepted within this scope; hardware performance and Phase 6 artistic completion remain open. No Phase 6 feature was implemented.
