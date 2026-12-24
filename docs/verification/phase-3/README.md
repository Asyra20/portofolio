# Phase 3 verification

Implemented 2026-11-09; verification resumed 2026-11-10. Source: working tree based on `87acb00`. Scope is the complete five-chapter graybox, not final art or signature effects.

## Visual evidence

| View / progress | Desktop | Portrait (reduced motion) |
| --- | --- | --- |
| Garden / .04 | [Tree, moon and garden](garden.png) | [Portrait](portrait-garden.png) |
| Sanctuary / .28 | [Vaults, bridge and glyphs](sanctuary.png) | [Portrait](portrait-sanctuary.png) |
| Seal approach / .42 | [Curved boundary](seal-before.png) | [Portrait](portrait-seal-before.png) |
| Seal structure / .48 | [Thickness anchor](seal-structure.png) | [Portrait](portrait-seal-structure.png) |
| Crossing corridor / .53 | [Open graybox passage](crossing-corridor.png) | [Portrait](portrait-crossing-corridor.png) |
| Ritual / .70 | [Fragmented cathedral](ritual.png) | [Portrait](portrait-ritual.png) |
| Throne / 1 | [Empty throne and exact final line](throne.png) | [Portrait](portrait-throne.png) |

These fourteen captures were opened and visually inspected. Shapes remain recognizable, world geometry stays present through transitions, controls remain readable and portrait framing retains the landmarks. The three seal views and ritual view are static structural anchors, not verified fracture stages or six corruption behaviors. The broad seal surface and primitive botanical/architectural joins deliberately remain graybox fidelity.

[World traversal recording](world-bidirectional.webm), [sampled recording frame](video-frame.png), [navigation recording](bidirectional.webm), [camera samples](route-samples.json). Recordings preserve actual continuous camera travel; screenshots temporarily hide only optional diagnostics. The sampled frame was inspected, rather than claiming full manual playback of every recording frame.

Additional evidence: [desktop opening](desktop.png), [portrait opening](mobile-reduced.png), [touch emulation](touch-route.png), [fallback](webgl-fallback.png), [context loss](context-lost.png).

## Checks and measurements

Commands use installed local binaries (equivalent to the package scripts):

```powershell
node node_modules/typescript/bin/tsc --noEmit
node node_modules/eslint/bin/eslint.js .
node node_modules/vitest/vitest.mjs run
node node_modules/next/dist/bin/next build
node node_modules/@playwright/test/cli.js test
```

TypeScript, ESLint, all 22 unit tests and production build passed on 2026-11-10. Units include deterministic layouts, finite transforms, atmosphere reversal, final-line threshold, landmark bounds and seal corridor clearance for desktop/portrait/pointer offsets. Existing progress/camera/rendering-policy checks remain intact.

Browser coverage includes native wheel/keyboard/scrollbar, chapter controls, interruption, touch emulation, history/reload/resize, reduced motion, fallback/context recovery, exact ending/removal on descent, renderer persistence and three round trips. The long world test allows 300 seconds for 66 settled waypoints, fourteen screenshots and video encoding under software WebGL; this is a test-run budget, not a performance target.

The final suite runs its own `next start` server on port 3001 with `reuseExistingServer: false`. An earlier resumed run discovered a user development preview on port 3000; its results are not counted as production verification. That preview was preserved and the suite was rerun against the isolated production server. The no-JavaScript test now uses the configured base URL too.

[Entry baseline](baseline.json) and [three-round-trip resource samples](world-resources.json) record actual observations. Shared geometry/texture counts remain 6/1 across sampled trips; this is bounded resource evidence, not a full GPU memory-leak proof. Geometry is batched by chapter, shape and material, with fixed instance counts and renderer frustum culling. All chapters remain resident for continuity and lower-world visibility.

Environment: Windows 11, Node 24.16.0, Chromium 156.0.8078.4 with explicit ANGLE SwiftShader software WebGL, DPR 1; baseline 1440x900, chapter recording 1280x900, portrait 390x844, seed 7319. Host inventory is Intel Core 7 150U / Intel Graphics; tests do not use that GPU. Software p95 values in the JSON are not hardware FPS and do not meet or certify final performance targets.

## Corrections and limits

Browser review exposed a duplicate snapshot calculation that suppressed the final line during animated travel; both paths now share `journeySnapshot`, with a regression test. Automated touch was paced like a human drag and its scrollend listener moved before release. Native scrollbar release now settles before a separate direct-jump assertion. These preserve native inputs rather than overriding them.

The initial long run exceeded its 180-second test budget on software rendering; the exhaustive test now has a documented 300-second budget. An attempted escalated rerun on 2026-11-09 was not executed because automatic approval review hit a usage limit; it was not a safety rejection. Verification resumed on 2026-11-10.

Physical mobile/touch, Safari/Firefox, host-GPU performance and OS-level backgrounding remain unverified. Graybox completion does not claim fracture animation, directed lower-world reveal, all six corruption behaviors, polished foliage/materials/atmosphere, adaptive quality tiers or final-art acceptance. No new dependencies, external assets or deployment were added.

## Final outcome - 2026-11-10

**11/11 production browser tests pass**, zero skips/failures/flakes, 385.8 seconds: [saved summary](browser-summary.json). Typecheck, lint, 22 unit tests and production build pass. P3 is complete with the explicit hardware limits above; P4 remains unstarted. Entry baseline: 25 draws, 73,348 triangles, p95 321.10 ms; final throne sample: 33 draws, 41,180 triangles, p95 359.40 ms. Both use software rendering; no hardware performance claim. Test server uses port 3001 and is stopped after verification; the user preview on port 3000 is preserved.
