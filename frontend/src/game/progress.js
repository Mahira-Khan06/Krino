export function grade(f, c) {
  return [
    f.answers[0] === c.key[0],
    f.answers[1] === c.key[1],
    !f.miss && f.rebutted,
    f.answers[2] === c.key[2],
  ];
}
export const score = (f, c) => grade(f, c).filter(Boolean).length * 25;
export function status(f, c) {
  if (!f) return "Start";
  if (f.answers.length === 3)
    return (
      (score(f, c) >= 75 ? "✓ CASE CLEARED" : "REVISION NEEDED") +
      " · " +
      score(f, c) +
      "%"
    );
  if (f.rebutted) return "4/4 Closing argument";
  if (f.matched) return "3/4 Hearing";
  return f.found.length ? "2/4 Second room" : "1/4 Investigation";
}
