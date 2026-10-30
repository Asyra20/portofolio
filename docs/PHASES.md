# Milestones and Verification Records

ROADMAP.md owns task status and definitions of done. This document owns checkpoint evidence. Architecture choices live in DECISIONS.md; milestone summaries here do not override roadmap gates.

| Phase | Meaningful working result | Required evidence | Status |
| --- | --- | --- | --- |
| P0 | Reconciled planning package | Document audit and master-prompt trace | Complete — documentation only |
| P1 | Runnable WebGL foundation | Build/typecheck, rendered scene, resize/fallback checks, baseline metrics | Complete — software-WebGL verification; hardware limits recorded |
| P2 | Reverse navigation and camera route | Logic tests, supported-input runs, bidirectional video | Complete - software WebGL and emulated touch; physical-device limits recorded |
| P3 | Five-chapter graybox | Chapter captures, full traversal, renderer/resource diagnostics | Not started |
| P4 | Integrated sacred sky fracture | Stage captures, reverse playback, tier timings | Not started |
| P5 | Six corruption behaviors and transition to silence | Deterministic progress tests, behavior captures, reverse traversal | Not started |
| P6 | Complete artistic experience | Visual rubric review, viewport/tier captures, prior regressions | Not started |
| P7 | Release candidate | Full requirement trace, production build, device results, limitations | Not started |

## Repeatable verification protocol

Record commit or source revision, browser/version, physical hardware, viewport, device pixel ratio, quality tier, seed, motion preference, and build mode. Traverse from each endpoint to the other, reverse around every chapter boundary and effect transition, then repeat to inspect resource growth. Test wheel, touch on actual supported hardware, keyboard, chapter controls, scrollbar, resize, background/resume, and reload. Compare current results to the previous milestone before accepting new work.

For visual checks, capture fixed journey positions with a fixed seed and ambient time; record continuous motion separately. Distinguish cold loading from warmed traversal and record p95 frame time/resource counts. P1 establishes a static scene baseline; full ascent/descent and at least three repeated journeys begin once P3 exists. P1 evidence lives in docs/verification/phase-1/ and is dated in its README. No final chapter/traversal evidence is claimed yet.

## P1 implementation checkpoint — 2026-10-29

Authorization: user explicitly requested “kerjakan phase 1.” P1 completed; no P2 world navigation or later feature work undertaken.

Implemented: Next.js App Router/TypeScript/Tailwind shell, client-only persistent R3F canvas, perspective procedural geometry, sole responsive static camera owner, loading/error/narrative fallback, live reduced-motion support, visibility-aware scheduling, bounded delta/DPR, context loss/restoration/retry and opt-in bounded diagnostics. The server-rendered five-chapter narrative remains available without JavaScript/WebGL. No remote visual assets or runtime API dependencies.

Changed/new files:

- Configuration: package.json, pnpm-lock.yaml, pnpm-workspace.yaml, tsconfig.json, next.config.ts, postcss.config.mjs, eslint.config.mjs, vitest.config.ts, playwright.config.ts, .gitignore. Next generates ignored next-env.d.ts/build output.
- App: app/layout.tsx, app/page.tsx, app/globals.css, app/icon.svg.
- Components: components/experience/experience.tsx, error-boundary.tsx, narrative.tsx.
- Rendering: world/foundation-world.tsx, lib/rendering/policy.ts, lib/rendering/browser-state.ts.
- Tests: tests/unit/rendering-policy.test.ts, tests/browser/foundation.spec.ts.
- Documentation/evidence: README.md, ASSET_ATTRIBUTION.md, all six planning docs, docs/verification/phase-1/README.md, baseline.json and four screenshots. Next dev appended its framework guidance block to AGENTS.md; project instructions were preserved.

Verification commands used `npx --yes pnpm@10.34.9` because pnpm is not globally installed:

| Command/check | Observed result |
| --- | --- |
| install (initial empty dependency state), install --frozen-lockfile | Pass; lockfile reproducible |
| typecheck | Pass |
| lint | Pass, no source errors/warnings |
| test | 4/4 unit tests pass |
| build | Production compilation/TypeScript/prerender pass |
| test:browser | 5/5 production browser tests pass; 22.1 s |
| dev + GET / | Ready; HTTP 200 |
| start + GET / | Ready; HTTP 200 |
| MASTER_PROMPT.md hash | Unchanged: 4C6050ECCAD5599E1E917B6FF7C772BFADD9DBE90F3CC6FDCF09A9BCD77EA422 |

Visual verification: captured desktop 1440×900, portrait reduced-motion 390×844, context-lost and WebGL-fallback screenshots. Opened/inspected desktop, portrait and fallback; corrected initially cropped geometry through responsive camera framing. Normal-render console assertion passed. One canvas identity survived resize/preferences/restoration; retry intentionally replaced it with exactly one canvas. Real context loss/restoration used WEBGL_lose_context. Visibility was simulated through document events and scheduling policy unit tests, not physical OS backgrounding.

