# THE SKY WAS NEVER REAL — Architecture

Reconciled with MASTER_PROMPT.md §§3, 6–11, 13–16. Phase 4 adds the sacred sky fracture on 2026-11-20 to the five-chapter graybox. Phase 5 adds deterministic ritual corruption on 2026-11-21. ROADMAP.md defines the gates.

## Phase 5 ritual corruption

`lib/journey/corruption.ts` owns seven scalar channels (six behaviors plus silence), seeded altar blocks and bounded coherent transforms. Subtle warning starts at .28; damage rises through .54-.80; crimson/oppression fade from .78 to .92. Structural damage remains frozen beyond .80 rather than rebuilding in the final chamber. Descending reconstructs every state directly from progress. No ambient clock, physics, accumulated events or gameplay choices.

`world/effects/ritual-corruption.tsx` replaces the static ritual chapter renderer while borrowing the world's five base geometries. It owns three opaque surface shaders, one altar block geometry, one segmented arc geometry, instance buffers and a local crimson light. Architectural-coordinate branching shadow masks grow up surfaces; narrow seams emit crimson inside those masks. Glyph emission decays, 24 ring sectors detach, 32 altar blocks separate in a shared rising curl, and existing debris joins a bounded field. A low-amplitude smooth spatial warp distorts selected architecture while preserving its silhouette. The original altar block is removed, avoiding a duplicate intact body inside the shards.

The world root reduces ambient/key illumination and fog range as oppression rises, then restores pale light approaching the throne. Two small sanctuary witnesses carry early surface anomalies. All material uniforms and instance matrices sample the rig's displayed progress at priority -1. The camera remains the sole writer at -2. Stable scratch objects and buffers avoid per-frame geometry allocation; diagnostics alone serialize small state/pose samples. Instance batches use conservative uncullable residency to cover bounded displacement; they remain finite. Low quality halves arc subdivisions; reduced motion scales deformation to 30 percent and retains coherent reversible structural motion, with no time-driven debris. No postprocessing or new dependencies.

Owned materials/geometries and instance buffers are disposed separately; borrowed base geometry remains world-owned. Geometry/texture residency is measured across repeated journeys; it does not measure all GPU memory. Physical GPU/mobile verification remains outstanding. Original procedural rendering is an approximation pending Phase 6 artistic refinement.

## Phase 4 sacred sky fracture

`lib/journey/fracture.ts` owns seeded piece metadata and allocation-free state/transform sampling. Twelve irregular angular sectors each have inner and outer curved pieces: 24 fragments cover the whole disk while dormant. `world/effects/seal-geometry.ts` creates upper/lower skins, radial caps and side walls with 1.4-unit thickness. Independent face normals preserve readable edges. The former static annulus has been removed.

Timeline: dormant through .33; activation .33-.375; failure .375-.42; opening .395-.445; camera crosses near .47-.48. Piece motion is radial translation plus bounded seeded vertical lift. Inner tips move 14-16 units outward; rings at radii 14/23/34 tilt and counter-rotate. The fully open geometry remains open through later chapters; descent reconstructs exact transforms. No physics/event history or second smoothing is used.

`world/effects/sacred-fracture.tsx` owns its geometries, shader, ring material and depth-tested particle buffers. All are disposed by that owner; children disable automatic disposal. A custom opaque GLSL surface shades interrupted rings/angular glyphs, seam activation and lit wall rims. Ivory/crimson point lights and 40/120 fixed seeded particles support the opening. No post-processing or new dependency is introduced.

`sealLookBack` in camera math supplies a quintic target excursion from .475-.644, peaking at .555 toward the real garden below. Camera position and arc-length pacing remain unchanged; the rig is still its sole writer. Fracture diagnostics share this same orientation envelope. Reduced motion uses the same essential reversible geometry and framing with existing immediate travel, no ambient particle drift or shake.

Low quality is selected on initial portrait width (<600px) or `?quality=low`. It reduces fragment tessellation, ring segments and particles while keeping all 24 thick fragments, lights and camera clearance. Quality remains fixed for the renderer lifetime, avoiding reallocations during resize. Diagnostics expose stage values and actual render counts. Tests cover both tessellation tiers, triangle clearance including portrait/pointer margins, ring clearance, reversal, direct jumps, shaders and the lower-world view. Hardware performance remains a separate verification limit.

The following P3 section records the structural foundation; its static corridor has now been replaced by the animated closed/open seal above.

## Phase 3 world composition

`world/chapters/layout.ts` generates five named world-space layouts from a fixed seed (7319). Chapter landmarks remain mounted at all progress values; renderer frustum culling bounds visible work without destroying the lower world. The finite instance counts are the initial residency budget; no streaming or per-frame reconstruction is introduced. Each chapter batches pieces by shape/material. `graybox-world.tsx` owns six shared geometries and nine materials, disposed once by the world owner. Each batch owns/disposes its instance buffers separately. Declarative lights remain R3F-owned.

