# THE SKY WAS NEVER REAL — Roadmap

Updated 2026-10-29. **P0–P2 complete; implementation 2 of 7 phases verified.** The foundation and bidirectional camera route are implemented and tested. P3–P7 remain unstarted; calibration geometry is not the five-chapter artwork.

## Authority, objectives and scope

MASTER_PROMPT.md is the authoritative creative/technical brief. Following the Roadmap First planning handoff, the user explicitly authorized Phases 1 and 2. Phase 2 is verified; stop before P3 until the next instruction.

Deliver an original, locally runnable and production-buildable cinematic artwork: **THE SKY WAS NEVER REAL**, tagline “Every miracle has a price. Every heaven has a secret.” Preserve WONDER → UNEASE → HORROR → REVELATION → SILENCE through one continuous world. The viewer begins beneath a beautiful moonlit sky, ascends through sacred architecture, breaks/crosses the false sky, witnesses failed ritual corruption, and finds an empty monumental throne. Gothic occult dark fantasy and tragic supernatural anime atmosphere guide composition; no copied franchise imagery or conventional website layout.

Mandatory mechanics: begin at the document bottom; native scroll upward ascends, downward reverses; one persistent WebGL world; continuous camera and real 3D parallax; five meaningful chapters; thick spatial sky fracture and physical crossing; deterministic reversible corruption; accessible chapter controls, reduced motion, transition skipping and meaningful WebGL narrative fallback.

## Implementation strategy

Next.js App Router + TypeScript + React + Three.js/R3F + Tailwind; pnpm preferred. Use Drei, GLSL and compatible post-processing selectively. GSAP/ScrollTrigger are optional, never competing animation authorities. Verify versions in P1. No backend, paid APIs, database, authentication or unnecessary state library.

One native scroll controller computes p = clamp(1 − scrollTop/maxScroll, 0, 1), handling zero range. A single displayed-progress sample drives the camera and all major transformations. Use pure timeline math, seeded procedural generation, continuous authored camera curves, shared GPU resources and refs for frame updates. Explicit thick curved fragments form the seal; shader detail supports their geometry. Corruption has six progress-derived channels, not invented player-choice gameplay. ARCHITECTURE.md defines ownership, lifecycle, restoration and quality choices.

## Phase dependencies

**P0 → P1 → P2 → P3 → P4 → P5 → P6 → P7.**

P1 supplies the renderer and client boundary. P2 establishes scroll/camera contracts. P3 proves the complete five-chapter world before polish. P4 proves fracture/crossing and reserves its GPU budget. P5 adds corruption and the transition to silence. P6 refines all chapters. P7 validates the integrated release. Accessibility, performance and regression checks begin early and recur at every milestone.

Mapping to the master prompt's §15: P1–P3 correspond directly; this roadmap splits its signature-effects Phase 4 into P4 (fracture) and P5 (corruption/ending); P6 corresponds to artistic refinement; P7 to production hardening. This preserves the requested priority order while making signature systems independently verifiable.

## P0 — Source reconciliation and planning

- [x] Inspect repository; identify documentation/master prompt and absence of application files.
- [x] Read all 1,943 lines of MASTER_PROMPT.md, including all chapters and acceptance criteria.
- [x] Replace provisional stack, missing-source assumptions and invented ritual gameplay with authoritative requirements.
- [x] Reconcile all six planning documents, requirement coverage, dependencies, risks and definitions of done.
- [x] Check document structure, local links, implementation task status and absence of application changes.

Deliverables: ROADMAP.md, DESIGN.md, ARCHITECTURE.md, AGENTS.md, docs/PHASES.md and docs/DECISIONS.md.

Verification: document audit and requirement trace below; evidence in docs/PHASES.md. No application tests/build or rendered verification apply.

Definition of done: all master-prompt requirement groups have phase ownership and verification criteria; planning contradictions are resolved or explicitly tracked; no implementation is begun. Complete. Hardware availability and exact package versions are P1 discoveries, not missing creative requirements.

## P1 — Executable Next.js foundation

Dependency: P0 and explicit user instruction to begin Phase 1.

