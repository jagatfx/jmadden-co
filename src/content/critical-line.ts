/**
 * Critical Line: a song composed from the zeros of the Riemann zeta function.
 * Both videos live on Cloudflare Stream (same account as Last Signal's
 * footage), not in the repo; these are their Stream video ids.
 */
export const CRITICAL_LINE_VIDEOS = {
  /** The track playing in a Winamp-style player with a MilkDrop visualiser. 2:48. */
  winamp: "05c1242d684962c02fc33ba5ce9663c5",
  /** "Behind the music": the score, star, Tonnetz and prime ticks, annotated. 2:57. */
  explainer: "a87bacb47779ccd2a693dd2fb3f317d3",
} as const;

export const CRITICAL_LINE = {
  title: "Critical Line",
  hook: "A song composed from the zeros of the Riemann zeta function. Every note, chord and tick is computed from them; nothing is played by hand.",
  tools: ["Python", "mpmath"],
  how: [
    "The first 200 non-trivial zeros of ζ(s), computed with mpmath. Each zero is one note of the melody.",
    "The gap to the next zero sets how long each note lasts. The sign of cos(γ·ln 2) leans the melody up or down, and on every dotted-quarter beat it snaps to a tone of the chord.",
    "Even the tempo comes from the first zero: 4 × γ₁ = 4 × 14.13 ≈ 56.5 beats per minute.",
    "Pitches live on a hexagonal star, a clock of notes. In the B section it grows by fifths. Rings 2 and 3 sound together, 24 cells against 36: a 2-against-3 polyrhythm.",
    "Chords walk the Tonnetz. The digits after each zero's decimal point pick the move: P, L, R or a fifth.",
    "Soft ticks count 2, 3, 4 … 49, each as loud as the zeros say that number is prime. Add zeros and the prime staircase sharpens until the ticks land on the primes.",
  ],
  form: [
    { name: "Intro", what: "the zeros resolve" },
    { name: "A", what: "C major, melody from the zeros" },
    { name: "B", what: "G major, the star grows by fifths" },
    { name: "Mirror", what: "s ↔ 1 − s, every zero has a twin" },
    { name: "Development", what: "the motif climbs C → G → D → A" },
    { name: "A′", what: "home via the Bartók axis" },
    { name: "Outro", what: "the zeros dissolve" },
  ],
};
