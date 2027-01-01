export function generateNumeronym(word: string): string {
  const length = word.length;
  if (length <= 3) return word;
  return `${word.charAt(0)}${length - 2}${word.charAt(length - 1)}`;
}
