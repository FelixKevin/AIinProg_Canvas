// The growing of the towers: a little too high, and then back.
// Written for the scoreboard, from a description. No code from other projects.

// progress goes from 0 (start) to 1 (end).
// Gives how far the movement is: 0 at the start, 1 at the end,
// and a little above 1 in between (at most about 1.13).
export function growCurve(progress) {
  const rest = 1 - progress;
  return 1 - rest * rest * (1 - 3 * progress);
}
