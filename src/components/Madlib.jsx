import { useState, useMemo } from "react";
import StorySelector from "./StorySelector";
import MadlibForm from "./MadlibForm";
import MadlibStory from "./MadlibStory";
import stories from "../data/stories";

export default function Madlib() {
  // Which story (by id) the user picked
  const [storyId, setStoryId] = useState(stories[0].id);

  // Collected form values
  const [values, setValues] = useState({});

  // Whether we’re showing the finished story
  const [showStory, setShowStory] = useState(false);

  // Resolve the active story (fallback to first if not found)
  const activeStory = useMemo(() => {
    return stories.find((s) => s.id === storyId) ?? stories[0];
  }, [storyId]);

  function handleSelectStory(id) {
    setStoryId(id);
    setValues({});
    setShowStory(false); // back to form when switching stories
  }

  function handleSubmit(formValues) {
    setValues(formValues);
    setShowStory(true);
  }

  function handleRestart() {
    setValues({});
    setShowStory(false);
  }

  return (
    <div className="madlib">
      {/* Show the story chooser ONLY on the form screen */}
      {!showStory && (
        <StorySelector
          stories={stories}
          selectedId={storyId}
          onSelect={handleSelectStory}
        />
      )}

      {!showStory ? (
        <MadlibForm
          key={storyId}               // reset form when story changes
          fields={activeStory.fields} // dynamic inputs per story
          onSubmit={handleSubmit}
        />
      ) : (
        <MadlibStory
          text={activeStory.template(values)}
          onRestart={handleRestart}
          onNew={() => handleSelectStory(storyId)} // same story, new run
        />
      )}
    </div>
  );
}