Garden roots/branches/foliage and grass, sanctuary vaults/bridges/altars/glyphs, ritual cathedral fragments and throne stairs/pylons/empty seat all use actual geometry at different depths. A closed curved annulus at y=36 with upper/lower skins and inner/outer walls supplies a thick seal anchor. Its radius-12 open corridor is intentionally static in P3; progressive fracture, opening choreography and the directed lower-world reveal belong to P4. Clearance tests include the portrait camera setback, bounded pointer offset and near-plane margin.

`lib/journey/world.ts` supplies deterministic generation, spatial constants and a pure reversible atmosphere envelope. Background/fog colors and crimson emission sample the same displayed progress after the camera rig; no second smoothing or per-frame React state updates. The camera position/route remains unchanged. A shared snapshot calculation adds one ending threshold (>0.94) for the exact central line, removing it on descent. All major geometry is static graybox; no corruption animation is claimed.

The original calibration geometry has been replaced. The P1/P2 descriptions below preserve navigation/lifecycle history; resource counts and current evidence are in docs/verification/phase-3/README.md.

## Current Phase 2 implementation

`lib/journey/controller.ts` owns native scroll, initialization, resize, history and interruptible navigation. Its per-experience instance holds mutable target/displayed progress; React subscribes only to chapter/hint threshold changes. `world/journey-rig.tsx` is now the sole camera writer. It evaluates shared progress at render priority -2 before progress-dependent ring transforms. Scroll signals invalidate reduced-mode rendering without restarting an always-on loop.

`lib/journey/math.ts` contains normalization/inverse mapping, chapter ranges, exponential damping and a continuous analytic route with strictly increasing vertical coordinates. A precomputed 257-entry arc-length table controls distance sampling; look targets vary smoothly on the same curve. Position/orientation do not restart at chapter boundaries. Bounded pointer offset is mouse-only, zero in reduced motion; aspect-dependent camera setback smooths normal-mode resizing. No per-frame geometry or coordinate-array allocations.

The server supplies a 1000vh native scroll spacer. Canvas reveal requires initialized progress and the rig's first positioned frame. `/story` owns semantic narrative content separately so text height does not change the journey range. Full document narrative links preserve ordinary browser history; reload resets to zero and back/forward restores normalized history state. Resize remaps the old target to the new range. The controller restores the prior scrollRestoration policy and removes its listeners on unmount. Visibility resume snaps to the current native target rather than replaying elapsed background time.

Chapter controls enter 0.002 inside nonzero chapter ranges to avoid pixel-rounding ambiguity at exact native scroll boundaries. Pure chapter mapping still assigns exact boundaries to the entering chapter. Automatic chapter/descend travel eases native scroll over 0.6–2.4 seconds, then one visual damping stage follows it; raw user input cancels the scroll tween. Reduced motion and skip use immediate native positioning. History writes preserve existing Next state metadata and are debounced during manual scrolling.

Calibration arches at several heights and near/far blocks prove continuous travel/depth, not P3 chapter completion. Tests cover native scrollbar dragging, touch emulation, history, resize, interruption and Phase 1 regressions. Required touch copy is retained with explicit finger-direction guidance and an Ascend alternative. Actual phone/browser-specific gestures remain unverified. Evidence: docs/verification/phase-2/README.md.

## Retained Phase 1 foundation

`app/page.tsx` mounts the client Experience; `/story` server-renders the narrative, with a root no-JavaScript alternative retained. A dynamic client-only R3F import owns one canvas; the original static FoundationCamera has been replaced by JourneyRig. Context loss pauses the renderer, restoration resumes it, and explicit retry remounts only the rendering boundary. Shared stone geometry/materials have one owner with cleanup; other declarative GPU resources are owned/disposed by R3F.

Motion and visibility use `useSyncExternalStore`; hidden/lost states select `never`, reduced motion selects `demand`, and normal visible motion selects `always`. Ambient delta is capped at 50 ms, journey damping at 100 ms and DPR at 1.5. Diagnostics use a bounded 240-sample buffer and low-frequency UI updates. Fracture/corruption remain unimplemented. Historical P1 evidence is in docs/verification/phase-1/README.md.

## Application and boundaries

Use Next.js App Router, TypeScript, React, Three.js, React Three Fiber and Tailwind CSS with pnpm. P1 verified the versions recorded in package.json/pnpm-lock.yaml through install, typecheck and production build. Drei, post-processing and custom GLSL remain optional future tools; none are needed for P1. GSAP/ScrollTrigger must never become competing camera or scroll authorities. The current ESLint 9 compatibility/deprecation tradeoff is recorded in docs/DECISIONS.md.

