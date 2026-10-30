# MASTER IMPLEMENTATION PROMPT
# THE SKY WAS NEVER REAL
### A Cinematic Dark-Fantasy 3D Web Experience

**Project Type:** Interactive cinematic web art  
**Creative Direction:** Gothic occult fantasy, tragic supernatural horror, and anime-inspired cinematic art  
**Technical Complexity:** Advanced real-time 3D  
**Primary Interaction:** Reverse vertical scrolling  
**Implementation Agent:** The currently selected Codex model

---

## 0. ROLE, RESPONSIBILITY, AND EXECUTION DIRECTIVE

You are the sole engineering, technical architecture, creative direction, and implementation agent responsible for building a complete, visually sophisticated, interactive 3D web experience.

Your objective is to create a locally runnable and production-buildable web art project titled:

**THE SKY WAS NEVER REAL**

Tagline:

*"Every miracle has a price. Every heaven has a secret."*

This is not a conventional website.

It must not resemble a SaaS dashboard, generic marketing landing page, portfolio, slideshow, or static illustration gallery.

It must feel like a short, playable, cinematic dark-fantasy experience in which the viewer physically ascends through a continuous three-dimensional world and uncovers a terrible secret hidden beyond the heavens.

### Execution requirements

1. Inspect the available repository before modifying anything.
2. Determine the existing framework, dependencies, and project conventions.
3. Produce a concise internal implementation plan.
4. Establish a maintainable architecture.
5. Implement the application, not merely a proposal.
6. Run the application and verify its behavior using available tools.
7. Inspect rendered screenshots if browser tools are available.
8. Refine the results based on actual observed visual quality.
9. Run type checking, linting, tests, and production builds.
10. Fix errors introduced by the implementation.
11. Document the final result and remaining limitations.

Work autonomously within the available environment.

Make reasonable engineering and creative decisions without repeatedly requesting clarification.

Do not stop after planning, scaffolding, or creating placeholder scenes.

Do not claim that visual effects, browser performance, or build commands were verified unless they were actually tested.

The final result must be a functioning interactive artwork, not a concept demonstration consisting primarily of empty sections.

Use the currently active Codex model. Do not attempt to invoke, delegate to, or switch to other AI models.

---

# 1. FUNDAMENTAL CREATIVE VISION

## 1.1 Artistic concept

The viewer begins beneath a beautiful, moonlit sky in a seemingly sacred fantasy world.

The world is peaceful, but strangely melancholic.

As the viewer ascends, they discover monumental sacred architecture, forgotten magical rituals, and increasingly disturbing irregularities.

The sky is eventually revealed to be an artificial magical boundary.

It is not the natural heavens.

It is a colossal seal containing something beyond human comprehension.

When the viewer breaks through this boundary, they discover that the beautiful world below was merely a fragile outer layer of an immense, corrupted metaphysical reality.

The experience culminates in the discovery of a monumental, abandoned celestial throne.

The final revelation must feel tragic rather than triumphant.

## 1.2 Central artistic thesis

**"The closer we get to heaven, the more we discover what heaven was hiding."**

The journey must explore:

- Beauty concealing corruption.
- Sacred architecture hiding forbidden history.
- Magic as a magnificent but dangerous force.
- The tension between salvation and sacrifice.
- The collapse of an apparently perfect world.
- The insignificance of the observer within something unimaginably larger.
- The possibility that heaven itself was constructed to conceal a terrible truth.

Avoid excessive exposition.

Tell the story through architecture, composition, lighting, movement, sound, spatial scale, environmental changes, and restrained typography.

The viewer should discover the narrative by traveling through the world, rather than reading lengthy paragraphs.

## 1.3 Emotional progression

The experience must follow five emotional movements:

**WONDER → UNEASE → HORROR → REVELATION → SILENCE**

Each movement should emerge naturally from the previous one.

Avoid abrupt mood changes without environmental preparation.

The world should gradually transform from beautiful to unsettling, from unsettling to terrifying, and finally from terrifying to strangely peaceful.

---

# 2. CREATIVE REFERENCES AND ORIGINALITY

The project's primary aesthetic reference is the cinematic emotional atmosphere associated with:

- Fate/stay night: Heaven's Feel.
- Dark supernatural anime cinematography.
- Gothic fantasy architecture.
- Occult ritual imagery.
- Tragic mythological fantasy.
- Atmospheric environmental storytelling.
- Monumental surrealist architecture.

In particular, study the general qualities of dramatic backlighting, controlled luminous effects, oppressive shadows, ceremonial geometry, large-scale supernatural phenomena, and carefully framed moments of silence.

These are references for mood, composition, lighting, and emotional impact only.

## Originality requirements

Create a completely original fictional world.

Do not reproduce copyrighted characters, costumes, recognizable character weapons, proprietary symbols, exact magic circles, named abilities, specific anime locations, extracted game models, movie frames, or recreated cinematics.

Do not copy recognizable compositions from individual scenes.

Invent original magical glyphs, environmental motifs, architectural arrangements, ritual mechanisms, and cosmic structures.

The audience may recognize the atmosphere of high-quality dark fantasy anime, but the world must possess its own distinct identity.

### Desired artistic identity

An original combination of:

- Gothic architecture.
- Sacred geometry.
- Moonlit fantasy landscapes.
- Mysterious magical technology.
- Black and crimson supernatural corruption.
- Monumental celestial structures.
- Restrained anime-inspired real-time 3D rendering.

The result should look like an intentionally art-directed experience, not an uncoordinated collection of generic fantasy assets.

---

# 3. DEFINING INTERACTION: REVERSE VERTICAL SCROLL

The central interaction is ascending through the world by scrolling upward.

The application must begin at the bottom of the document.

The viewer must scroll UP to progress.

Scrolling DOWN reverses the journey.

This is a mandatory interaction mechanic.

## 3.1 Expected behavior

- Initial viewport: the lowest world location.
- Scroll upward: the camera ascends through the 3D world.
- Scroll downward: the camera descends through the same world.
- The camera moves continuously rather than teleporting between chapters.
- All major environment transformations are reversible.
- The ending is located physically above the beginning.
- The scroll position determines narrative progress.

