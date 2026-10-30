# Phase 1 verification — 2026-10-29

Scope: executable Next.js/WebGL foundation only. Full journey, reverse-scroll, seven final cinematic frames and final FPS targets are not claimed.

## Environment

Windows 11 Home Single Language 10.0.26200; Intel Core 7 150U; Intel Graphics. Node 24.16.0, pnpm 10.34.9 (via npx), Chromium 156.0.8078.4. Browser tests explicitly use ANGLE/SwiftShader software Vulkan; physical GPU/mobile performance is unverified. Connected browser inventory was empty, so QA ran through the project's automated Playwright suite.

## Results

| Check | Result |
| --- | --- |
| Initial dependency install + frozen-lockfile replay | Pass; no unresolved peer conflicts |
| TypeScript | Pass |
| ESLint | Pass, no lint warnings/errors |
| Unit tests | 4/4 pass |
| Production build | Pass; root route statically prerendered |
| Production browser suite | 5/5 pass, 22.1 seconds |
| Dev server | Starts; GET / returns HTTP 200 |
| Production start | Starts; HTTP result recorded in docs/PHASES.md |
| Normal-render browser console | No errors in asserted scene/resize/control test |
| Context loss/restoration | Actual WEBGL_lose_context extension; same canvas restored, explicit retry produces one replacement canvas |
| WebGL unavailable | Forced initialization failure exposes narrative/retry; no blank experience |
| No JavaScript | Server-rendered five-chapter story and keyboard skip link usable |
| Motion/visibility | Live media preference and reduced override verified; visibility signal simulated, not physical OS backgrounding |

## Visual evidence

- [Desktop](desktop.png): 1440×900, readable arch/moon/ring silhouette and near/middle/far geometry.
- [Portrait reduced motion](mobile-reduced.png): 390×844 viewport emulation; controls readable, no horizontal overflow. This is not a physical mobile test.
- [WebGL fallback](webgl-fallback.png): clear failure state, retry and narrative access.
- [Context loss](context-lost.png): recovery state captured during actual lost context.
- [Measured baseline](baseline.json): production scene diagnostics and browser identity.

Desktop, portrait and unavailable-WebGL images were opened and visually inspected. An initial camera composition cropped the top of the arches; the responsive static camera rig was corrected and screenshots regenerated. This remains intentionally simple foundation geometry, with no claim of final gothic artistic fidelity.

## Baseline and initial budgets

Measured at 1440×900, DPR 1: **29 draw calls, 8,834 triangles, 7 geometries, 1 renderer-counted texture**. Rolling p95 frame interval: **58.60 ms over 103 samples** on SwiftShader. Counts are renderer diagnostics, not byte-accurate GPU memory measurements. Frame timing includes software rendering and the automated environment; do not interpret it as a physical-GPU benchmark or full-journey throughput.

Initial P1 regression guardrails: at most 40 draw calls, 12,000 triangles, 10 geometries and 2 renderer-counted textures at this view; DPR capped at 1.5; no external visual asset downloads; no per-frame geometry construction. These are conservative foundation-scene budgets, to be re-established for the full graybox and hardware in P3/P4. Identity remained stable through resize and motion changes. Sustained repeated-journey/resource testing awaits a journey in P3.

## Corrections and limits

The first context-restoration test tried reacquiring an extension after context loss; WebGL correctly returned null. Retaining the original extension handle fixed the test, and actual restoration/retry passed. No application recovery failure was hidden by this change.

An initial lint failure from direct DOM dataset mutation was replaced with a DOM setter; TypeScript's test-helper `this` annotation was fixed. ESLint 10 peer conflicts required retaining compatible ESLint 9.39.5; its upstream deprecation remains a documented tooling limitation. The optional resolver build script remains unapproved; lint works with installed prebuilt support.

No browser/GPU claim covers Safari, Firefox, physical phones or the host Intel GPU. There is no hosted deployment. Application test servers are stopped after verification.