The server-renderable route provides metadata and semantic narrative/fallback content. A client-only experience boundary owns browser measurement and GPU initialization. Load browser-dependent rendering on the client, keep scroll-space dimensions stable during hydration, and reveal only after scroll initialization and initial camera evaluation. No backend, authentication, database, paid APIs, external runtime services or unnecessary global state package.

| Responsibility | Boundary |
| --- | --- |
| App shell | Next route/layout, fixed viewport, loading/errors, narrative fallback |
| Progress controller | Native measurement, initialization, resize/history, chapter/descend/skip navigation |
| Timeline math | Pure normalization, chapter weights, reversible channels; no DOM/Three dependencies |
| Camera rig | Sole transform writer; route, orientation, framing and bounded pointer offset |
| World root | One persistent canvas, scene and spatial groups; shared asset ownership |
| Chapter registry | Names, ranges, transition windows, bounds, landmarks and quality visibility |
| Magical effects | Glyphs, rings, fracture, tendrils, leakage and deterministic fragments |
| Visual orchestration | One evaluation per frame for lighting, fog and effect uniforms |
| Interface | Semantic controls, low-frequency labels, preferences and fallback |
| Quality/lifecycle | Adaptive DPR, budgets, paused rendering, disposal and diagnostics |

Suggested paths once authorized: app/, components/experience/, world/chapters/, world/effects/, lib/journey/, shaders/, tests/, public/assets/. Use refs/shared frame data for high-frequency values; React state handles low-frequency UI. Keep infrastructure small.

## Reverse scroll contract

Let M = max(0, document scrollHeight − viewport clientHeight).

- M > 0: pTarget = clamp(1 − scrollTop / M, 0, 1).
- M = 0: pTarget = 0; no division or NaN.
- Navigate to p: scrollTop = (1 − clamp(p, 0, 1)) × M.
- Fresh entry/full reload: set scrollTop = M and p = 0 before revealing the scene.
- Back/forward restoration: restore saved normalized progress before reveal; disable competing automatic restoration while this controller owns it, restoring the prior browser setting on cleanup.
- Resize: preserve prior normalized target and remap it to the new M, rather than interpreting old pixel coordinates as new progress.

Reload/restoration are selected policies consistent with the required initial bottom position. Verify hydration, browser back-forward cache, mobile chrome and viewport changes in P2. Gate reveal until the scroll range is known. Keep semantic narrative order independent of the reverse scroll spacer; never CSS-invert the page.

Native scroll is authoritative. Chapter links, skip and DESCEND AGAIN write native position rather than a second timeline. Default descend traverses back to p = 0 and is interruptible; reduced motion uses a short/faded transition. Cancel programmatic movement on user input. Zero-range controls fail gracefully until measurable space exists. Never unnecessarily hijack wheel input.

The required touch hint conflicts with common native finger gesture direction. P2 retains the exact copy, adds explicit finger-down/page-up guidance and an accessible Ascend alternative; Chromium touch emulation verified these mechanics. Physical-device confirmation remains pending. Touch is not hijacked.

## Frame flow and camera

Native scroll → target progress → delta-time damping → displayed progress → camera and all major effect channels → render.

Camera, fractures and corruption sample the same displayed progress so the camera cannot cross a visually closed barrier because of mismatched smoothing. Bound delta time after suspension and settle endpoints. Ambient wind/particles may use time, but structural state must not. Reduced motion uses near-direct progress with minimal drift/distortion.

Author a continuous vertically arranged route. Use monotone vertical position or a constrained spline to avoid ascent overshoot. Precompute arc-length samples for controlled speed; author pacing separately. Smooth look targets/quaternion keys with a stable up direction. Keep field of view stable, use modest aspect-specific framing and test all chapter/stage joins.

Real foreground/midground/background spacing creates parallax. Small pointer offsets cannot leave the approved camera corridor; reduce them near the seal or under reduced motion. Check fragment clearance over the whole crossing interval, including reverse travel, mobile framing and near plane. Control world coordinate scale and near/far clipping to avoid depth precision loss; perceived monumentality need not require astronomical coordinates.

## World and transitions

One canvas/renderer/world remains mounted. Initial chapter ranges: [0,.20], [.20,.40], [.40,.60], [.60,.82], [.82,1], with explicit blend windows and endpoint rules. Chapters own spatial geometry, not routes or cameras. Overlap landmarks, fog and illumination through canopy/clouds, sanctuary rings, the breached seal and fading corruption. Never hide a transition by blanking the whole world.

Keep core landmarks and required distant silhouettes; generate/preload optional detail near the route. Shared geometry/materials have a clear owner and are disposed only after their final consumer. Preserve the lower world while visible through the breached seal. Begin with simple spatial groups and measured visibility gates, not an elaborate streaming engine.

## Sacred sky fracture — primary system

