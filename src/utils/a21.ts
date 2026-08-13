/** Returns the first item of an array, or undefined when empty. */
export function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
