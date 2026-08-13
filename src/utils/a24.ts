/** Flattens one level of nesting from an array of arrays. */
export function flatten<T>(items: readonly (readonly T[])[]): T[] {
  return items.flat() as T[];
}
