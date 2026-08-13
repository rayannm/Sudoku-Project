/** Returns a function that always produces `value`. */
export function constant<T>(value: T): () => T {
  return () => value;
}