Use native browser scrolling where practical.

The normalized progress must conceptually follow:

`ascensionProgress = 1 - scrollTop / maxScroll`

Clamp progress to the range from 0 to 1.

Handle cases where the scrollable range is zero.

Ensure the initial scroll position is set appropriately before revealing the scene, without an obvious visual jump.

Consider browser history restoration, refreshes, and hydration timing.

Do not invert the entire website with CSS transforms.

Do not unnecessarily hijack wheel input.

Do not implement the progression as a simple collection of HTML sections moving vertically.

The primary movement must take place inside an actual 3D world.

## 3.2 Camera system

Build a persistent camera rig capable of:

- Smooth vertical translation.
- Carefully controlled camera target changes.
- Cinematic framing.
- Subtle orientation adjustments.
- Gentle pointer-driven parallax.
- Progress-based camera easing.
- Continuous transitions between five chapters.
- Preventing abrupt motion discontinuities.

The camera should feel as though it is physically flying upward through enormous three-dimensional structures.

Use interpolation and smooth transition curves.

Avoid sudden camera cuts unless a clearly intentional cinematic moment requires one. Prefer continuous movement throughout.

## 3.3 True 3D parallax

Implement genuine perspective-based parallax.

Distant celestial structures must appear to move more slowly than nearby objects.

Foreground objects should display noticeably stronger displacement during camera movement.

Use actual depth separation between:

- Foreground vegetation and small debris.
- Midground structures.
- Monumental architecture.
- Background silhouettes.
- Distant celestial formations.

Pointer movement may cause subtle camera offset, but must not overwhelm the scroll interaction.

Avoid excessive rotation, rapid acceleration, and motion that could cause discomfort.

## 3.4 Initial interaction hint

Show a subtle cinematic instruction:

**SCROLL UP TO ASCEND**

For touch devices:

**SWIPE UP TO ASCEND**

The instruction should fade naturally as the journey begins.

Provide a discreet alternative to scrolling, including accessible chapter navigation.

At the final chapter, provide an option to descend again.

---

# 4. THE FIVE-CHAPTER CINEMATIC JOURNEY

All chapters must exist within one coherent, continuous world.

Do not treat them as five unrelated scenes or five separate web pages.

Each chapter should have a distinct visual composition, emotional purpose, environmental identity, and transitional behavior.

The chapter boundaries may use overlapping progression ranges to create smooth transitions.

The percentages below are suggested narrative regions, not mandatory hard cuts.

---

## CHAPTER I — THE MOONLIT OATH

**Approximate progress: 0%–20%**

### Narrative purpose

Introduce the viewer to a mysterious, sacred, apparently beautiful world.

The opening must create emotional attachment to the environment before revealing its hidden corruption.

### Environment

A vast moonlit garden extends beneath an enormous pale celestial body.

At its center stands an ancient, luminous tree.

The tree should feel old, sacred, beautiful, and slightly unnatural.

Around the tree are:

- Long silver-tinted grass.
- Pale flowers.
- Drifting petals.
- Wisps of mist.
- Small particles of luminous magical energy.
- Ancient stone fragments.
- Partially buried monuments.
- Distant ruined towers.
- Faint celestial structures hidden among clouds.

The garden should feel spacious rather than crowded.

### Central landmark

Create an original sacred tree using procedural geometry.

Suggested characteristics:

- Massive twisting trunk.
- Carefully distributed branches.
- Silvery or pale ivory foliage.
- Faint internal illumination.
- Subtle magical veins within the bark.
- Softly animated leaves and branches.

The tree must have a readable silhouette.

Avoid creating an indistinct glowing mass.

### Lighting

Primary illumination comes from a large, cold moon.

Use subtle indirect environmental lighting.

Introduce limited pale gold accents around ceremonial objects.

Keep the scene dark enough to evoke nighttime while preserving readable geometry and depth.

### Color palette

- Midnight blue.
- Desaturated violet.
- Moonlit ivory.
- Dark slate.
- Pale silver.
- Very restrained antique gold.

### Environmental behavior

The grass moves gently in the wind.

Particles drift slowly.

Flowers or petals react subtly to environmental motion.

The moon and distant architecture create strong depth references.

A faint crimson anomaly may appear far above, but should be difficult to notice initially.

### Camera composition

Begin near ground level.

Frame the luminous tree against the moon.

Use foreground vegetation to communicate depth.

The camera should slowly ascend toward the distant sacred structures.

### Emotional tone

Beautiful, tranquil, mysterious, melancholic.

The viewer should feel wonder with a subtle underlying sadness.

---

## CHAPTER II — THE FORGOTTEN SANCTUARY

**Approximate progress: 20%–40%**

### Narrative purpose

Reveal the grandeur of an ancient civilization whose architecture appears connected to powerful ceremonial magic.

Introduce the first clear signs that the world is artificially constructed or magically maintained.

### Environment

The camera ascends past the tree canopy into a vast floating sanctuary.

Create original monumental gothic-fantasy architecture.

Include:

- Colossal stone columns.
- Broken vaulted arches.
- Floating ritual platforms.
- Suspended bridges.
- Enormous stone rings.
- Ancient ceremonial altars.
- Luminous carved inscriptions.
- Fractured stained-glass-like structures.
- Floating architectural fragments.
- Dense clouds far below.

The sanctuary must feel physically enormous.

Use the scale of its structures to make the viewer feel small.

### Magical geometry

Develop an original visual language of magic.

Use a combination of:

- Concentric circles.
- Rotating ceremonial rings.
- Invented geometric inscriptions.
- Interlocking glyph patterns.
- Thin luminous filaments.
- Angular and radial symbols.
- Floating ritual fragments.

Do not reproduce existing anime magic-circle designs.

The symbols should have an internally consistent design language.

### Magical activation

As the camera ascends:

- Inactive inscriptions begin to glow.
- Selected rings slowly rotate.
- Small streams of magical energy connect structures.
- Architectural elements respond to the viewer's presence.
- Faint red light appears behind selected stone fractures.

The effects should be elegant and restrained.

Avoid neon overload.

### Early anomalies

Introduce irregularities that suggest an impending disaster:

- Some inscriptions illuminate in the wrong sequence.
- One ring rotates against the expected direction.
- Small architectural fragments drift against gravity.
- Thin black growths appear in a few stone seams.
- Distant structures briefly seem misaligned.
- Faint crimson pulses travel through otherwise golden symbols.

Avoid revealing the source of corruption too early.

### Lighting

Combine moonlight with faint ceremonial illumination.

Use pale gold as the primary magical accent.

Introduce increasingly noticeable crimson light in isolated areas.

### Color palette

- Deep navy.
- Cold charcoal.
- Antique gold.
- Weathered stone.
- Desaturated ivory.
- Restrained crimson.

### Emotional tone

Sacred grandeur, loneliness, unease, forbidden history.

The viewer should begin questioning whether this sanctuary was built to worship something or imprison it.

---

## CHAPTER III — THE SEVENTH SEAL

**Approximate progress: 40%–60%**

### Priority

This is the most important chapter in the project.

Its visual quality must receive special attention.

The experience should build toward one powerful revelation:

**THE SKY IS NOT A SKY. IT IS A SEAL.**

### Narrative purpose

The viewer reaches the apparent upper boundary of the world.

What once appeared to be an endless celestial sky reveals itself as an enormous artificial magical barrier.

This boundary has been concealing something.

The viewer must approach, witness its fracture, and physically pass through it.

### Environment

Create an immense curved celestial structure surrounding or spanning the upper world.

The boundary should feel like a supernatural firmament rather than a technologically manufactured dome.

Its composition may include:

- An enormous translucent spherical or curved membrane.
- Multiple overlapping celestial layers.
- Monumental embedded ritual rings.
- Faint sacred inscriptions.
- Thin luminous energy pathways.
- Massive structural seams.
- Slowly rotating containment mechanisms.

It should feel like an ancient magical system designed to maintain a false reality.

### Signature effect: SACRED SKY FRACTURE SYSTEM

Implement a convincing spatial fracture effect using real 3D geometry and shader techniques.

The fracture must not be represented only by a flat PNG or a screen-space crack overlay.

The viewer must perceive that the sky has an actual surface and spatial thickness.

#### Phase 1 — Dormant boundary

The celestial membrane appears almost natural.

Its magical geometry is barely visible.

The atmosphere remains beautiful.

#### Phase 2 — Awakening

Faint inscriptions emerge.

Thin fracture lines appear across the membrane.

A low-intensity crimson glow becomes visible beneath selected cracks.

The boundary begins to appear unstable.

#### Phase 3 — Structural failure

The inscriptions flicker and begin disappearing.

The fractures expand.

Light leaks through the openings.

Selected geometric sections shift apart.

Embedded ritual rings lose alignment.

Subtle supernatural distortion appears around the fracture edges.

#### Phase 4 — The rupture

The central seal physically breaks.

Curved fragments move apart in three-dimensional space.

The viewer sees a vast dark realm beyond.

Bright ivory and crimson backlighting creates an overwhelming silhouette.

The camera continues approaching the opening.

#### Phase 5 — Crossing the false sky

The camera passes through the broken barrier.

The viewer should briefly perceive the thickness of the celestial boundary.

For a moment, the beautiful world below remains visible through the opening.

This is the project's defining revelation.

The world below was not the entire universe.

It was merely an enclosed layer.

### Technical requirements

Use appropriate combinations of:

- Custom GLSL shaders.
- Procedural fracture patterns.
- Spatially separated geometry.
- Controlled fragment movement.
- Emissive fracture lines.
- Layered transparency where practical.
- Backlighting.
- Depth-aware particle effects.
- Carefully synchronized camera motion.

Use a stable, deterministic fracture system.

The fracture should respond continuously to ascension progress.

Descending through the scene must reconstruct the boundary coherently.

Do not rely exclusively on one-time animation triggers that fail when scrolling backward.

### Visual hierarchy

The fracture itself must be the focal point.

Avoid unnecessary explosions, overwhelming particles, constant screen shake, or excessive bloom.

The effect should emphasize monumental scale, weight, tension, and supernatural beauty.

### Emotional tone

Awe, terror, forbidden revelation.

The viewer should feel that they have crossed a boundary they were never meant to approach.

---

## CHAPTER IV — THE UNBOUND RITUAL

**Approximate progress: 60%–82%**

### Narrative purpose

Reveal what exists beyond the artificial heavens.

The viewer enters a corrupted metaphysical realm where an ancient ritual has failed catastrophically.

This must feel like supernatural corruption, not technological malfunction.

### Environment

The realm beyond the seal is enormous, unstable, and hostile.

Create a dramatic composition involving:

- Fragmented sacred architecture.
- Floating cathedral remains.
- Massive detached stone rings.
- Broken ceremonial platforms.
- Shattered ritual altars.
- Suspended columns.
- Black crystalline fragments.
- Crimson luminous fractures.
- Vast empty regions of darkness.
- Distorted spatial formations.
- Ancient monuments partially consumed by darkness.

The environment should feel like the remains of a divine mechanism collapsing from within.

### Signature effect: RITUAL CORRUPTION SYSTEM

Create an original procedural corruption system.

The corruption must appear to behave according to an underlying supernatural force.

It should not look like random glitch particles, digital screen artifacts, ordinary smoke, or generic fire.

#### Corruption behavior A — Shadow propagation

Dark tendrils grow across selected architectural surfaces.

They may resemble twisting roots, branching veins, or unnatural flowing shadows.

Use procedural curves, segmented geometry, shaders, or other efficient techniques.

Growth must be driven by normalized ascension progress.

#### Corruption behavior B — Sacred geometry decay

Ceremonial symbols lose structural integrity.

Thin cracks appear in ritual surfaces.

Fragments detach and drift away.

Previously stable magical shapes become distorted.

#### Corruption behavior C — Crimson leakage

Black surfaces develop narrow, luminous crimson seams.

The light should resemble supernatural energy escaping from within ancient material.

Use controlled emissive shading.

#### Corruption behavior D — Fragmentation

Selected structures partially dissolve into instanced geometric fragments.

Fragments follow coherent motion fields rather than purely random trajectories.

Their movement must be deterministic and reversible.