- [x] Inspect current files again; preserve unrelated changes; establish compatible dependencies and pnpm lockfile.
- [x] Create Next.js App Router shell, strict TypeScript, Tailwind, client rendering boundary and one persistent R3F canvas.
- [x] Render real test geometry with perspective/depth, semantic overlay and stable viewport resizing.
- [x] Implement loading/error boundary, meaningful WebGL narrative fallback, motion preference plumbing and context-loss/retry handling.
- [x] Establish diagnostics, shared resource ownership, DPR cap and hidden-tab timing behavior.
- [x] Add lightweight test tooling and dev/typecheck/lint/test/build/start scripts; create README.md with actual commands and prerequisites.
- [x] Inventory available browser/GPU/devices; record baseline performance and initial resource budgets.

Deliverable: locally runnable foundation with visible real geometry and working failure/resizing states.

Verification: clean install, typecheck, lint, smoke test, production build/start; inspect rendered geometry, resize and forced graphics failure; record console and resource baseline.

Definition of done: the application runs locally and in production mode, geometry visibly renders, semantic fallback works, checks pass and actual available test hardware is recorded. A blank canvas or screenshot-only substitute is insufficient. Mark unavailable hardware checks explicitly, not as passes.

Verified result: typecheck/lint/build pass; 4 unit and 5 production Chromium tests pass; dev/start return HTTP 200; desktop/portrait/fallback screenshots inspected. Baseline: 29 draws, 8,834 triangles, 7 geometries, 1 texture. Software WebGL p95 58.60 ms is not a physical-GPU FPS result. Physical mobile, host GPU, Safari/Firefox and OS-level backgrounding remain unverified. Details and screenshots: docs/verification/phase-1/README.md. ESLint 9 upstream deprecation is a documented compatibility limitation, not an unresolved peer conflict.

## P2 — Reverse scroll, camera and navigation

Dependency: P1.

- [x] Create native scroll space; initialize at the bottom before reveal; normalize/clamp progress and handle zero range/overscroll.
- [x] Implement coherent reload/back-forward policies, resize progress preservation and hydration reveal gating.
- [x] Author continuous ascending camera path, smooth orientations, depth-separated parallax and restrained pointer offset.
- [x] Share displayed progress across camera/effects; avoid double smoothing and competing writers.
- [x] Map chapter ranges; implement keyboard-accessible chapter navigation, interruptible DESCEND AGAIN and skip-intense-transition controls through native scroll.
- [x] Add exact initial hint copy; test touch direction conflict and accessible Ascend control without silent input inversion.
- [x] Implement reduced-motion travel and focus behavior; verify all input modes and no horizontal overflow.
- [x] Test normalization, clamps, zero range, chapter mapping, inverse navigation and camera interpolation/continuity.

Deliverable: a working bidirectional scroll-controlled route with real depth and accessible controls.

Verification: wheel, touch, keyboard, scrollbar and direct-jump matrix; cold/reload/history/resize tests; forward/reverse video; inspect near/far object parallax and motion preferences.

Definition of done: bottom entry is stable without a visible jump, upward scroll advances and downward reverses, navigation and resize preserve the model, camera has no unintended discontinuities, and pure math tests pass. Physical-touch checks must be recorded or explicitly limited; the hint mismatch must have a documented disposition.

Verified result: 17 unit tests and all 10 production Chromium tests pass, along with typecheck, lint and build. Wheel, native scrollbar, keyboard, navigation interruption, history, reload, resize and emulated touch pass. Forward/reverse recording and route captures are in docs/verification/phase-2/. Physical touch remains unverified; required touch wording is retained with an explicit native-gesture explanation and Ascend control. Calibration arches validate travel, not chapter completion.

## P3 — Complete five-chapter graybox

Dependency: P2. No substantial artistic polish until this milestone passes.

- [ ] Stage I — THE MOONLIT OATH (0–20%): recognizable procedural tree/moon/garden, foreground vegetation and distant ruins.
- [ ] Stage II — THE FORGOTTEN SANCTUARY (20–40%): monumental columns, arches, bridges, ritual rings/platforms and original glyph grammar.
- [ ] Stage III — THE SEVENTH SEAL (40–60%): curved boundary with thickness, crossing corridor and realm visible beyond.
- [ ] Stage IV — THE UNBOUND RITUAL (60–82%): fragmented cathedral/altars/rings with corruption surface anchors and negative space.
- [ ] Stage V — THE THRONE WITHOUT GOD (82–100%): recognizable monumental empty throne/altar, rings/arches, quiet composition and exact final line.
- [ ] Integrate overlapping spatial transitions, smooth palette/fog cues, chapter labels and final descend action in one persistent world.
- [ ] Establish shared-resource lifecycle, bounded detail residency, transition visibility and camera clearance; preserve lower world for later breach views.
- [ ] Verify all chapters in either direction, jumps, portrait framing and repeated resource sampling.

