export const regions = {
  "c-major": {
    tonic: "C",
    mode: "major",
    triads: [], // TODO: 7 triads per Reilly
    seventhChords: ["Cmaj7", "Dm7", "Em7", "Fmaj7", "G7", "Am7", "Bø7"],
  },

  "a-minor": {
    tonic: "A",
    mode: "minor",
    triads: [], // TODO: 14 triads per Reilly
    seventhChords: [
      "Am(maj7)",
      "Am7",
      "Bø7",
      "Bm7",
      "Cmaj7(♯5)",
      "Cmaj7",
      "D7",
      "Dm7",
      "E7",
      "Em7",
      "Fmaj7",
      "Fø7",
      "G7",
      "Gmaj7",
      "G♯o7",
      "G♯ø7",
    ],
  },
};

export const edges = [
  // C major
  { from: "c-major", to: "a-minor", type: "relative-minor" },
  { from: "c-major", to: "g-major", type: "dominant" },
  { from: "c-major", to: "e-minor", type: "dominant-relative-minor" },
  { from: "c-major", to: "f-major", type: "subdominant" },
  { from: "c-major", to: "d-minor", type: "subdominant-relative-minor" },

  // A minor -- provisional relationships to verify
  { from: "a-minor", to: "c-major", type: "relative-major" },
  { from: "a-minor", to: "e-minor", type: "dominant" },
  { from: "a-minor", to: "g-major", type: "dominant-relative-major" },
  { from: "a-minor", to: "d-minor", type: "subdominant" },
  { from: "a-minor", to: "f-major", type: "subdominant-relative-major" },
];

export function outgoingEdges(regionId) {
  return edges.filter((edge) => edge.from === regionId);
}
