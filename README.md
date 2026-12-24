# THE SKY WAS NEVER REAL

“Every miracle has a price. Every heaven has a secret.”

An original cinematic dark-fantasy artwork. **Phases 1–5 are implemented:** a persistent WebGL world with five graybox environments, native reverse scrolling, a continuous ascending camera, actual perspective parallax, accessible chapter navigation, reduced motion, graphics recovery and a server-rendered narrative alternative.

Explore a procedural moonlit tree/garden, floating gothic sanctuary, thick curved seal with deterministic activation, rupture and physical crossing, fragmented ritual cathedral, and empty monumental throne with the exact closing line. These are recognizable structural compositions, not finished art. The six reversible corruption behaviors now occupy the ritual realm; final artistic polish follows later in [ROADMAP.md](ROADMAP.md). The complete text narrative is available at `/story` without WebGL or JavaScript.

## Requirements and installation

- Node.js 24.x (tested: 24.16.0).
- pnpm 10.34.9; the commands below work without a global pnpm install.
- A WebGL2-capable browser for the 3D scene. The narrative remains available without graphics.
- Network access for initial package/browser installation; no API keys, backend or paid services.

From the project root:

```powershell
npx --yes pnpm@10.34.9 install --frozen-lockfile
npx --yes pnpm@10.34.9 dev
```

Open **http://127.0.0.1:3000**. Stop the server with Ctrl+C. If pnpm 10.34.9 is already installed, `pnpm dev` and the other script names work directly. Servers bind to loopback, not the public network.

## Production

```powershell
npx --yes pnpm@10.34.9 build
npx --yes pnpm@10.34.9 start
```

Use the same local URL. Stop the dev server before starting production on port 3000. No hosted deployment has been created.

## Checks

```powershell
npx --yes pnpm@10.34.9 typecheck
npx --yes pnpm@10.34.9 lint
npx --yes pnpm@10.34.9 test
npx --yes pnpm@10.34.9 exec playwright install chromium
npx --yes pnpm@10.34.9 build
npx --yes pnpm@10.34.9 test:browser
```

Playwright starts/stops its own production server on port 3001 and refuses to reuse an existing server. Keep that port free; your development preview may remain on port 3000. The suite uses one worker and explicitly selects SwiftShader software WebGL for reproducible graphics testing. It is not a physical-GPU performance benchmark.

Thirty-five unit tests cover rendering policies, progress/navigation, camera continuity/parallax, deterministic layouts, atmosphere reversal, ending thresholds and camera clearance. Fifteen browser tests cover foundation/navigation regressions, touch emulation, seven graybox viewpoints in desktop/portrait, the ending and three full round trips with resource sampling. Fracture checks cover seven stage viewpoints, reversal, direct jumps, skip, shader errors and both quality/motion modes. Corruption tests compare actual altar instance matrices and all state channels after ascent, descent and direct jumps, then verify the silent ending. New evidence goes to `docs/verification/phase-5/`; earlier phase evidence is retained. Temporary results are in ignored `test-results/`.

## Current controls

- **Scroll upward:** ascend from the document bottom; scroll downward to descend. Native wheel, scrollbar and keyboard scrolling are retained.
- **I–V:** move to a chapter's entry position; keyboard Tab/Enter works. Continue ascending to inspect the full composition.
- **Ascend:** travel to the next waypoint. **DESCEND AGAIN:** travel back to the beginning. Wheel/touch/keyboard/pointer input interrupts an automatic trip.
- **Skip intense transition:** jump past the seal/ritual interval without traversing it.
- **Motion → Follow device:** respect live system reduced-motion preferences.
- **Motion → Reduced:** disable ambient/pointer drift, bypass journey interpolation and render on demand when position changes.
- **Read the narrative:** open `/story`, independently of the world's native scroll range. Browser Back restores the prior journey position.
- **Retry 3D scene:** recreate the renderer after a graphics failure; automatic context restoration keeps the existing canvas.
- Keyboard Tab exposes the skip link and reaches all controls. No sound is used.

