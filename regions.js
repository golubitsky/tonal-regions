export const regions = {
  "c-major": {
    tonic: "C",
    mode: "major",
  },
  "a-minor": {
    tonic: "A",
    mode: "minor",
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
