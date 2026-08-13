/** Removes falsy values from an array. */
export function compact<T>(items: readonly T[]): NonNullable<T>[] {
  return items.filter(Boolean) as NonNullable<T>[];
}
