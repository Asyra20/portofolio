# Decision Register

Reconciled against the complete MASTER_PROMPT.md; updated for the Phase 3 authorization of 2026-11-09 and verification on 2026-11-10. Required = brief/user instruction; selected = implementation choice; open = discovery to resolve in its owning phase. Implementation status is tracked in ROADMAP.md and the phase records below.

| ID | Status | Decision and evidence | Consequences / verification |
| --- | --- | --- | --- |
| D01 | Updated authorization | User explicitly authorized P3 on 2026-11-09 after P1/P2 completion | Complete/verify five-chapter graybox; stop before P4 |
| D02 | Resolved | MASTER_PROMPT.md now present; all 1,943 lines read | Missing-source blocker removed; requirement coverage in ROADMAP.md |
| D03 | Required | One continuous five-chapter world and camera (§§3–4, 7, 10) | One persistent canvas; spatial groups and overlap; P3 identity/traversal checks |
| D04 | Required | Next.js App Router/TypeScript/React/Three/R3F/Tailwind; prefer pnpm (§6) | Supersedes initial Vite proposal; exact compatible versions verified in P1 |
| D05 | Required | Start at native document bottom; p = 1 − scrollTop/maxScroll (§3) | Central normalization with clamp/zero range and inverse chapter mapping; P2 tests |
| D06 | Selected | One displayed-progress sample, continuous constrained curve and arc-length pacing | Prevent camera/effect phase drift; verify joins, monotone ascent and frame-rate independence |
| D07 | Required | Entire graybox before polish; sky fracture first | P3 gates P4; split master signature phase into P4/P5 without changing priorities |
| D08 | Selected within required geometry | Thick segmented curved fragments plus GLSL seams; limited translucency (§§4, 9.3) | Supersedes mask-only possibility; five stages, lower-world view and safe physical crossing verified in P4 |
| D09 | Required | Corruption derives from normalized progress, including all six behaviors (§4 IV, §§9.4, 11) | Supersedes speculative event/choice state machine; no invented ritual gameplay; P5 reversal tests |
| D10 | Selected | Keep core landmarks; bounded nearby detail and shared asset ownership | Avoid complex streaming initially; preserve below-world reveal and measure resource stability |
| D11 | Required | Semantic navigation, touch, reduced motion, skip, narrative fallback (§14) | Implement early, verify P2/P7; essential navigation cannot depend on WebGL/pointer |
| D12 | Required targets / open hardware | Approx. 60 FPS desktop, at least 30 FPS supported mobile (§13) | P1 device inventory/budgets; P7 production measurements; no guaranteed performance claim |
| D13 | Selected | Fresh/reload begins at bottom; back-forward restores normalized progress; resize preserves p | Avoid implicit browser/controller competition; P2 hydration/history/bfcache tests |
| D14 | P2 disposition verified in emulation | Retain SWIPE UP TO ASCEND plus explicit finger-down native-scroll explanation and Ascend control | Native touch is never inverted; touch emulation passes, physical phone remains unverified |
| D15 | Selected | Procedural-first original landmarks and repeated interrupted-arc glyph grammar | Cohesive original world without paid/extracted assets; P6 visual/provenance review |
| D16 | Optional | Local original/licensed ambient audio only if useful (§11) | Default muted, explicit activation, accessible controls; omission is acceptable |
| D17 | Required | Current agent/model only (§0) | No delegated agents or model switching |
| D18 | Availability recorded | Impeccable not listed among available session skills (§12) | Continue with explicit art direction; do not install or block planning for it |
| D19 | P1 verified | Next 16.4.3, React 19.3.1, R3F 9.8.2, Three 0.186.1, Tailwind 4.3.3; pnpm 10.34.9 and Node 24 | Registry peers checked; install/lockfile, typecheck and build pass. No additional state/animation packages needed. |
| D20 | P1 tooling tradeoff | Keep ESLint 9.39.5 despite upstream deprecation | ESLint 10 produced peer conflicts with Next's import/react/a11y plugins; 9 passes lint without peer conflicts. Revisit on compatible upstream releases. |
| D21 | P1 verified scope | Fixed responsive camera and simple original procedural geometry | Enough to validate actual renderer/depth/lifecycle. Not a completed chapter; continuous scroll camera remains P2. |
| D22 | P1 verification limit | Automated Chromium with explicit SwiftShader | No connected browser available; actual render screenshots inspected, but no physical GPU/mobile FPS claims. |
| D23 | P1 verified | demand rendering for reduced motion; never for hidden/lost; bounded frame delta/DPR | Pure scheduling tests plus browser motion/visibility/context checks pass. No per-frame React state updates. |
| D24 | P1 verified | Reuse renderer on context restoration; remount only for explicit retry | Actual extension loss/restoration test retains identity; retry creates exactly one replacement canvas. |