#### Corruption behavior E — Spatial instability

Introduce selective spatial deformation using procedural noise.

Distortion should remain readable.

The viewer must still recognize the architecture and understand the scale of the environment.

#### Corruption behavior F — Environmental response

As the corruption intensifies:

- Ambient illumination decreases.
- Crimson light becomes dominant.
- Distant silhouettes become more threatening.
- Floating debris changes motion.
- Sacred architectural forms become partially corrupted.
- The atmosphere becomes increasingly oppressive.

### Visual composition

Use dramatic negative space.

Surround key structures with darkness.

Establish one or two strong focal points rather than filling every direction with equally intense effects.

The scene should feel terrifying because of scale, contrast, movement, and the implied presence of an overwhelming force.

Do not use rapid flashing.

Do not create excessive camera shake.

Do not overwhelm the scene with constant particle emission.

### Color palette

- Obsidian black.
- Black-violet.
- Deep crimson.
- Dark burgundy.
- Ash-gray stone.
- Isolated pale ivory highlights.

### Emotional tone

Supernatural dread, tragedy, catastrophic beauty.

The viewer should feel that they are witnessing the consequences of an ancient forbidden ritual.

---

## CHAPTER V — THE THRONE WITHOUT GOD

**Approximate progress: 82%–100%**

### Narrative purpose

The viewer finally moves beyond the corrupted region.

The chaos disappears.

The experience transitions into profound silence.

Reveal the final mystery without fully explaining it.

### Environment

The viewer enters an immense, almost motionless cosmic chamber.

At its center is an abandoned celestial throne.

The throne must not resemble an ordinary piece of furniture enlarged to enormous proportions.

Create a monumental original structure whose silhouette suggests a throne, an altar, and an impossible sacred monument simultaneously.

Surround it with:

- Colossal concentric rings.
- Enormous dark ceremonial arches.
- Suspended architectural fragments.
- A distant pale luminous core.
- Sparse drifting particles.
- Impossible geometric arrangements.
- Vast expanses of darkness.
- A barely visible cosmic horizon.

The scale should dwarf everything seen previously.

### Visual direction

Avoid the aggressive effects of the previous chapter.

Remove most of the crimson glow.

Reduce particle density.

Slow environmental movement.

Use controlled ivory illumination.

Allow the camera to reveal the architecture gradually.

The composition should evoke both divinity and abandonment.

### Final reveal

The camera approaches the center of the structure.

The monumental throne is empty.

The surrounding ceremonial machinery appears ancient and still.

The viewer realizes that the journey did not lead toward freedom or salvation.

It led toward the remains of a forgotten truth.

### Final text

Display only the following central line:

**"Heaven was never a place. It was a promise someone broke."**

Use restrained, elegant typography.

Do not display a victory message, congratulatory screen, achievement notification, or lengthy explanation.

Allow the viewer to remain in the final environment.

Provide a subtle accessible action:

**DESCEND AGAIN**

Activating this action must return the viewer through the existing journey.

### Emotional tone

Revelation, grief, stillness, awe.

The ending should linger emotionally.

---

# 5. GLOBAL ART DIRECTION

## 5.1 Rendering philosophy

The project must resemble a carefully art-directed, real-time, anime-inspired dark fantasy cinematic.

Aim for a balance between:

- Stylized material rendering.
- Sophisticated lighting.
- Strong atmospheric perspective.
- High-quality 3D silhouettes.
- Controlled postprocessing.
- Procedural environmental detail.
- Clear cinematic composition.

Do not aim for generic photorealism at the expense of artistic cohesion.

Do not use simplistic low-poly environments as a substitute for visual refinement.

Procedural geometry is acceptable, but it must be arranged and shaded convincingly.

## 5.2 Global color language

| Environment | Primary colors | Accent |
|---|---|---|
| Moonlit Garden | Midnight blue, violet, ivory | Pale silver |
| Sanctuary | Slate, navy, weathered stone | Antique gold |
| Seventh Seal | Ivory, cold blue, dark violet | Crimson fracture light |
| Unbound Ritual | Obsidian, burgundy, black-violet | Emissive red |
| Final Throne | Absolute darkness, desaturated violet | Pale ivory |

Color transitions must occur gradually.

Avoid instantly replacing the entire palette between chapters.

## 5.3 Lighting

Create a progressive lighting narrative.

The opening should use soft moonlight.

The sanctuary should introduce ceremonial magical illumination.

The sky fracture should produce powerful backlighting.

The corruption realm should feature isolated crimson illumination within darkness.

The final throne should rely on restrained pale light, silhouettes, and negative space.

Use tone mapping, fog, bloom, and postprocessing only where they improve the scene.

Avoid excessive bloom that destroys geometric readability.

## 5.4 Scale and composition

Make monumental scale a defining feature.

Use:

- Small foreground details contrasted with enormous architecture.
- Deep perspective.
- Meaningful negative space.
- Atmospheric haze.
- Clearly separated foreground, midground, and background.
- Purposeful focal points.
- Strong silhouettes.
- Carefully authored framing.
- Continuous environmental transitions.

Every chapter should offer at least one memorable visual composition.

## 5.5 Typography and interface

Typography should be minimal, cinematic, and elegant.

Use one expressive display typeface and one restrained interface typeface, or a similarly coherent combination.

Only include text that contributes to the experience.

Possible interface elements:

- Initial scroll instruction.
- Discreet chapter indicator.
- Small chapter title.
- Optional sound toggle.
- Accessible navigation controls.
- Final narrative line.
- Descend Again action.

Avoid:

- Hero sections.
- Marketing buttons.
- Repeated cards.
- Dashboard layouts.
- Large navigation bars.
- Excessive informational overlays.
- Generic fantasy UI frames.
- Distracting animated text.

The environment, not the interface, must dominate the viewport.

---

# 6. TECHNICAL STACK

Use a modern, maintainable implementation based on:

- Next.js with App Router.
- TypeScript.
- React.
- Three.js.
- React Three Fiber.
- Drei where useful.
- GSAP and ScrollTrigger where appropriate.
- Tailwind CSS.
- Three.js postprocessing or compatible postprocessing utilities.
- Custom GLSL shaders where necessary.