Use explicitly segmented curved geometry with front/back faces and edge walls for thickness. Generate a seeded irregular crack graph/partition once; create stable fragment meshes or suitable instances, glyph/ring layers and custom emissive crack shaders. Prefer mostly opaque/controlled cutout shell surfaces with limited translucent accents to reduce sorting/overdraw. A shader-only mask is insufficient for crossing.

Each fragment stores rest transform, separation direction and bounded rotation. Evaluate directly from smooth progress envelopes, without accumulated velocities or irreversible physics. Stages: dormant, awakening, structural failure, rupture, crossing. Establish opening clearance before camera arrival and maintain it during descent. Ring misalignment and glyph disappearance share the timeline.

Use ivory/crimson backlighting and real corrupted geometry beyond. Frame a brief view of the world below during crossing without an abrupt camera reversal. Emissive edges carry the effect before optional bloom/distortion. Lower tiers retain separated curved fragments, thickness and passage. P4 verifies depth, near-plane clipping, transparency, tone mapping, clearance and reconstruction.

## Ritual corruption — six derived channels

No player choices, persistent ritual events or invented gameplay prerequisites. Evaluate from displayed progress, fixed seed and authored local masks. Small anomalies begin in II, intensify near/beyond the seal, dominate IV and recede into V's silence. Use local intensity envelopes; a monotonic global red overlay would contradict the ending.

| Behavior | Construction | Acceptance |
| --- | --- | --- |
| Shadow propagation | Precomputed surface-attached curves/segments and growth masks | Tendrils follow architecture and retract on descent |
| Sacred geometry decay | Glyph masks, bounded ring deformation, partitioned pieces | Deliberate symbols lose integrity coherently |
| Crimson leakage | Narrow emissive seams in shared materials | Energy appears inside dark material, not a screen tint |
| Fragmentation | Instanced pieces on seeded coherent fields | Identical progress reproduces separation/reassembly |
| Spatial instability | Bounded procedural deformation | Architecture remains recognizable; no digital glitches |
| Environmental response | Lighting/fog/silhouette/debris channels | Oppression grows through IV and eases into V |

Preallocate curves, buffers and materials; update uniforms/instances without per-frame geometry allocation. Compare direct sampling with positions reached from either direction. Freeze ambient time for visual comparisons; ambient motion cannot alter structural results.

## Quality, assets and resilience

Procedural originals are the default: tree, instanced grass/foliage, arches, glyphs, fragments, tendrils and throne. External assets/fonts/audio require local availability and recorded attribution. Optional audio is muted by default and user-activated; story remains complete without it.

Targets: approximately 60 FPS capable desktop and at least 30 FPS supported mobile; not guaranteed results. P1 records available hardware/browser/GPU and baseline draw-call, texture and resource budgets. Use adaptive DPR with hysteresis, instancing, reused materials, limited transparency and controlled post-processing. Mobile variants alter framing, detail, particles, typography and controls as well as resolution. Preserve the fracture at every tier.

Pause nonessential hidden-tab activity and bound resume deltas. Context loss/init failure leaves DOM narrative usable with retry; restoration reconstructs GPU resources from stable seeds/progress. Resize preserves state. Error boundaries and asset-error states must avoid a blank viewport. No unbounded caches or repeated geometry construction across journeys.

## Verification and tradeoffs

Lightweight tests cover normalization/zero range/clamps, chapter mapping/navigation, camera interpolation, reversible transitions and deterministic corruption. Browser checks cover real input, lifecycle, focus, hydration, resize, direct jumps and descent. Typecheck, lint and production build are separate requirements. Visual evidence uses seven mandatory views and traversal video (docs/PHASES.md).

Authored deterministic fragments replace physical simulation for control/reversibility. Mostly opaque surfaces reduce cost while keeping spatial credibility. Native scroll preserves browser behavior but needs careful initialization and touch wording review. Procedural geometry reduces asset dependency but requires silhouette/material refinement. Quality tiers preserve narrative before effect density. Record measured compromises rather than claiming untested performance.

## Phase 6 art pass

The existing world owns instanced botanical and architectural batches, mineral shading and a distant sky plane. R3F disposes the declarative plane and shader. Shared batch resources remain manually disposed. JourneyRig alone adjusts perspective for portrait framing. No new dependency or per-frame React state.

## P7 production scheduling

Normal and reduced modes render on demand. Scroll, mouse movement and pointer exit signal the rig, which requests subsequent frames only until camera damping has settled. Hidden or unavailable scenes stop. Full-motion diagnostics intentionally sample continuously. A 12-frame slow streak drops DPR by 0.25 to a floor of 0.75. Recovery requires 150 fast frames per step. Invalid or very long intervals reset the streak. React handles density changes and discrete narrative boundaries. The optional profile query counts experience commits without an overlay. The benchmark samples actual color clears separately from diagnostics.
