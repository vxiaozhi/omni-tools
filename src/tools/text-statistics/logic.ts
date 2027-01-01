export interface TextStatistics {
  characters: number;
  words: number;
  lines: number;
  bytes: number;
}

export function getStringSizeInBytes(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

export function getTextStatistics(text: string): TextStatistics {
  return {
    characters: text.length,
    words: text === "" ? 0 : text.split(/\s+/).length,
    lines: text === "" ? 0 : text.split(/\r\n|\r|\n/).length,
    bytes: getStringSizeInBytes(text)
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
