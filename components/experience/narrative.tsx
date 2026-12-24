const chapters = [
  ['oath', 'I — The Moonlit Oath', 'Beneath an enormous pale moon, an ancient luminous tree stands in a silver garden. Petals drift among forgotten monuments. The world is beautiful, sacred, and quietly sorrowful.'],
  ['sanctuary', 'II — The Forgotten Sanctuary', 'Above the canopy, broken arches and colossal ritual rings hang over clouds. Golden inscriptions awaken. One ring turns against the others. Crimson light escapes from the stone. Was this place built to worship something, or imprison it?'],
  ['seal', 'III — The Seventh Seal', 'The heavens have a surface. Inscriptions emerge across an immense curved boundary. Cracks open, thick fragments separate, and a dark realm appears beyond. Passing through the breach reveals the beautiful world below as a fragile enclosed layer.'],
  ['ritual', 'IV — The Unbound Ritual', 'Beyond the false sky lie the remains of a failed divine ritual. Shadows spread over shattered cathedrals. Sacred forms decay; crimson light leaks from ancient stone. The collapse feels older and larger than anything below.'],
  ['throne', 'V — The Throne Without God', 'The crimson fades. Movement subsides. A monumental celestial throne emerges in pale light, surrounded by still ceremonial rings and vast darkness. It is empty. The ascent ends in revelation, grief, and silence.'],
] as const;

export default function Narrative() {
  return (
    <article id="narrative" className="narrative" tabIndex={-1} aria-labelledby="narrative-title">
      <p className="eyebrow">An alternative to the visual experience</p>
      <h2 id="narrative-title">Beyond the false sky</h2>
      <p>The complete story is available here without motion, sound, or WebGL. The interactive world contains five graybox environments and a reversible sacred sky fracture. The ritual realm now decays and reconstructs with scroll; final artistic refinement is still in development.</p>
      <nav aria-label="Narrative chapters">{chapters.map(([id, title], i) => <a key={id} href={`#${id}`} aria-label={title}>Chapter {i + 1}</a>)}</nav>
      {chapters.map(([id, title, text]) => <section id={id} key={id}><h3>{title}</h3><p>{text}</p></section>)}
      <blockquote>Heaven was never a place. It was a promise someone broke.</blockquote>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Full document entry resets native scroll ownership; browser Back restores the previous journey. */}
      <a href="/" className="text-link">Return to the scene</a>
    </article>
  );
}
