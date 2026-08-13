/** Reports whether text reads the same backwards, ignoring case. */
export function isPalindrome(text: string): boolean {
  const lower = text.toLowerCase();
  return lower === [...lower].reverse().join('');
}