## Dependency sources checked during P1

Registry metadata supplied exact versions, engines and peer ranges. Official [Next installation guidance](https://nextjs.org/docs/app/getting-started/installation) and [R3F installation guidance](https://r3f.docs.pmnd.rs/getting-started/installation) informed the React/R3F pairing; actual compatibility was then checked by installation and production build. Next dev added its bundled-doc guidance to AGENTS.md; preserve that alongside project rules.

## Superseded assumptions

The initial missing-source plan proposed Vite, possible lasting ritual choices and an underspecified sky mask. These are superseded by D04, D09 and D08. Chapter names, palettes, narrative, interaction direction and acceptance criteria are now known. Historical checkpoint entries remain evidence of what was known then, not current instructions.

## Future decision record

Record date, source/evidence, alternatives, selected approach, affected phases/files and verification implications. Update all impacted documents together. Distinguish creative requirements from tunable choices (exact camera coordinates, effect windows, fonts, DPR, fragment counts and resource budgets). Do not ask for routine technical approval when the brief already authorizes an implementation choice.

## P3 decisions — 2026-11-09

- Preserve the verified continuous camera route and arrange landmarks around it. World-space y anchors 0/16/36/43/59 make one connected vertical world; no scene switches. Named chapter groups remain resident so adjacent structures and the lower world persist.
- Seed 7319 produces repeatable tree foliage, vegetation and ritual fragments. Batch each chapter by five reusable shapes and surface material. One additional custom geometry is the curved thick seal; a finite authored instance population and frustum culling bound work. No dependency or lockfile changes.
- Seal anchor is a closed curved annulus, 1.4 units thick, with a radius-12 static corridor centered at z=17. This deliberately tests spatial scale/clearance before P4 adds fragmentation and synchronized opening. A permanently open graybox corridor is not the completed sacred sky fracture.
- Pure atmosphere sampling blends midnight/navy/violet/burgundy/near-black and reduces crimson emission toward V. Major structures stay static; the detached IV pieces are corruption anchors, not the six P5 behaviors.
- Add exact final line above progress 0.94 and remove on descent. Signal and render-frame snapshot paths use the same helper; a browser-discovered mismatch was corrected and regression-tested.
- World owner disposes shared geometries/materials; each InstancedMesh separately disposes its instance buffers. Verify repeated journeys and context recovery, not just component source.
- Keep procedural graybox fidelity explicit: smooth botanical topology, weathering, mist/petals, glass, animated glyphs, fracture and corruption remain later phases. Preserve the seven required viewpoints as graybox evidence without relabeling static anchors as completed effects.
- P3 verification uses an isolated production server on port 3001 and refuses server reuse. A detected development preview on port 3000 demonstrated that implicit reuse could mislabel development evidence as production; preserve the preview and test the built artifact separately.

## P2 decisions - 2026-10-29

- One per-experience JourneyController owns native position/history and mutable displayed progress. React subscribes only to chapter/start thresholds; frame invalidation is separate. The camera rig is the sole camera writer. No state/animation dependency was added.
- A monotone-height analytic route with a 257-sample arc-length table supplies continuous position/look target. This is a tested calibration path; P3 may adjust composition while preserving monotonicity and continuity tests.
- Navigation writes native scroll, saves existing history metadata and adds same-document entries. Fresh/reload enters at zero; back/forward and resize preserve normalized progress. Only an actual scroll-range change triggers repositioning. User input cancels programmatic travel without preventDefault. Entry gating waits for initialized scroll and first camera positioning.
- Chapter buttons target start + 0.002 (except zero) to avoid native pixel rounding selecting the previous chapter at a boundary. Tests capture settled interior chapter samples.
- Move narrative access to server-rendered /story and retain a no-JavaScript narrative. A full-document return link deliberately starts a new journey; browser Back restores saved progress. This avoids route-cache scroll ownership ambiguity.
- Reduced motion snaps travel and disables pointer offset/ambient animation; skip is immediate. Native touch wording conflict is resolved as D14, not through inverted touch input.
- Calibration geometry reuses shared buffers/material ownership. Repeated arches establish depth and travel only; they do not satisfy P3's distinct environments.

History behavior references: [HTML navigation/history](https://html.spec.whatwg.org/dev/nav-history-apis.html), [scrollRestoration](https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration), [pageshow](https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event). Installed Next guides were read before edits. Actual production tests, rather than documentation alone, verify implemented behavior.


## 2026-11-20 - Phase 4 sacred fracture

User authorized Phase 4; stop before Phase 5. Keep one canvas and the existing camera writer. Replace the static annulus with 24 seeded, curved, closed pieces (1.4 world-unit thickness). Pure progress functions own activation, failure, radial opening and light; no time-integrated explosion state. Opening is complete at p=.445, before physical crossing. Both quality tiers use identical piece transforms and retain solid side walls.

Three partial ritual rings misalign through bounded rotations. Original polar glyphs and seams use a shared shader; surface-only seam emission avoids flat pink side walls. Backlights and depth-tested dust provide the reveal without a postprocessing dependency. Dispose owned geometry/materials explicitly. Low quality reduces tessellation and particles (120 to 40), selected once per renderer lifetime so resize does not churn GPU resources.

The camera position route remains unchanged. A quintic target envelope from p=.475 to .645 briefly looks toward the actual garden below, peaking at .555. The fracture and camera share this pure envelope. Reduced motion preserves this essential spatial reveal while removing interpolation and ambient drift. Sampled triangle clearance covers both geometry tiers, all responsive camera setbacks and pointer extremes; ring clearance has a separate conservative bound.

Software Chromium verification measures correctness and resource residency, not hardware FPS. Physical GPU/mobile performance remains a release limitation. Cathedral geometry beyond the breach remains Phase 3 graybox; six corruption behaviors are explicitly deferred to Phase 5. No external assets, dependencies or lockfile changes.


## 2026-11-21 - Phase 5 ritual corruption

User authorized Phase 5; stop before Phase 6. Replace the static ritual chapter rendering with owned opaque procedural materials and deterministic instance transforms, preserving the camera, scroll controller, fracture and other chapters. Use surface-coordinate masks for branching shadow growth and narrow crimson leakage instead of screen overlays or smoke. The 32-block altar and 24-sector ceremonial ring are bounded authored populations; damage follows shared progress fields, not random per-frame trajectories.

Freeze structural damage after .80, then fade crimson/oppression to zero by .92. Reassembling the ritual during ascent would contradict the abandoned aftermath, so reconstruction occurs only on descent. Keep essential displacement in reduced motion but reduce spatial warping to 30 percent; no time-driven particles, flashing, shaking or audio. Low quality reduces arc tessellation while retaining all six behaviors. Borrow world geometries, own effect materials/extra geometries and dispose instance buffers explicitly. The fixed finite batches use conservative uncullable bounds for safe moving instances; record combined render cost rather than claiming hardware targets from SwiftShader.

No dependency, lockfile, external asset or master prompt changes. Phase 6 still owns final botanical/architectural/material polish and final visual fidelity.

## 2026-12-24 - P6 artistic refinement

Use a distant world-space sky plane behind the meshes so the lunar disc, low mist and final horizon have parallax. Drive the material's live uniforms from displayed progress. An initial render showed the moon persisting above the seal when updating the input uniforms object. Keep glass opaque with a cool reflective finish to avoid transparency sorting, and use procedural mineral bands instead of texture downloads. A separate seeded stream isolates ornament from the layout. Halve canopy facets and omit paired grass blades on low quality. Preserve the camera path and widen portrait projection by up to 6.5 degrees. Keep the work silent. Software video encoding competes with SwiftShader, so retain viewport-sized PNGs and encode smaller motion references.

## 2026-12-24 - P7 production readiness

Use demand rendering because all structural motion derives from progress and the only remaining interpolation is in the rig. Avoid rebuilding identical ritual batch transforms during pointer motion. Three-sided open grass blades replace capped cones, retaining instancing. Reuse existing materials and the texture-free sky, with no additional transparent pass or postprocessing. Avoid continuous density oscillation using separate pressure and recovery thresholds. Keep software regression tests independent from a dedicated hardware test. Count color-buffer submissions and experience commits during native scroll instead of claiming display FPS from diagnostic samples.

The first P7 route recording exposed a transient false graphics failure. R3F mounts canvas fallback children on supported browsers too. Removed the side effect in those children. Renderer configuration failures propagate to the scene error boundary, while context loss and restoration keep their own listeners. A startup MutationObserver now checks for an intermediate unavailable state in addition to the simulated failure and retry tests.
