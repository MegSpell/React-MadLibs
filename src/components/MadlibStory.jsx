export default function MadlibStory({ text, onRestart, onNew }) {
  return (
    <div className="madlib-story">
      <h2>Your Story</h2>
      <p className="story">{text}</p>

      <div className="actions">
        <button className="btn" onClick={onRestart} aria-label="Restart form">
          Restart
        </button>
        <button className="btn outline" onClick={onNew} aria-label="Use same story again">
          Make Another
        </button>
      </div>
    </div>
  );
}
