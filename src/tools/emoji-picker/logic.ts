import emojiKeywords from "emojilib";
import emojiUnicodeData from "unicode-emoji-json";
import Fuse from "fuse.js";

export interface EmojiInfo {
  emoji: string;
  name: string;
  title: string;
  slug: string;
  group: string;
  keywords: string[];
  codePoints: string;
  unicode: string;
}

function escapeUnicode(emoji: string): string {
  return emoji
    .split("")
    .map((unit) => `\\u${unit.charCodeAt(0).toString(16).padStart(4, "0")}`)
    .join("");
}

export const EMOJIS: EmojiInfo[] = Object.entries(
  emojiUnicodeData as Record<
    string,
    { name: string; slug: string; group: string }
  >
).map(([emoji, info]) => ({
  emoji,
  name: info.name,
  title: info.name
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" "),
  slug: info.slug,
  group: info.group,
  keywords: (emojiKeywords as Record<string, string[]>)[emoji] ?? [],
  codePoints: emoji.codePointAt(0) ? `0x${emoji.codePointAt(0)?.toString(16)}` : "",
  unicode: escapeUnicode(emoji)
}));

const fuse = new Fuse(EMOJIS, {
  keys: [
    { name: "name", weight: 3 },
    "title",
    "keywords",
    "group",
    "emoji",
    "unicode",
    "codePoints"
  ],
  threshold: 0.3,
  ignoreLocation: true
});

export function searchEmojis(query: string): EmojiInfo[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  return fuse.search(trimmed).map((result) => result.item);
}

export function groupEmojis(emojis: EmojiInfo[]): { group: string; emojis: EmojiInfo[] }[] {
  const groups = new Map<string, EmojiInfo[]>();
  for (const emoji of emojis) {
    const current = groups.get(emoji.group) ?? [];
    current.push(emoji);
    groups.set(emoji.group, current);
  }
  return Array.from(groups, ([group, items]) => ({ group, emojis: items }));
}
