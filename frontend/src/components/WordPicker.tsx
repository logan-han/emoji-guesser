interface WordPickerProps {
  options: string[];
  secondsLeft: number | null;
  onChoose: (word: string) => void;
}

export default function WordPicker({ options, secondsLeft, onChoose }: WordPickerProps) {
  return (
    <div className="word-picker-backdrop">
      <div className="card word-picker-card">
        <div className="word-picker-head">
          <div>
            <p className="eyebrow">Your turn to describe</p>
            <h2 className="section-title">Pick a <em>word</em></h2>
            <span className="sr-only">Choose a Word to Describe</span>
          </div>
          <div className="timer">
            <span className="label">Choose in</span>
            <span>0:{(secondsLeft || 0).toString().padStart(2, '0')}</span>
          </div>
        </div>
        <p className="helper-copy">Select one of the words below.</p>
        <div className="word-choices">
          {options.map((word, index) => (
            <button key={word} onClick={() => onChoose(word)} className="word-choice">
              <span className="num">0{index + 1}</span>
              {word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