Fresh entry/reload starts at the bottom with progress zero before the scene is revealed. Back/forward restores stored normalized progress. Resize preserves progress. A 1000vh scroll spacer supplies the native range, while the canvas/UI remain fixed; no CSS inversion or wheel hijacking is used. Native scroll maps through `p = clamp(1 - scrollTop/maxScroll, 0, 1)`, with zero-range protection.

Touch direction: the brief's exact “SWIPE UP TO ASCEND” copy is retained alongside explicit guidance to drag a finger **down** to move the page upward, or use **Ascend**. This resolves the instruction/native-gesture conflict without silently reversing touch behavior. Mobile emulation verified finger-down ascent and the button; a physical phone has not been tested. Momentum scrolling can consume a tap used to stop the gesture, as native scrolling normally does.

Open `http://127.0.0.1:3000/?diagnostics=1` for renderer identity, DPR, draw calls, triangles, resource counts and rolling p95 frame interval. The canvas then also exposes `data-progress`, `data-target` and `data-camera` for tests. The panel is absent by default; UI metrics update at low frequency, not every animation frame. Idle/reduced-mode timings are not comparable to continuous rendering.

Use `?quality=low` to inspect the reduced geometry/particle tier. Portrait widths below 600px select it on load; resize preserves the selected tier. Both tiers retain all 24 thick fracture pieces and the same physical crossing.

## Stack and source ownership

Next.js 16.4.3 App Router, React 19.3.1, R3F 9.8.2, Three.js 0.186.1, TypeScript 5.9.3, Tailwind 4.3.3, Vitest 5.0.5 and Playwright 1.64.1; exact dependency resolution is in `pnpm-lock.yaml`.

- `app/`: experience and separate story routes, global styling and original favicon.
- `components/experience/`: client loader, error boundary, controls and semantic narrative.
- `world/foundation-world.tsx`: persistent canvas and context lifecycle.
- `world/chapters/`: five seeded procedural layouts, instanced shared resources, curved seal and continuous atmosphere.
- `world/effects/`: owned fracture geometry, original glyph/seam shaders, ritual decay, altar fragmentation, depth particles and backlights.
- `world/journey-rig.tsx`: sole camera writer and shared displayed-progress evaluation before scene effects.
- `lib/journey/`: pure mathematics and a per-experience native scroll/history controller; no global state package.
- `lib/rendering/`: pure scheduling/timing policies and browser preference subscriptions.
- `tests/`: focused unit and production browser checks.

No external textures, models, fonts or audio are downloaded at runtime. See [ASSET_ATTRIBUTION.md](ASSET_ATTRIBUTION.md).

## Verification and limitations

Phase 5 verification and exact results are recorded in [Phase 5 evidence](docs/verification/phase-5/README.md) and [checkpoints](docs/PHASES.md). Historical [Phase 2 evidence](docs/verification/phase-2/README.md) and [Phase 1 evidence](docs/verification/phase-1/README.md) remain available. Fracture stage and reversal evidence is included; six corruption behaviors are implemented, while final artistic refinement remains incomplete.

Browser verification: Chromium 156.0.8078.4 on Windows 11, using SwiftShader. Host inventory is Intel Core 7 150U / Intel Graphics, but the tests did not use that GPU. Physical mobile devices, Safari, Firefox and hardware GPU FPS remain unverified. The measured software-renderer p95 does not meet the final artwork's 60-FPS target and is not evidence of hardware performance.

Known tooling limitation: ESLint 9.39.5 is deprecated upstream, but the current Next lint plugins declare peers only through ESLint 9. ESLint 10 was evaluated and removed because of those peer conflicts. Revisit when compatible plugin versions are available. pnpm intentionally leaves the optional `unrs-resolver` build script unapproved; the installed prebuilt resolver passes lint. No runtime dependency relies on this script.

Next dev automatically appends its documented framework guidance block to AGENTS.md; the project's conventions remain intact. Graybox resource budgets and software-renderer timings do not predict future signature-effect cost or hardware FPS. Next: Phase 6 artistic refinement, only after explicit instruction.
