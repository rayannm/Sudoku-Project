/** Pairs items from two arrays, stopping at the shorter one. */
export function zip<A, B>(as: readonly A[], bs: readonly B[]): [A, B][] {
  return as.slice(0, bs.length).map((a, i) => [a, bs[i]] as [A, B]);
}
