/** Returns the last item of an array, or undefined when empty. */
export function last<T>(items: readonly T[]): T | undefined {
  return items[items.length - 1];
}