Use compatible, maintained package versions.

Verify compatibility before selecting dependencies.

Use the existing package manager if the repository is initialized.

Otherwise, prefer pnpm.

Do not introduce a backend, authentication system, database, unnecessary global state library, or external API dependency.

This is a client-side interactive art installation.

It must run locally without paid services, API keys, or proprietary runtime dependencies.

---

# 7. REQUIRED RENDERING ARCHITECTURE

Prefer one persistent WebGL canvas representing a continuous virtual world.

Avoid creating and destroying separate WebGL contexts for individual chapters.

Keep the world spatially continuous.

## 7.1 Suggested subsystem boundaries

Organize the application around:

**Application Shell**
- Next.js route.
- Full-screen experience layout.
- Canvas mounting.
- Error boundaries.
- Fallback content.

**Scroll Progress Controller**
- Native browser scroll measurement.
- Reverse progress normalization.
- Resize handling.
- Direct chapter navigation.
- Browser restoration handling.

**Camera Rig**
- Continuous vertical camera path.
- Smooth orientation interpolation.
- Pointer parallax.
- Cinematic framing.

**World Environment**
- Moonlit garden.
- Floating sanctuary.
- Sacred sky boundary.
- Corrupted ritual realm.
- Celestial throne.

**Magical Effects**
- Original procedural glyphs.
- Ritual rings.
- Luminous energy paths.
- Sacred sky fractures.
- Shadow corruption.
- Geometric fragmentation.

**Visual Orchestration**
- Progress-driven chapter transitions.
- Lighting evolution.
- Atmospheric changes.
- Shader parameter updates.

**Interface Overlay**
- Minimal navigation.
- Chapter title display.
- Sound controls if implemented.
- Accessibility alternatives.

**Performance Manager**
- Rendering quality adaptation.
- Resource cleanup.
- Geometry budgets.
- Effect intensity control.

**Testing Utilities**
- Progress mathematics.
- Chapter mapping.
- Interpolation behavior.
- Reversibility logic.

Use an architecture that is understandable and maintainable.

Avoid unnecessary abstraction.

## 7.2 Animation architecture

Use a single normalized ascension timeline as the primary source of truth.

Environment effects should derive their state from this progress value.

Separate immediate scroll target progress from smoothly interpolated visual progress if necessary.

Avoid triggering expensive React rerenders on every animation frame.

Use refs, render-loop state, or an appropriate lightweight external store for high-frequency updates.

Use consistent interpolation curves and deterministic procedural generation.

Important animated systems must remain correct when the viewer scrolls backward, jumps between chapters, or resizes the browser.

Avoid animation implementations that only work during one uninterrupted forward playback.

---

# 8. PROCEDURAL ENVIRONMENT AND ASSET STRATEGY

Prefer original procedural geometry, instanced meshes, shaders, and reusable materials.

High-quality external assets may be used only when their licensing allows reuse and they materially improve visual quality.

Every external asset must have its license and source recorded.

Never extract assets from commercial anime, games, films, or copyrighted productions.

## 8.1 Recommended procedural elements

- Instanced grass.
- Procedural foliage.
- Original tree geometry.
- Modular gothic arches.
- Stone columns.
- Suspended ritual rings.
- Instanced particles.
- Invented magical glyphs.
- Procedural fracture lines.
- Floating geometric shards.
- Curved shadow tendrils.
- Energy ribbons.
- Stylized crystalline structures.
- Large-scale celestial architecture.
- Shader-driven sky surfaces.

## 8.2 Material strategy

Create a consistent material language.

Stone should feel ancient and weathered.

Metal should have restrained antique highlights.

Magical surfaces may use emissive shaders but should retain readable physical form.

Shadow corruption should feel different from ordinary stone and metal.

Avoid assigning intense glow to every object.

Use material variation to communicate age, sacredness, and corruption.

## 8.3 Asset limitations

If suitable external assets cannot be acquired, create original procedural approximations.

Never leave a major chapter completely empty because an external asset was unavailable.

Prefer one carefully constructed landmark over many poorly integrated objects.

Artistic consistency takes priority over raw polygon count.

---

# 9. SIGNATURE VISUAL EFFECTS

The project must feature several distinct visual systems.

## 9.1 Moonlit atmospheric system

Implement:

- Subtle drifting particles.
- Soft fog.
- Depth-dependent atmospheric fading.
- Controlled illumination.
- Gentle environmental motion.

Use inexpensive approximations where appropriate.

## 9.2 Magical inscription system

Create original procedural glyphs and ceremonial rings.

Support:

- Rotation.
- Progressive activation.
- Emission intensity.
- Layered geometric patterns.
- Scene integration.
- Optional synchronization with nearby magical structures.

Ensure symbols are recognizable as deliberate ritual geometry rather than random glowing lines.

## 9.3 Sacred sky fracture system

This is the primary technical and artistic challenge.

Requirements:

- A visually substantial celestial boundary.
- Genuine 3D spatial presence.
- Progressive fracturing.
- Visible glowing cracks.
- Structural separation.
- Revealed geometry beyond the barrier.
- Smooth camera passage through the opening.
- Reversible fracture progression.

Use custom shader techniques where beneficial.

If a purely procedural fracture shader cannot produce sufficient spatial credibility, combine shader effects with explicitly segmented curved geometry.

A stable, coherent illusion is preferable to a technically elaborate but visually broken simulation.

## 9.4 Shadow corruption system

Implement corruption progression using a controlled combination of:

- Procedural tendril growth.
- Surface deformation.
- Crimson emissive leakage.
- Geometric fragmentation.
- Material transition.
- Coherent particle motion.
- Environmental lighting response.

Use deterministic progress-based state.

Avoid random corruption behavior that changes drastically across repeated ascents.

## 9.5 Celestial throne reveal

Implement a progressive reveal emphasizing:

- Monumental geometry.
- Scale.
- Negative space.
- Controlled camera movement.
- Minimal particle motion.
- Strong silhouettes.
- A restrained central light source.

The scene should derive its emotional impact primarily from composition rather than visual noise.

---

# 10. CAMERA AND TRANSITION DIRECTING

Treat camera movement as authored cinematography.