Deliverable: complete five-chapter graybox with distinguishable landmarks, real spatial travel and narrative destination.

Verification: five chapter captures, full bidirectional route, renderer identity and resource diagnostics; inspect foreground/midground/background depth and each transition.

Definition of done: all five named environments are recognizable and reachable, the throne ends the journey, no blank chapter/transition or camera teleport occurs, and one renderer persists. Fracture/corruption are not claimed complete by their graybox anchors. Five identical labeled boxes do not qualify.

## P4 — Sacred sky fracture and physical crossing

Dependency: P3. Highest signature-effect priority.

- [ ] Build seeded curved fracture segments with front/back faces and edge thickness; prototype in the actual camera route.
- [ ] Integrate original glyph activation, embedded ritual rings, emissive seams and restrained membrane shading.
- [ ] Author dormant boundary, awakening, structural failure, rupture and crossing as deterministic progress stages.
- [ ] Separate fragments and misalign rings in 3D; synchronize opening clearance with camera/near-plane/pointer corridor.
- [ ] Show actual corrupted architecture beyond; briefly frame the beautiful world below through the breach.
- [ ] Add controlled ivory/crimson backlighting, depth-aware particles and optional bloom/distortion within measured cost.
- [ ] Preserve thick geometry and crossing on low quality/reduced motion; verify direct jumps and reconstruction on descent.

Deliverable: integrated signature reveal with genuine physical passage through a substantial celestial seal.

Verification: dormant/awakening/failure/rupture/crossing captures, side/edge thickness inspection, forward/reverse video, clearance samples and shader/GPU timing checks. Test fast scrubbing and navigation past the crossing.

Definition of done: all five stages are readable; fragments separate spatially; camera crosses safely; lower world and dark realm establish enclosure; descent reconstructs the boundary coherently. No screen-overlay-only substitute, clipping, blank reveal or known shader failures. Primary focal hierarchy survives every quality tier.

## P5 — Ritual corruption and transition to silence

Dependency: P4; uses the shared progress/camera/material contracts.

- [ ] Implement surface-bound shadow tendril propagation.
- [ ] Implement sacred glyph/ring decay and controlled detachment.
- [ ] Implement narrow crimson emissive leakage within dark material.
- [ ] Implement instanced fragmentation on deterministic coherent motion fields.
- [ ] Implement bounded spatial deformation preserving architectural readability.
- [ ] Implement environmental lighting, silhouette, atmosphere and debris response.
- [ ] Seed restrained anomalies in II/III, intensify IV, then fade crimson/motion into V's monumental throne reveal.
- [ ] Test repeatability, reverse reassembly, direct jumps, reduced motion, shader correctness and combined fracture/corruption cost.

Deliverable: coherent failed-ritual realm and gradual transition to the still, empty throne.

Verification: tests compare identical progress reached directly/forward/backward; capture all six behaviors and high-intensity composition; record IV→V and reverse video.

Definition of done: all six behaviors function and reverse predictably; corruption reads as supernatural ritual decay, not digital glitches/smoke/fire; architecture remains legible; the ending loses aggressive crimson and movement. No invented ritual choices or irreversible events. Fracture and prior navigation regressions remain passing.

## P6 — Artistic refinement across the complete journey

Dependency: P5. Refine from actual rendered evidence, not source code alone.

- [ ] Refine tree silhouette, branching, foliage, grass, flowers/petals, mist, monuments and distant celestial depth.
- [ ] Refine sanctuary gothic modules, weathered materials, glass-like fragments, original glyphs/energy paths and subtle anomalies.
- [ ] Refine fracture composition and crossing as the principal cinematic moment.
- [ ] Refine corrupted cathedral remains and the throne's original throne/altar/monument silhouette, negative space and pale light.
- [ ] Integrate restrained typography, final exact line, navigation and fading hints; no conventional site layout.
- [ ] Author mobile framing, landmark scale, text/control placement and tiered detail; tune reduced-motion variants.
- [ ] Review all transitions for smooth light/palette/motion changes and real depth.
- [ ] Decide optional audio from suitable original/licensed local assets; if included, muted by default with explicit activation and accessible controls.
- [ ] Create ASSET_ATTRIBUTION.md recording external sources/licenses/creators/restrictions, or explicitly procedural-only visuals; include fonts/audio where used.

