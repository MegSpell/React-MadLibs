export default function StorySelector({ stories, selectedId, onSelect, disabled }) {
  return (
    <fieldset className="story-selector" disabled={disabled}>
      <legend>Choose a Story</legend>

      <select
        aria-label="Choose story"
        value={selectedId}
        onChange={(evt) => onSelect(evt.target.value)}
      >
        {stories.map((s) => (
          <option key={s.id} value={s.id}>
            {s.title}
          </option>
        ))}
      </select>

      {disabled && (
        <small className="muted">
          *restart to use same story or make another to change the story.
        </small>
      )}
    </fieldset>
  );
}
