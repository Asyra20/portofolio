# THE SKY WAS NEVER REAL

“Every miracle has a price. Every heaven has a secret.”

An original five-chapter Gothic dark-fantasy journey built with Next.js, React and Three.js. Scroll upward from a moonlit garden into a floating sanctuary. Pass through a broken celestial seal, witness a failed ritual and reach an empty throne. A single perspective camera moves through a continuous procedural world. The complete text narrative is available at [/story](http://127.0.0.1:3000/story) without WebGL or JavaScript.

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

Thirty-six unit tests cover rendering policies, progress/navigation, camera continuity/parallax, deterministic layouts, atmosphere reversal, ending thresholds and camera clearance. Sixteen browser tests cover foundation/navigation regressions, touch emulation, seven required viewpoints in desktop/portrait, the ending and three full round trips with resource sampling. Fracture checks cover seven stage viewpoints, reversal, direct jumps, skip, shader errors and both quality/motion modes. Corruption tests compare actual altar instance matrices and all state channels after ascent, descent and direct jumps, then verify the silent ending. New evidence goes to `docs/verification/phase-7/`; earlier phase evidence is retained. Temporary results are in ignored `test-results/`.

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

Open `http://127.0.0.1:3000/?diagnostics=1` for renderer identity, DPR, draw calls, triangles, resource counts and rolling p95 frame interval. The canvas then also exposes `data-progress`, `data-target` and `data-camera` for tests. Full-motion diagnostics force continuous rendering for sampling. Normal use renders only while inputs, camera settling or lifecycle events require it. The panel is absent by default; UI metrics update at low frequency, not every animation frame. Idle/reduced-mode timings are not comparable to continuous rendering.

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

See the [release verification report](docs/verification/phase-7/README.md) and [phase log](docs/PHASES.md). The full browser suite uses Chromium with SwiftShader. For the separate native GPU benchmark, use PowerShell with the production build in place and port 3001 free.

```powershell
$env:P7_GPU = '1'
try {
  npx --yes pnpm@10.34.9 test:browser release.spec.ts --trace off
} finally {
  Remove-Item Env:P7_GPU
}
```

The benchmark requires a hardware WebGL2 renderer. It measures initial document load, first color clear, three warmed round trips and component commits. A clear timestamp measures submission time, not display presentation. The app reduces pixel density under sustained load, with a floor of 0.75 and a ceiling of 1.5 or the initial capped device ratio. DOM labels remain at native resolution. Use Chromium with hardware acceleration for the verified desktop experience. Physical phones, Safari and Firefox remain unverified.

The art uses faceted foliage, static petals, shader mist and opaque reflective glass. There are no external art downloads or audio. The software renderer can be slow during traversal and video capture.

Known tooling limitation: ESLint 9.39.5 is deprecated upstream, but the current Next lint plugins declare peers only through ESLint 9. ESLint 10 was evaluated and removed because of those peer conflicts. Revisit when compatible plugin versions are available. pnpm intentionally leaves the optional `unrs-resolver` build script unapproved; the installed prebuilt resolver passes lint. No runtime dependency relies on this script.

Next dev automatically appends its documented framework guidance block to AGENTS.md; the project's conventions remain intact.