Environment/baseline: Windows 11, Intel Core 7 150U / Intel Graphics inventory; Node 24.16.0, Chromium 156.0.8078.4 using **SwiftShader software WebGL**, not host GPU. 29 draw calls, 8,834 triangles, 7 geometries, 1 texture, DPR 1; rolling p95 58.60 ms over 103 samples. Initial resource guardrails and timing caveats are in docs/verification/phase-1/README.md. Hardware/mobile FPS targets are unverified; software result is not a 60-FPS pass.

Corrections: resolved a DOM-mutation lint finding, a test-helper TypeScript annotation and a context-loss test that incorrectly reacquired an invalidated extension. Replaced the latter with a retained extension handle; full rerun passed. An ESLint 10 attempt conflicted with Next plugin peer ranges; ESLint 9.39.5 is retained with upstream deprecation documented. Optional unrs-resolver install script remains unapproved; prebuilt support passes lint.

Incomplete/limits: reverse scroll, camera journey, interactive chapters, fracture, corruption and artistic refinement belong to P2–P6. No physical phone, Safari/Firefox, host-GPU FPS or full-journey memory test yet. No connected browser surface was available; project-owned automated Chromium produced actual screenshots instead. No deployment created. Owned dev/production servers stopped after verification.

Definition-of-done result: P1 passes with explicit hardware verification limits permitted by its criteria. Next phase: P2, only after the next user instruction.

## Mandatory visual states (MASTER_PROMPT.md §17)

1. Beginning of THE MOONLIT OATH: tree/moon silhouette and garden depth.
2. Midway through THE FORGOTTEN SANCTUARY: monumental architecture and original inscriptions.
3. Sky before fracture: substantial curved boundary.
4. Sky during fracture: separated geometry and controlled backlight.
5. Camera crossing: edge thickness, safe opening and view of the lower world.
6. High corruption: recognizable architecture and six supernatural decay behaviors.
7. THE THRONE WITHOUT GOD: empty monumental silhouette, restrained ivory, exact final line.

At each, inspect geometry/material visibility, depth, framing, UI readability, camera intersections, fog/light and shader artifacts. Repeat representative states at desktop/portrait sizes, low/high tiers and reduced motion. Supplement screenshots with full forward/reverse recordings and direct-jump checks. Source inspection alone cannot pass visual acceptance.

## Historical reconciliation checkpoint — 2026-10-29 (before P1)

Source: MASTER_PROMPT.md now present; all 1,943 lines read in bounded chunks after an initial full read was truncated. Workspace contains documentation only. MASTER_PROMPT.md was not edited.

Changed files: ROADMAP.md, DESIGN.md, ARCHITECTURE.md, AGENTS.md, docs/PHASES.md, docs/DECISIONS.md.

Reconciled findings: Next.js replaces provisional Vite; bottom-start/native upward scrolling is mandatory; corruption is six deterministic progress-driven behaviors, not gameplay choices; the fracture requires thick separated curved geometry, five stages, real crossing and a view of the lower world. All five named chapters, palettes, exact ending, optional audio, accessibility and master acceptance criteria now have phase ownership.

Verification passed: PowerShell document checks confirmed six files, eight P0–P7 headings with eight definitions of done, five named chapters, no checked implementation tasks, existing document references, exact final copy, six corruption channels and seven required visual states. Manual source-coverage review and `rg` stale-assumption search confirmed that prior Vite/gameplay proposals remain only as explicitly superseded history. `rg --files` confirmed only the master prompt and six planning files. No application code/configuration or dependency installation added. A patch attempt combining deletion/addition of the same file was rejected before mutation; the documentation replacement was then applied successfully with separate operations.

Application typecheck/lint/tests/build/start: not run, because the application does not exist. Rendered screenshots/FPS/GPU verification: not performed and not applicable to this documentation-only phase. Planned pnpm commands are explicitly labeled as future scripts.

Status: P0 complete; P1–P7 not started. No missing-source blocker remains. Open implementation discoveries: package compatibility, available graphics/mobile hardware, numeric resource budgets and touch-hint/native-gesture conflict. These are assigned to P1/P2 and do not block this planning handoff. Next: wait for explicit instruction to begin P1.

## Historical provisional checkpoint — 2026-10-29 (superseded)

The following records the earlier state before MASTER_PROMPT.md was supplied; its missing-source limitations are no longer current.

Changed files: ROADMAP.md, DESIGN.md, ARCHITECTURE.md, AGENTS.md, docs/PHASES.md, docs/DECISIONS.md (all newly created).

Workspace inspection: `rg --files` and `Get-ChildItem -Force` found no project files. No existing project or ancestor AGENTS.md was found in the checked workspace and drive-root locations.

Verification: six-file presence and structural checks passed; ROADMAP.md contains P0–P7 and eight explicit definitions of done. Manual cross-document review confirmed consistent phase order, provisional stack status, missing-master-prompt gate, and implementation stop. This verifies document structure, not fidelity to the unavailable master prompt.

