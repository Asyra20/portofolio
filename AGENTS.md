# Project Working Agreement

## Authority and scope

Read MASTER_PROMPT.md and ROADMAP.md, DESIGN.md, ARCHITECTURE.md, docs/PHASES.md and docs/DECISIONS.md before work. The master prompt governs the artwork. The user explicitly authorized Phase 2 on 2026-10-29; the foundation and reverse-scroll camera systems are implemented. Do not proceed to Phase 3 or later phases without the next instruction. Use the active agent/model; do not delegate or switch models.

Preserve the master prompt and unrelated files. The repository uses Next.js App Router, TypeScript, React, Three.js/R3F and Tailwind with pnpm 10.34.9. Keep pnpm-lock.yaml current and check peer compatibility when changing dependencies. No backend, authentication, database, paid service or unnecessary global state library.

## Implementation conventions

- One persistent canvas/world; camera rig is the sole camera writer.
- Native scroll controller owns position. Start at the bottom; p = clamp(1 − scrollTop/maxScroll, 0, 1), with zero-range handling.
- Pure timeline/math modules own reversible calculations; refs/frame data drive animation without per-frame React rerenders.
- Chapters own geometry/local uniforms; shared assets have explicit disposal ownership.
- Fracture uses thick separated curved geometry and synchronized camera clearance, never only a flat overlay.
- Corruption is deterministic and scroll-derived, with all six behaviors from the brief. Do not add ritual gameplay or lasting choices.
- Use strict types, seeded generation, stable buffers, bounded effects and measured quality tiers.
- Complete the five-chapter graybox before polish; prioritize fracture/crossing before corruption refinement.

## Art and accessibility

Preserve Gothic Occult Dark Fantasy, original symbols/architecture, named chapters and WONDER → UNEASE → HORROR → REVELATION → SILENCE. No copied Fate assets/compositions, cyberpunk glitches, marketing UI, empty chapter substitutes or image-only worlds. Maintain real depth/readable silhouettes. Keep exact final text and DESCEND AGAIN from DESIGN.md.

Use semantic keyboard controls, reduced motion, skip-intense-transition controls, readable contrast and a meaningful WebGL narrative fallback. Optional local licensed/original audio is muted by default and explicitly activated. Record external asset sources/licenses including fonts/audio.

## Verification and handoff

Available scripts: `pnpm dev`, `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm start`, `pnpm test:browser`. If pnpm is not global, use `npx --yes pnpm@10.34.9 <command>`. See README.md for prerequisites and verified commands. Browser tests require an installed Playwright Chromium and a production build, and explicitly use software WebGL; do not call their timing hardware FPS.

Test pure progress/camera/transition/corruption math; inspect browser inputs, lifecycle and rendered output. Capture all seven mandatory views and bidirectional traversal. Measure production performance on named hardware; emulation is not physical-mobile verification. State unavailable GPU/browser checks explicitly. Do not mark acceptance complete from source inspection alone.

After each phase, update ROADMAP.md checkboxes only for verified work. Append changed files, commands/results, visual evidence, incomplete tasks, blockers, limitations and next phase to docs/PHASES.md. Record major choices in docs/DECISIONS.md. Preserve prior checks and fix regressions before declaring done. Graybox completion is not final art completion.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