The viewer should never feel like they are switching between unrelated pages.

Create a coherent vertical world arrangement.

Use spatial overlap where necessary so objects from one chapter remain briefly visible during the next.

### Suggested transition logic

**Garden → Sanctuary**

The viewer rises through branches, mist, and ancient stone structures.

The sanctuary gradually emerges above the clouds.

**Sanctuary → Seventh Seal**

Floating ritual rings grow larger.

The camera approaches the enormous celestial boundary.

Crimson anomalies become increasingly visible.

**Seventh Seal → Corruption**

The seal fractures.

The camera approaches the opening, crosses the boundary, and sees an entirely different realm beyond.

This transition must be the strongest cinematic moment.

**Corruption → Throne**

Violent environmental motion gradually subsides.

Crimson illumination fades.

Darkness expands.

The celestial throne slowly emerges.

### Camera motion constraints

Avoid:

- Unnecessary teleportation.
- Large sudden rotations.
- Uncontrolled oscillations.
- Excessive screen shake.
- Visible clipping through major architecture.
- Abrupt changes in field of view.
- Blank frames during transitions.

The viewer must feel a real, uninterrupted ascent through space.

---

# 11. INTERACTION DESIGN

The experience should be mostly observational, but subtly responsive.

## Primary interaction

Reverse scrolling controls ascent and descent.

## Secondary interactions

### Pointer parallax

Small mouse movements shift the camera perspective slightly.

Do not allow pointer input to disrupt the main camera path.

### Environmental response

Selected nearby particles or energy formations may react subtly to pointer proximity.

### Magical activation

The viewer's ascent may cause magical structures to illuminate or rotate.

### Reality instability

Corruption intensity increases as the viewer approaches and crosses the celestial boundary.

### Chapter navigation

Provide discreet, accessible controls allowing direct movement to major chapters.

These controls must update native scroll position consistently with the normalized progress model.

### Reverse exploration

Scrolling backward must reverse the narrative transformations coherently.

The sky must reconstruct as the viewer descends.

Corruption effects must recede.

Magical systems should return to their earlier states.

### Audio

If suitable original or licensed ambient audio is available, optional atmospheric audio may be included.

Potential audio layers:

- Wind and distant ambience.
- Low ceremonial resonance.
- Subtle magical pulses.
- Deep structural tension near the seal.
- Ominous low-frequency atmosphere during corruption.
- Quiet ambient resonance at the throne.

Audio must be muted by default.

Only start audio after explicit user interaction.

Respect reduced-motion and accessibility preferences.

If audio assets are unavailable or unsuitable, prioritize the visual experience.

Do not depend on external streaming audio services.

---

# 12. IMPECCABLE DESIGN REFINEMENT

If the Impeccable design skill is available in the environment, use it to refine the project's design quality.

Inspect the installed skill documentation before using it.

Do not unnecessarily reinstall it.

If the skill supports project-scoped initialization, configure the project appropriately.

Create a meaningful `DESIGN.md` document describing:

- Artistic thesis.
- Emotional progression.
- Visual identity.
- Chapter palettes.
- Lighting principles.
- Gothic architectural language.
- Original magical symbolism.
- Typography.
- Composition.
- Motion behavior.
- Interface restrictions.
- Accessibility expectations.
- Performance compromises.

Use the skill for actual design refinement when available, not merely as a mention in the documentation.

If Impeccable is unavailable, continue using the explicitly defined design direction in this prompt.

Do not block project completion solely because the skill is unavailable.

Do not treat design linting as a replacement for viewing actual rendered scenes.

---

# 13. PERFORMANCE REQUIREMENTS

The experience must be designed for practical real-time browser rendering.

Target approximately:

- 60 FPS on capable desktop hardware.
- 30 FPS or better on supported mobile hardware.

These are performance targets, not guaranteed results.

Measure them where tools and hardware permit.

## Required optimization strategies

- Adaptive device pixel ratio.
- Reusable geometries.
- Reusable materials.
- Instanced rendering where appropriate.
- Sensible polygon budgets.
- Limited transparent overdraw.
- Controlled postprocessing.
- Frustum culling where practical.
- Efficient texture management.
- Proper disposal of GPU resources.
- Reduced visual effects on weaker devices.
- Efficient particle systems.
- Avoiding unnecessary geometry allocations per frame.
- Browser resize handling.
- Reduced or paused rendering when appropriate.

Avoid generating large arrays, geometries, materials, or random scene content on every animation frame.

Keep the visuals deterministic.

Ensure repeated ascents and descents do not cause uncontrolled resource growth.

## Mobile-specific quality

Do not simply shrink the desktop composition.

Adjust:

- Camera framing.
- Important object scale.
- Visual effect density.
- Text size.
- Navigation placement.
- Render resolution.
- Postprocessing cost.

Preserve the identity of the experience on smaller screens.

---

# 14. ACCESSIBILITY AND RESILIENCE

The artwork must remain usable beyond high-end gaming PCs.

Implement:

- Keyboard-accessible chapter navigation.
- Touch-based scrolling.
- Readable text contrast.
- Reduced-motion support.
- An alternative narrative presentation when WebGL is unavailable.
- A way to skip intense transitions.
- Appropriate focus management for interface controls.
- Accessible sound controls.
- Sensible behavior when the browser is resized or refreshed.

For reduced-motion mode, preserve progression while reducing aggressive camera interpolation, particle motion, and visual distortion.

Avoid rapid flashing and strobing.

Do not require audio to understand the experience.

Do not make essential navigation depend solely on pointer movement or WebGL interactions.

Provide graceful error handling for unsupported graphics environments.

---

# 15. DEVELOPMENT WORKFLOW

Follow an implementation sequence that results in a complete experience.

Do not sacrifice the main artistic vision to create unnecessary infrastructure.

## PHASE 1 — Repository inspection and foundation

1. Inspect the repository.
2. Determine whether an application already exists.
3. Preserve unrelated existing files.
4. Select stable compatible dependencies.
5. Establish the Next.js application shell.
6. Configure the TypeScript and styling environment.
7. Create the persistent React Three Fiber canvas.
8. Implement a minimal error boundary and WebGL fallback.
9. Create initial project documentation.