Check limitation: the initial shell check failed on its Unicode heading delimiter match. Re-running with explicit UTF-8 reading and a delimiter-independent phase-heading pattern passed; no document changes were needed.

Application tests/build: not run; no application or build configuration exists. Visual verification: not applicable to planning documents. No application features implemented.

Incomplete: master-prompt analysis, requirement trace, chapter details, reverse-scroll semantics, ritual rules, target-device and loading/resource budgets. Limitation: the proposed art and technical choices are not approved requirements. Next: reconcile source material, then wait for the user's explicit Phase 1 instruction.

## Implementation checkpoint template

- Phase, date, and source revision:
- Implemented tasks and changed files:
- Verification commands and actual results:
- Visual evidence and reviewed viewpoints:
- Performance/device measurements:
- Regression result against previous milestone:
- Incomplete tasks, blockers, and limitations:
- Definition-of-done result and roadmap updates:
- Next phase:

## P2 implementation checkpoint - 2026-10-29

Authorization: user requested "kerjakan phase 2." Completed only the reverse-scroll/camera/navigation milestone; P3 is not started.

Implemented: native bottom initialization before canvas reveal; normalized reversible progress; one displayed sample shared by camera and geometry; arc-length-paced continuous ascending camera; bounded pointer offset; real depth-separated calibration arches; keyboard chapter controls, Ascend, interruptible DESCEND AGAIN and immediate skip; reload/history/resize policy; reduced-motion demand rendering. A dedicated server-rendered /story route preserves readable narrative access. Required touch hint remains verbatim with accurate finger-direction explanation; no native gesture inversion.

Changed/new source: lib/journey/math.ts, controller.ts, use-journey.ts; world/journey-rig.tsx, foundation-world.tsx; app/page.tsx, app/story/page.tsx, app/globals.css; components/experience/experience.tsx, narrative.tsx. Verification: tests/unit/journey-math.test.ts, tests/browser/journey.spec.ts, foundation.spec.ts, playwright.config.ts. Documentation: README.md, ROADMAP.md, DESIGN.md, ARCHITECTURE.md, AGENTS.md, ASSET_ATTRIBUTION.md, docs/PHASES.md, docs/DECISIONS.md and docs/verification/phase-2/. Dependencies and lockfile unchanged. No Git repository exists here, so no commit identifier is available.

Checks: `npx --yes pnpm@10.34.9 build` passed; direct local TypeScript (`node node_modules/typescript/bin/tsc --noEmit`), ESLint (`node node_modules/eslint/bin/eslint.js .`) and Vitest (`node node_modules/vitest/vitest.mjs run`) passed, 17/17 unit tests. `npx --yes pnpm@10.34.9 test:browser` passed all 10 production Chromium tests in 67.0 seconds, with zero skips/flakes. After refining screenshot settling and capture styling, the two affected route/touch browser tests passed again in 27.8 seconds; runtime source was unchanged. Production server is exercised by Playwright and stopped afterward.

Coverage: wheel both directions, actual scrollbar drag, Home/End, keyboard focus and chapter activation, interruptible navigation, bottom reload, same-document back/forward, narrative return, portrait resize preserving progress, reduced motion, skip/descend, touch emulation including native finger-down ascent. P1 fallback/context restoration/retry and persistent-canvas regressions remain passing. Pure tests cover zero range/clamps/inverse mapping, camera continuity/monotonicity/reversibility, damping and near/far projected parallax.

Visual evidence: desktop, portrait reduced-motion, fallback/context-loss, six route positions and touch captures; actual forward/reverse WebM plus sampled video frame and route-samples.json. Desktop/portrait/route/touch screenshots and a video frame were opened and inspected. These show real calibration geometry and readable controls, not final chapter artwork. Recording contains opt-in diagnostics; clean route captures temporarily hide diagnostics for inspection. See verification/phase-2/README.md.

Baseline: Chromium 156.0.8078.4, explicit SwiftShader on Windows 11; 1440x900, DPR 1, 34 draws, 8,966 triangles, 7 geometries, 1 texture, software p95 90.00 ms over 104 samples. This is not hardware FPS or a final-world performance pass. Physical phone, host GPU, Safari/Firefox and actual OS backgrounding remain unverified. History navigation is tested; actual bfcache adoption is browser-dependent. Native momentum is allowed to settle before testing a subsequent touch button activation.

Definition of done: P2 passes with its permitted explicit physical-touch limitation. All eight P2 roadmap tasks checked; P3-P7 remain unchecked. No implementation blocker remains for P3. Next phase, only after instruction: complete five-chapter graybox. Final art, fracture/crossing and six corruption behaviors remain later work. Master prompt hash unchanged: 4C6050ECCAD5599E1E917B6FF7C772BFADD9DBE90F3CC6FDCF09A9BCD77EA422.
