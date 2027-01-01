export const NATO_ALPHABET = [
  "Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot", "Golf", "Hotel", "India", "Juliet",
  "Kilo", "Lima", "Mike", "November", "Oscar", "Papa", "Quebec", "Romeo", "Sierra", "Tango",
  "Uniform", "Victor", "Whiskey", "X-ray", "Yankee", "Zulu"
];

export function textToNato(text: string): string {
  return [...text]
    .map((char) => {
      const index = char.toLowerCase().charCodeAt(0) - 97;
      return index >= 0 && index < NATO_ALPHABET.length ? NATO_ALPHABET[index] : char;
    })
    .join(" ");
}
