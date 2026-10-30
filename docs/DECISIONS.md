# Decision Register

Reconciled 2026-10-29 against the complete MASTER_PROMPT.md and the subsequent Phase 1 and Phase 2 authorizations. Required = brief/user instruction; selected = implementation choice; open = discovery to resolve in its owning phase. Implementation status is tracked in ROADMAP.md and the phase records below.

| ID | Status | Decision and evidence | Consequences / verification |
| --- | --- | --- | --- |
| D01 | Updated authorization | Planning handoff complete; user explicitly authorized P1 and P2 on 2026-10-29 | P2 verified; stop before P3 |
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

## P2 decisions - 2026-10-29

- One per-experience JourneyController owns native position/history and mutable displayed progress. React subscribes only to chapter/start thresholds; frame invalidation is separate. The camera rig is the sole camera writer. No state/animation dependency was added.
- A monotone-height analytic route with a 257-sample arc-length table supplies continuous position/look target. This is a tested calibration path; P3 may adjust composition while preserving monotonicity and continuity tests.
- Navigation writes native scroll, saves existing history metadata and adds same-document entries. Fresh/reload enters at zero; back/forward and resize preserve normalized progress. Only an actual scroll-range change triggers repositioning. User input cancels programmatic travel without preventDefault. Entry gating waits for initialized scroll and first camera positioning.
- Chapter buttons target start + 0.002 (except zero) to avoid native pixel rounding selecting the previous chapter at a boundary. Tests capture settled interior chapter samples.
- Move narrative access to server-rendered /story and retain a no-JavaScript narrative. A full-document return link deliberately starts a new journey; browser Back restores saved progress. This avoids route-cache scroll ownership ambiguity.
- Reduced motion snaps travel and disables pointer offset/ambient animation; skip is immediate. Native touch wording conflict is resolved as D14, not through inverted touch input.
- Calibration geometry reuses shared buffers/material ownership. Repeated arches establish depth and travel only; they do not satisfy P3's distinct environments.

History behavior references: [HTML navigation/history](https://html.spec.whatwg.org/dev/nav-history-apis.html), [scrollRestoration](https://developer.mozilla.org/en-US/docs/Web/API/History/scrollRestoration), [pageshow](https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event). Installed Next guides were read before edits. Actual production tests, rather than documentation alone, verify implemented behavior.