Deliverable: coherent original art direction in every chapter with no unreported placeholders.

Verification: seven mandatory captures plus transition video, desktop/portrait, low/high quality and reduced motion; apply DESIGN.md rubric; re-run prior functional checks.

Definition of done: all chapters meet their named visual identity, the fracture remains dominant, corruption is tragic and supernatural, the throne is monumental/empty/still, exact final text is present, and readability/originality/provenance checks pass. Optional omitted audio is recorded, not treated as a missing mandatory feature.

## P7 — Production hardening and release readiness

Dependency: P6.

- [ ] Run all §16 acceptance checks, typecheck, lint, unit tests and production build/start; fix implementation errors.
- [ ] Verify desktop/mobile inputs, navigation after jumps, reload/history, resize, focus, reduced motion, skip controls and no critical horizontal overflow.
- [ ] Inspect shader compilation, browser console, context loss/recovery and meaningful graphics fallback.
- [ ] Measure cold load and warmed production traversal; optimize adaptive DPR, instancing, polygons, texture residency, transparency and post-processing from evidence.
- [ ] Repeat journeys and sample renderer/resource counts to detect leaks; inspect React update frequency and hidden-tab behavior.
- [ ] Finalize README with overview/stack/prerequisites/install/dev/build/start/controls/compatibility/limitations and asset attribution.
- [ ] Produce final evidence/report separating completed features, procedural approximations, unverified hardware and known limitations.

Deliverable: locally runnable release candidate, reproducible documentation and verification evidence. Hosting/deployment is not required by this brief.

Verification: full regression matrix, seven final captures, traversal recordings, resource/performance report and clean production commands on the available environment.

Definition of done: all mandatory functional, visual, technical and accessibility criteria pass on the documented supported matrix; no known critical runtime/shader/navigation failures; production build/start succeeds; measured limitations are explicit. Unavailable physical hardware cannot be reported as tested or guaranteed supported.

## Requirement coverage and final acceptance

| Master source | Requirement group | Owner and verification |
| --- | --- | --- |
| §§0, 6, 7, 15, 19 | Local Next app, maintainability, one canvas, no service dependency | P1/P7 install, build/start, lifecycle/console review |
| §§1, 2, 5, 21, 22 | Original tragic gothic art, emotional arc, no conventional site/copyright copies | P3/P6 visual rubric and source/asset review |
| §3, §§7.2, 10, 11 | Bottom entry, reverse/native scroll, continuous camera, true parallax, navigation, reversibility | P2/P3 math and browser input/history/resize tests; traversal video |
| §4 Chapter I, §§8, 9.1 | Procedural sacred tree, moonlit garden and atmospheric motion | P3 graybox; P6 opening/material/depth inspection |
| §4 Chapter II, §9.2 | Monumental sanctuary, original glyph activation and anomalies | P3/P4/P6 sanctuary capture and reversible activation |
| §4 Chapter III, §9.3 | Five-stage thick 3D fracture, physical crossing, lower-world reveal/reconstruction | P4 stage captures, geometry clearance and reverse video |
| §4 Chapter IV, §9.4 | All six procedural corruption behaviors | P5 deterministic tests, behavior captures, IV→V video |
| §4 Chapter V, §9.5 | Empty monumental throne, silence, exact final line, DESCEND AGAIN | P3/P5/P6 silhouette/text check and P2/P7 return traversal |
| §§8, 11, 18 | Procedural/licensed assets, optional muted local audio, documentation | P6 attribution/audio review; P1/P7 README and command checks |
| §12 | Impeccable refinement if available | Not listed in session skills; use explicit design brief; revisit only if available during refinement |
| §§13, 16.3 | Practical performance, mobile framing, reuse/disposal, no frame rerender churn | P1 baseline; P3–P7 resource/timing and device reviews |
| §§14, 16.4 | Keyboard/touch, contrast, motion alternative, skip, narrative fallback, no strobing | P1/P2 foundations; P6/P7 accessibility/browser review |
| §§16.1–16.5, 17 | Functional/visual/technical acceptance, math tests, seven actual rendered views | Every milestone plus full P7 regression |
| §§18–20 | Complete source/config/dependencies/docs, honest report and priority order | P1–P7 deliverables, phase ledger, final handoff |

