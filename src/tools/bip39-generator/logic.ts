import {
  chineseSimplifiedWordList,
  chineseTraditionalWordList,
  czechWordList,
  englishWordList,
  entropyToMnemonic,
  frenchWordList,
  generateEntropy,
  italianWordList,
  japaneseWordList,
  koreanWordList,
  mnemonicToEntropy,
  portugueseWordList,
  spanishWordList
} from "@it-tools/bip39";

export const WORD_LISTS = {
  English: englishWordList,
  "Chinese simplified": chineseSimplifiedWordList,
  "Chinese traditional": chineseTraditionalWordList,
  Czech: czechWordList,
  French: frenchWordList,
  Italian: italianWordList,
  Japanese: japaneseWordList,
  Korean: koreanWordList,
  Portuguese: portugueseWordList,
  Spanish: spanishWordList
} as const;

export type Bip39Language = keyof typeof WORD_LISTS;

export function entropyToMnemonicSafe(
  entropy: string,
  language: Bip39Language
): { ok: true; value: string } | { ok: false; error: string } {
  const value = entropy.trim();
  if (!/^[0-9a-fA-F]+$/.test(value) || value.length < 16 || value.length > 32 || value.length % 4 !== 0) {
    return { ok: false, error: "Entropy must be 16-32 hexadecimal characters in groups of 4" };
  }
  try {
    return { ok: true, value: entropyToMnemonic(value, WORD_LISTS[language]) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid entropy" };
  }
}

export function mnemonicToEntropySafe(
  mnemonic: string,
  language: Bip39Language
): { ok: true; value: string } | { ok: false; error: string } {
  try {
    return { ok: true, value: mnemonicToEntropy(mnemonic.trim(), WORD_LISTS[language]) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid mnemonic" };
  }
}

export function randomEntropyHex(): string {
  return generateEntropy();
}