If the repository does not exist, initialize it using the selected package manager.

## PHASE 2 — Reverse scroll and camera architecture

1. Create native scroll space.
2. Initialize the document at the bottom.
3. Normalize scroll position into ascension progress.
4. Create the continuous 3D camera rig.
5. Implement depth-aware parallax.
6. Add chapter progress mapping.
7. Add accessible chapter navigation.
8. Verify forward and reverse behavior.

This phase must produce a working scroll-controlled 3D experience before complex visual effects are introduced.

## PHASE 3 — Complete world composition

Build the recognizable main environment for all five chapters.

Prioritize:

1. Moonlit garden.
2. Floating sanctuary.
3. Celestial seal.
4. Corrupted ritual realm.
5. Celestial throne.

Ensure every chapter has strong composition and visible depth.

Do not spend the entire implementation budget polishing only the first scene.

The complete five-chapter journey must exist before final refinements.

## PHASE 4 — Signature effects

Implement:

- Original magical inscriptions.
- Sky boundary activation.
- Sacred sky fracture.
- Physical passage through the opening.
- Shadow corruption.
- Floating structural fragmentation.
- Lighting evolution.
- Final throne reveal.

Prioritize the sky fracture and camera passage.

## PHASE 5 — Artistic refinement

Inspect rendered scenes.

Improve:

- Composition.
- Geometry silhouettes.
- Lighting.
- Atmospheric depth.
- Material quality.
- Color transitions.
- Scale relationships.
- Particle density.
- Camera framing.
- Typography.
- UI placement.

Do not judge artistic quality from source code alone.

Where browser screenshots are supported, inspect representative frames from every chapter.

## PHASE 6 — Production hardening

Verify:

- Desktop behavior.
- Mobile usability.
- Scroll reversibility.
- Navigation controls.
- Reduced-motion behavior.
- Type safety.
- Linting.
- Unit tests.
- Production build.
- WebGL and shader errors.
- Resource cleanup.

Fix problems discovered during verification.

---

# 16. QUALITY CONTROL AND ACCEPTANCE CRITERIA

The final implementation must satisfy the following standards.

## 16.1 Functional acceptance

- The application runs locally.
- The main experience renders inside a WebGL canvas.
- The initial viewpoint begins at the lowest world location.
- Scrolling upward advances the journey.
- Scrolling downward reverses it.
- All five chapters can be reached.
- Camera movement is spatially continuous.
- Chapter navigation updates progression correctly.
- Direct navigation does not permanently break scroll behavior.
- Resizing does not destroy progression state.

## 16.2 Visual acceptance

- The garden clearly resembles a moonlit sacred fantasy environment.
- The sanctuary contains meaningful original monumental architecture.
- The sky has a convincing artificial magical boundary.
- The seal visibly fractures in three-dimensional space.
- The camera can pass through the opening.
- The corruption realm is visibly different from the sanctuary.
- The corruption behaves like supernatural ritual decay rather than computer glitches.
- The final throne is monumental, recognizable, and visually restrained.
- The five environments form one cohesive visual journey.
- The scenes contain convincing foreground, midground, and background separation.

## 16.3 Technical acceptance

- No major runtime crashes.
- No known shader compilation failures.
- No significant browser console errors caused by the implementation.
- No major geometry disposal leaks during repeated journeys.
- No constant expensive React rerendering during animation.
- No broken initial scroll positioning.
- No abrupt blank transitions.
- No critical horizontal overflow.
- Production build succeeds.

## 16.4 Accessibility acceptance

- Keyboard navigation is usable.
- Touch navigation is supported.
- Reduced-motion mode functions.
- Unsupported WebGL environments receive a meaningful fallback.
- Important text remains readable.
- Intense flashing is avoided.

## 16.5 Testing

Create appropriate automated tests for:

- Reverse scroll normalization.
- Progress clamping.
- Scroll progress edge cases.
- Chapter range mapping.
- Direct chapter navigation calculations.
- Camera-path interpolation mathematics where testable.
- Reversible transition state calculations.
- Deterministic corruption progression.

Use a suitable lightweight testing framework compatible with the project.

Do not add a large testing infrastructure unnecessarily.

---

# 17. VISUAL VERIFICATION

Actual rendered results must be inspected when the environment supports browser automation, screenshots, or graphical previews.

Do not rely entirely on reading the code.

Capture or inspect representative states:

1. Beginning of Chapter I.
2. Midway through Chapter II.
3. Sky before fracturing.
4. Sky during fracture.
5. Camera crossing the broken boundary.
6. Corruption at high intensity.
7. Final celestial throne.

Check whether:

- Major geometry is visible.
- Materials render correctly.
- Camera positions are sensible.
- The world has meaningful depth.
- The fracture is visually convincing.
- UI elements remain readable.
- No major objects intersect the camera unexpectedly.
- Lighting and fog do not obscure the entire scene.

If screenshots expose visual problems, refine the implementation.

If actual browser or GPU verification is unavailable, explicitly state this limitation in the final report.

Never claim that screenshots, FPS measurements, or visual inspections were performed if they were not.

---

# 18. DOCUMENTATION REQUIREMENTS

Create and maintain the following project documentation.

## README.md

Include:

- Project overview.
- Technology stack.
- Requirements.
- Installation instructions.
- Development commands.
- Production build commands.
- Local preview instructions.
- Controls.
- Browser compatibility notes.
- Known limitations.

## DESIGN.md

Include:

- Artistic thesis.
- Heaven's Feel-inspired mood references, without asset reproduction.
- Original world-building concepts.
- Emotional progression.
- Chapter descriptions.
- Color palettes.
- Lighting strategy.
- Typography.
- Visual composition.
- Motion direction.
- Special effect principles.
- Accessibility considerations.

## ARCHITECTURE.md

Include:

- Overall application architecture.
- Core rendering subsystems.
- Reverse scroll mathematics.
- Normalized progression.
- Camera rig.
- World organization.
- Scene transition logic.
- Magical systems.
- Fracture implementation.
- Corruption implementation.
- Performance considerations.
- Major implementation tradeoffs.

## AGENTS.md

If an equivalent project instruction file does not already exist, create a lightweight `AGENTS.md` explaining:

- Repository conventions.
- Preferred implementation patterns.
- Component responsibilities.
- Rendering architecture boundaries.
- Verification commands.
- Art direction constraints.

Do not overwrite unrelated existing instructions.

## ASSET_ATTRIBUTION.md

If external assets are used, record:

- Asset name.
- Source URL.
- Creator.
- License.
- Attribution requirements.
- Any relevant usage restrictions.

If all visual assets are generated procedurally, explicitly document that.

---

# 19. FINAL DELIVERABLES

Deliver a fully implemented, locally runnable, interactive dark-fantasy web art project.

The final result must include:

1. Complete source code.
2. Required application configuration.
3. All necessary dependencies.
4. Working continuous 3D world.
5. Functional reverse scrolling.
6. Smooth camera transitions.
7. Five complete environmental chapters.
8. Sacred sky fracture system.
9. Ritual corruption system.
10. Monumental celestial throne reveal.
11. Minimal functional interface.
12. Responsive behavior.
13. Accessibility alternatives.
14. Appropriate automated tests.
15. `README.md`.
16. `DESIGN.md`.
17. `ARCHITECTURE.md`.
18. Asset attribution where applicable.
19. Production-build verification.

In your final report, clearly explain:

- What was actually implemented.
- Which original artistic ideas were successfully realized.
- How reverse scrolling works.
- How genuine 3D parallax is achieved.
- How the camera moves between chapters.
- How the sacred sky fracture is constructed.
- How the corruption system works.
- What was visually verified.
- What was tested.
- Any known issues.
- Any hardware or asset limitations.
- Exact development commands.
- Exact production build and start commands.

Distinguish completed features from approximations or partially implemented features.

Do not describe unfinished work as fully complete.

---

# 20. IMPLEMENTATION PRIORITIES UNDER CONSTRAINTS

If execution time, context, tools, assets, or hardware resources become limited, use this priority order:

**Priority 1 — Working foundation**

A locally runnable Next.js application with a functional persistent WebGL canvas, native reverse scrolling, smooth camera movement, and real 3D depth.

**Priority 2 — Complete five-chapter journey**

All chapters must have meaningful, distinguishable environments and a continuous spatial relationship.

**Priority 3 — Sacred sky fracture**

Implement the defining visual moment of approaching, breaking, and crossing the celestial seal.

**Priority 4 — Ritual corruption**

Develop coherent supernatural corruption using procedural geometry and shader effects.

**Priority 5 — Artistic quality**

Refine lighting, composition, materials, fog, silhouette readability, typography, and transitions.

**Priority 6 — Production readiness**

Improve performance, accessibility, documentation, responsive behavior, automated tests, and build reliability.

Never replace broken 3D systems with empty HTML sections just to pass the build.

Never make the experience appear complete by replacing most of the actual world with pre-rendered background images.

If full cinematic fidelity is beyond the available resources, build a cohesive, visually convincing procedural approximation and clearly report the tradeoff.

A complete, carefully authored experience is preferable to many disconnected, unfinished technical experiments.

---

# 21. NON-NEGOTIABLE CREATIVE RESTRICTIONS

DO NOT create:

- A conventional landing page.
- A marketing website.
- A SaaS dashboard.
- A portfolio layout.
- A sequence of static image slides.
- A flat parallax-only website.
- An anime character showcase.
- A fighting game interface.
- A generic low-poly fantasy environment without artistic refinement.
- A cyberpunk-themed simulation.
- A world dominated by random glowing particles.
- A collection of unrelated chapter environments.
- A project dependent on inaccessible paid APIs.
- A direct reproduction of copyrighted Fate imagery.

DO create:

- One continuous original 3D world.
- Cinematic ascending camera movement.
- Authentic spatial parallax.
- Monumental gothic-fantasy architecture.
- Sophisticated moonlit atmosphere.
- An original and internally consistent magical visual language.
- A physically convincing false-sky boundary.
- A dramatic spatial fracture reveal.
- Procedural supernatural corruption.
- An emotionally powerful final scene.
- Strong performance-conscious implementation.
- A fully runnable, verifiable project.

The primary visual language must be Gothic Occult Dark Fantasy.

The strongest cinematic influence should be tragic supernatural anime atmosphere, not futuristic sci-fi technology.

---

# 22. FINAL CREATIVE DIRECTIVE

Build this experience as an original piece of atmospheric digital art.

The viewer should not feel as though they are exploring a website.

They should feel as though they are physically ascending through a sacred world that is gradually revealing a terrifying secret.

The opening should be beautiful enough that the viewer wishes to remain there.

The sanctuary should create admiration mixed with suspicion.

The celestial boundary should inspire awe.

The breaking of the sky should be unforgettable.

The corruption beyond it should feel tragic, ancient, and overwhelming.

The final throne should feel silent, enormous, and abandoned.

Above all, preserve these qualities:

**BEAUTY. MYSTERY. TRAGEDY. SCALE. SILENCE.**

Do not confuse technical complexity with artistic quality.

Use meaningful composition, spatial depth, controlled illumination, and deliberate pacing.

Allow the strongest moments to emerge from contrast:

Beautiful moonlight against ominous shadow.

Sacred inscriptions against crimson corruption.

Colossal architecture against empty space.

Violent supernatural collapse against the silence of the final throne.

The most important moment is the camera crossing the broken celestial seal and revealing that the entire beautiful world below was only a fragile outer shell of a much larger, corrupted reality.

The experience should leave the viewer with the feeling that they have discovered a forbidden truth.

The final emotional progression must be:

**WONDER → UNEASE → HORROR → REVELATION → SILENCE**

---

# 23. BEGIN IMPLEMENTATION

Start by inspecting the current repository and establishing the required technical foundation.

Create the complete experience according to the instructions above.

Do not stop at analysis or planning.

Proceed through architecture, implementation, visual refinement, testing, and production verification.

Use available browser and screenshot tools to evaluate the actual rendered result whenever possible.

Continue improving the implementation until the completed experience satisfies the core technical and artistic acceptance criteria, within the available execution constraints.

Report accurately what was completed and what remains limited.

**BEGIN THE IMPLEMENTATION NOW.**