Final functional acceptance: all five chapters reachable; bottom start; correct ascent/descent; smooth camera; jumps do not break scrolling; resize preserves progress. Visual acceptance: recognizable garden/sanctuary/seal/ritual/throne, actual 3D fracture/crossing, cohesive depth and supernatural decay. Technical acceptance: no major crash, shader failure, implementation console error, resource leak, expensive constant React rerenders, initial-position bug, blank transition or critical overflow; production build succeeds. Accessibility acceptance: usable keyboard/touch navigation, reduced motion, meaningful fallback, readable text and no intense flashing.

## Verification policy and performance targets

Use lightweight tests for normalization/clamping/zero range, chapter mapping, inverse navigation, camera math, reversible transitions and deterministic corruption. Browser checks and actual visual inspection are mandatory where tools permit; screenshots alone do not prove continuity or performance. Seven required views and checkpoint records live in docs/PHASES.md.

Brief targets: approximately 60 FPS capable desktop and 30 FPS or better supported mobile. Proposed measurement: p95 frame interval over a warmed full ascent/descent, separate cold-load measurements and at least three repeat journeys for resource stability. Report resolution, DPR, quality, browser/GPU, hardware and run duration. Establish numeric asset/resource budgets after P1 baseline; do not invent hardware guarantees. Desktop emulation is not mobile GPU evidence.

## Risks, blockers and mitigation

| Risk | Impact | Mitigation / gate |
| --- | --- | --- |
| Hydration/history/resize races | Opening flashes ending or progress jumps | Stable spacer, reveal gating, one scroll owner, P2 lifecycle matrix |
| Touch hint vs native finger direction | Confusing/nonworking first interaction | P2 real-device test, visible Ascend/chapter control, explicit wording disposition; preserve native input |
| Camera and seal timing diverge | Camera clips or crosses a closed surface | Shared displayed progress, swept clearance samples and reduced pointer offsets in P4 |
| Spline overshoot/twist and depth precision | Motion discomfort, clipping/z-fighting | Monotone ascent, orientation checks, sensible world/clip scale in P2/P3 |
| Fracture transparency/postprocessing cost | Sorting artifacts and poor GPU performance | Thick mostly opaque fragments, limited layers, early P4 tier profiling |
| Culling removes needed world below | Reveal loses its meaning | Retain key silhouettes and lower-world visibility through crossing in P3/P4 |
| Corruption accumulates state | Different outcomes on reverse/jumps | Pure seeded channels, direct-vs-traversed equivalence tests in P5 |
| Persistent resources leak | Mobile crashes after repeated journeys | Shared ownership, reusable buffers, repeated resource measurements from P1 |
| All chapters compete for art effort | Polished opening, unfinished ending | P3 whole-world gate; fracture priority; P6 chapter-by-chapter rubric |
| Tool/GPU/mobile availability unknown | Cannot substantiate visual/FPS claims | P1 inventory, actual render inspection where available, explicit unverified matrix |
| Package compatibility or asset limits | Build failures or inconsistent art | P1 dependency check; procedural-first assets, local licensed fallbacks in P6 |

No missing-master-prompt blocker remains. P1 resolved dependency selection, available test environment and initial scene resource budgets. Physical-device performance remains open. P2 resolves the touch-hint conflict with explanatory copy and accessible controls without input inversion; actual-phone validation remains pending. Phases 1-2 were authorized and implemented; later phases are not started.

## Progress and next milestone

P0 planning and P1-P2 implementation verified. P3-P7 remain unchecked. Changed files, commands, evidence and limitations are recorded in docs/PHASES.md. MASTER_PROMPT.md remains unchanged.

Next phase after instruction: **P3 - Complete five-chapter graybox**. Build distinguishable garden, sanctuary, seal, ritual and throne environments along the verified route before artistic polish or signature-effect refinement. Update this roadmap and docs/PHASES.md after each verified phase.
