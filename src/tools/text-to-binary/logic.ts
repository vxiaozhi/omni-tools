export function textToBinary(text: string): string {
  return [...text].map((char) => char.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");
}

export function binaryToText(binary: string): string {
  const clean = binary.replace(/[^01]/g, "");
  if (clean.length % 8 !== 0) throw new Error("Binary must contain a multiple of 8 bits");
  let output = "";
  for (let index = 0; index < clean.length; index += 8) {
    output += String.fromCharCode(Number.parseInt(clean.slice(index, index + 8), 2));
  }
  return output;
}
