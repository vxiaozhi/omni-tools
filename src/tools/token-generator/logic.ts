export interface TokenOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

const ALPHABET = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: ".,;:!?./-\"'#{([-|\\@)]=}*+"
};

function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max <= 0) throw new RangeError("Invalid random bound");
  if (max === 1) return 0;
  const limit = 256 - (256 % max);
  const byte = new Uint8Array(1);
  do {
    crypto.getRandomValues(byte);
  } while (byte[0] >= limit);
  return byte[0] % max;
}

export function generateToken(
  options: TokenOptions,
  randomInt: (max: number) => number = secureRandomInt
): string {
  if (!Number.isInteger(options.length) || options.length < 1 || options.length > 512) {
    throw new RangeError("Token length must be between 1 and 512");
  }
  const alphabet = [
    options.uppercase ? ALPHABET.uppercase : "",
    options.lowercase ? ALPHABET.lowercase : "",
    options.numbers ? ALPHABET.numbers : "",
    options.symbols ? ALPHABET.symbols : ""
  ].join("");
  if (!alphabet) return "";
  let token = "";
  for (let index = 0; index < options.length; index++) {
    token += alphabet[randomInt(alphabet.length)];
  }
  return token;
}
