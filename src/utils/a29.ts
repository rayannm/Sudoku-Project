/** Reports whether a string is empty or only whitespace. */
export function isBlank(text: string): boolean {
  return text.trim().length === 0;
}
