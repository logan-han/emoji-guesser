export default function HintRail({ hint }: { hint: string }) {
  const hintLetters = hint ? hint.split('') : [];
  return (
    <div className="hint-rail" aria-label="Word hint">
      {hintLetters.length > 0 ? hintLetters.map((character, index) => (
        character === ' '
          ? <div key={index} className="hint-space" />
          : <div key={index} className={`hint-letter ${character === '_' ? 'blank' : ''}`}>{character === '_' ? '_' : character}</div>
      )) : <div className="canvas-empty">Hint pending</div>}
    </div>
  );
}
