/** Returns the arithmetic mean, or NaN for an empty array. */
export function mean(numbers: readonly number[]): number {
  return numbers.reduce((total, n) => total + n, 0) / numbers.length;
}
