/** Returns the items in order with duplicates removed, compared by `keyFn` if given. */
export function unique<T>(
  items: readonly T[],
  keyFn: (item: T) => unknown = (item) => item,
): T[] {
  const seen = new Set<unknown>();
  const out: T[] = [];
  for (const item of items) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}
