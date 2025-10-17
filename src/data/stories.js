const stories = [
  {
    id: "dog-park",
    title: "A Day at the Dog Park",
    fields: [
      { name: "adjective", label: "Adjective", placeholder: "ex: fuzzy" },
      { name: "animal", label: "Animal", placeholder: "ex: terrier" },
      { name: "place", label: "Place", placeholder: "ex: dog park" },
      { name: "verb", label: "Verb (past tense)", placeholder: "ex: zoomed" },
      { name: "noun", label: "Noun", placeholder: "ex: tennis ball" },
    ],
    template: ({ adjective, animal, place, verb, noun }) =>
      `It was a ${adjective} morning when the ${animal} arrived at the ${place}. ` +
      `Everyone ${verb} as the ${animal} proudly carried a ${noun} like a champion.`,
  },
  {
    id: "coding",
    title: "Coding Adventure",
    fields: [
      { name: "name", label: "Name", placeholder: "ex: Meg" },
      { name: "language", label: "Programming Language", placeholder: "ex: JavaScript" },
      { name: "framework", label: "Framework/Library", placeholder: "ex: React" },
      { name: "emotion", label: "Emotion", placeholder: "ex: thrilled" },
      { name: "snack", label: "Favorite Snack", placeholder: "ex: pretzels" },
    ],
    template: ({ name, language, framework, emotion, snack }) =>
      `${name} opened the editor, took a deep breath, and coded in ${language} with ${framework}. ` +
      `Feeling ${emotion}, ${name} celebrated with ${snack} while the tests turned green.`,
  },
  {
    id: "barn",
    title: "At the Barn",
    fields: [
      { name: "adjective", label: "Adjective", placeholder: "ex: spirited" },
      { name: "horseName", label: "Horse Name", placeholder: "ex: Radar" },
      { name: "tool", label: "Tool", placeholder: "ex: pitchfork" },
      { name: "verbIng", label: "Verb (ending in -ing)", placeholder: "ex: cantering" },
    ],
    template: ({ adjective, horseName, tool, verbIng }) =>
      `The ${adjective} horse named ${horseName} snorted at the ${tool} and started ${verbIng}, ` +
      `kicking up dust like a tiny tornado.`,
  },
];

export default stories;
