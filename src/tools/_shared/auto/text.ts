import {
  asBoolean,
  asText,
  describeRows,
  fail,
  formatNumber,
  lineItems,
  ok,
  requireText
} from "./helpers";
import type { FieldValue, Locale, ResultRow, ResultTable, ToolResult } from "./types";

export type TextOperation =
  | "case"
  | "sort-lines"
  | "dedupe-lines"
  | "reverse-lines"
  | "reverse-text"
  | "trim-lines"
  | "remove-empty-lines"
  | "normalize-spaces"
  | "number-lines"
  | "wrap-lines"
  | "join-lines"
  | "split-lines"
  | "filter-lines"
  | "replace"
  | "extract"
  | "stats"
  | "word-frequency"
  | "char-frequency"
  | "template"
  | "indent"
  | "unindent"
  | "strip-html"
  | "shuffle-lines"
  | "count-occurrences"
  | "line-length-filter"
  | "mask-text";

export interface TextConfig {
  operation: string;
  mode?: string;
  extractType?: string;
  caseSensitive?: boolean;
  useRegex?: boolean;
}

function words(input: string): string[] {
  return input.trim() ? input.trim().split(/\s+/u) : [];
}

function titleCase(input: string): string {
  return input.toLocaleLowerCase().replace(/(^|[\s\-_/])(\p{L})/gu, (_, prefix: string, char: string) => `${prefix}${char.toLocaleUpperCase()}`);
}

function sentenceCase(input: string): string {
  const lower = input.toLocaleLowerCase();
  return lower.replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (value) => value.toLocaleUpperCase());
}

function splitWords(input: string): string[] {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function convertCase(input: string, mode: string): string {
  const parts = splitWords(input);
  switch (mode) {
    case "lower":
      return input.toLocaleLowerCase();
    case "upper":
      return input.toLocaleUpperCase();
    case "title":
      return titleCase(input);
    case "sentence":
      return sentenceCase(input);
    case "camel":
      return parts
        .map((part, index) =>
          index === 0
            ? part.toLocaleLowerCase()
            : `${part.charAt(0).toLocaleUpperCase()}${part.slice(1).toLocaleLowerCase()}`
        )
        .join("");
    case "pascal":
      return parts
        .map(
          (part) =>
            `${part.charAt(0).toLocaleUpperCase()}${part.slice(1).toLocaleLowerCase()}`
        )
        .join("");
    case "snake":
      return parts.map((part) => part.toLocaleLowerCase()).join("_");
    case "kebab":
      return parts.map((part) => part.toLocaleLowerCase()).join("-");
    case "constant":
      return parts.map((part) => part.toLocaleUpperCase()).join("_");
    case "dot":
      return parts.map((part) => part.toLocaleLowerCase()).join(".");
    case "train":
      return splitWords(titleCase(input))
        .map((part) => part.toLocaleUpperCase())
        .join("-");
    default:
      return input;
  }
}

function extractMatches(input: string, type: string): string[] {
  const patterns: Record<string, RegExp> = {
    email: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
    url: /https?:\/\/[^\s<>"']+/gi,
    number: /[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,
    ipv4: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
    ipv6: /\b(?:[A-F0-9]{1,4}:){2,7}[A-F0-9]{0,4}\b/gi,
    date: /\b(?:\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4})\b/g,
    uuid: /\b[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/gi,
    hashtag: /(?:^|\s)(#[\p{L}\p{N}_]+)/gu,
    mention: /(?:^|\s)(@[\p{L}\p{N}_]+)/gu,
    color: /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b/gi,
    slug: /\b[a-z0-9]+(?:-[a-z0-9]+)+\b/gi,
    domain: /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}\b/gi
  };
  const pattern = patterns[type] ?? patterns.number;
  const matches = [...input.matchAll(pattern)].map((match) => match[1] ?? match[0]);
  return type === "hashtag" || type === "mention"
    ? matches.map((match) => match.trim())
    : matches;
}

function statistics(input: string, locale: Locale): ToolResult {
  const lines = lineItems(input);
  const wordList = words(input);
  const sentenceCount = (input.match(/[.!?。！？]+/g) ?? []).length || (input.trim() ? 1 : 0);
  const paragraphCount = input.trim()
    ? input.split(/\n\s*\n/).filter((paragraph) => paragraph.trim()).length
    : 0;
  const rows: ResultRow[] = [
    { label: { en: "Characters", zh: "字符数" }, value: formatNumber([...input].length, locale, 0), mono: true },
    {
      label: { en: "Characters without spaces", zh: "不含空白字符" },
      value: formatNumber([...input.replace(/\s/gu, "")].length, locale, 0),
      mono: true
    },
    { label: { en: "Words", zh: "词数" }, value: formatNumber(wordList.length, locale, 0), mono: true },
    { label: { en: "Lines", zh: "行数" }, value: formatNumber(lines.length, locale, 0), mono: true },
    { label: { en: "Sentences", zh: "句子数" }, value: formatNumber(sentenceCount, locale, 0), mono: true },
    { label: { en: "Paragraphs", zh: "段落数" }, value: formatNumber(paragraphCount, locale, 0), mono: true },
    { label: { en: "UTF-8 bytes", zh: "UTF-8 字节" }, value: formatNumber(new TextEncoder().encode(input).length, locale, 0), mono: true },
    { label: { en: "Unique words", zh: "不重复词数" }, value: formatNumber(new Set(wordList.map((word) => word.toLocaleLowerCase())).size, locale, 0), mono: true }
  ];
  return ok(rows, { text: describeRows(rows, locale) });
}

function frequency(input: string, byWord: boolean, locale: Locale): ToolResult {
  const items = byWord
    ? words(input).map((word) => word.toLocaleLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "")).filter(Boolean)
    : [...input.replace(/\s/gu, "")].map((char) => char.toLocaleLowerCase());
  const counts = new Map<string, number>();
  for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
  const rows = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 100)
    .map(([term, count]) => [term, String(count)]);
  if (!rows.length) return { ok: true, text: "" };
  const table: ResultTable = {
    headers: [
      { en: byWord ? "Word" : "Character", zh: byWord ? "词" : "字符" },
      { en: "Count", zh: "次数" }
    ],
    rows
  };
  return ok(
    [{ label: { en: "Unique items", zh: "不重复项目" }, value: formatNumber(counts.size, locale, 0), mono: true }],
    { table, text: rows.map((row) => `${row[0]}\t${row[1]}`).join("\n") }
  );
}

function wrapLines(input: string, width: number): string {
  if (!Number.isFinite(width) || width < 1) throw new Error("Width must be at least 1|宽度至少为 1");
  return lineItems(input)
    .map((line) => {
      if (!line) return "";
      const chunks: string[] = [];
      let remaining = line;
      while ([...remaining].length > width) {
        const chars = [...remaining];
        chunks.push(chars.slice(0, width).join(""));
        remaining = chars.slice(width).join("");
      }
      chunks.push(remaining);
      return chunks.join("\n");
    })
    .join("\n");
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

export function createTextRunner(config: TextConfig) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    try {
      const input = asText(values.input);
      if (config.operation === "template") {
        const output = input.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (_, key: string) => {
          const value = values[key];
          return value === undefined ? "" : String(value);
        });
        return { ok: true, text: output };
      }
      if (config.operation === "stats") return statistics(input, locale);
      if (config.operation === "word-frequency") return frequency(input, true, locale);
      if (config.operation === "char-frequency") return frequency(input, false, locale);
      if (config.operation === "sort-lines") {
        const mode = asText(values.mode) || "az";
        const unique = asBoolean(values.unique);
        const caseSensitive = Boolean(config.caseSensitive || asBoolean(values.caseSensitive));
        let lines = lineItems(input);
        if (unique) {
          const seen = new Set<string>();
          lines = lines.filter((line) => {
            const key = caseSensitive ? line : line.toLocaleLowerCase();
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          });
        }
        const collator = new Intl.Collator(locale === "zh" ? "zh-CN" : "en", {
          numeric: mode.includes("numeric"),
          sensitivity: caseSensitive ? "variant" : "base"
        });
        lines.sort((a, b) => {
          if (mode.startsWith("length")) return a.length - b.length || collator.compare(a, b);
          return collator.compare(a, b);
        });
        if (mode.endsWith("desc")) lines.reverse();
        return { ok: true, text: lines.join("\n") };
      }
      if (config.operation === "dedupe-lines") {
        const caseSensitive = asBoolean(values.caseSensitive);
        const seen = new Set<string>();
        const lines = lineItems(input).filter((line) => {
          const key = caseSensitive ? line : line.toLocaleLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        return { ok: true, text: lines.join("\n") };
      }
      if (config.operation === "reverse-lines") {
        return { ok: true, text: lineItems(input).reverse().join("\n") };
      }
      if (config.operation === "reverse-text") {
        return { ok: true, text: [...input].reverse().join("") };
      }
      if (config.operation === "trim-lines") {
        return { ok: true, text: lineItems(input).map((line) => line.trim()).join("\n") };
      }
      if (config.operation === "remove-empty-lines") {
        return { ok: true, text: lineItems(input).filter((line) => line.trim()).join("\n") };
      }
      if (config.operation === "normalize-spaces") {
        return {
          ok: true,
          text: input
            .replace(/\r\n?/g, "\n")
            .replace(/[ \t]+/g, " ")
            .replace(/ *\n */g, "\n")
            .replace(/\n{3,}/g, "\n\n")
            .trim()
        };
      }
      if (config.operation === "case") {
        return { ok: true, text: convertCase(input, asText(values.mode) || config.mode || "lower") };
      }
      if (config.operation === "number-lines") {
        const start = Number(values.start ?? 1);
        if (!Number.isFinite(start)) throw new Error("Starting number must be valid|起始编号必须有效");
        const separator = asText(values.separator) || ". ";
        const pad = Math.max(0, Number(values.padding ?? 0) || 0);
        return {
          ok: true,
          text: lineItems(input)
            .map((line, index) => `${String(start + index).padStart(pad, "0")}${separator}${line}`)
            .join("\n")
        };
      }
      if (config.operation === "wrap-lines") {
        return { ok: true, text: wrapLines(input, Number(values.width ?? 80)) };
      }
      if (config.operation === "join-lines") {
        return { ok: true, text: lineItems(input).join(asText(values.delimiter)) };
      }
      if (config.operation === "split-lines") {
        return { ok: true, text: input.split(asText(values.delimiter) || ",").join("\n") };
      }
      if (config.operation === "filter-lines") {
        const term = asText(values.term);
        const invert = asBoolean(values.invert);
        const caseSensitive = asBoolean(values.caseSensitive);
        const needle = caseSensitive ? term : term.toLocaleLowerCase();
        const pattern = asText(values.mode) === "regex" ? new RegExp(term, caseSensitive ? "u" : "iu") : null;
        const lines = lineItems(input).filter((line) => {
          const haystack = caseSensitive ? line : line.toLocaleLowerCase();
          const matched = pattern ? pattern.test(line) : haystack.includes(needle);
          return invert ? !matched : matched;
        });
        return { ok: true, text: lines.join("\n") };
      }
      if (config.operation === "replace") {
        const find = asText(values.find);
        if (!find) throw new Error("Search text is required|请输入要查找的文本");
        const replacement = asText(values.replacement);
        const useRegex = config.useRegex || asBoolean(values.useRegex);
        const output = useRegex
          ? input.replace(new RegExp(find, asText(values.flags) || "g"), replacement)
          : input.replaceAll(find, replacement);
        return { ok: true, text: output };
      }
      if (config.operation === "extract") {
        let matches = extractMatches(input, asText(values.type) || config.extractType || "number");
        if (asBoolean(values.unique)) matches = [...new Set(matches)];
        return { ok: true, text: matches.join(asText(values.separator) || "\n") };
      }
      if (config.operation === "indent") {
        const prefix = asText(values.prefix) || "  ";
        return { ok: true, text: lineItems(input).map((line) => `${prefix}${line}`).join("\n") };
      }
      if (config.operation === "unindent") {
        const count = Math.max(0, Number(values.count ?? 2));
        return {
          ok: true,
          text: lineItems(input)
            .map((line) => {
              let index = 0;
              let removed = 0;
              while (index < line.length && removed < count && (line[index] === " " || line[index] === "\t")) {
                const step = line[index] === "\t" ? 2 : 1;
                index += step;
                removed += step;
              }
              return line.slice(index);
            })
            .join("\n")
        };
      }
      if (config.operation === "strip-html") {
        return {
          ok: true,
          text: input
            .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
            .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
            .replace(/<[^>]+>/g, " ")
            .replace(/&nbsp;/gi, " ")
            .replace(/&amp;/gi, "&")
            .replace(/\s+/g, " ")
            .trim()
        };
      }
      if (config.operation === "shuffle-lines") {
        const lines = lineItems(input);
        return { ok: true, text: shuffle(lines).join("\n") };
      }
      if (config.operation === "count-occurrences") {
        const term = asText(values.term);
        if (!term) throw new Error("Search text is required|请输入要查找的文本");
        const source = asBoolean(values.caseSensitive) ? input : input.toLocaleLowerCase();
        const target = asBoolean(values.caseSensitive) ? term : term.toLocaleLowerCase();
        const count = config.useRegex || asBoolean(values.useRegex)
          ? [...input.matchAll(new RegExp(term, "gu"))].length
          : target
            ? source.split(target).length - 1
            : 0;
        return {
          ok: true,
          rows: [{ label: { en: "Occurrences", zh: "出现次数" }, value: String(count), mono: true }]
        };
      }
      if (config.operation === "line-length-filter") {
        const min = Number(values.min ?? 0);
        const max = Number(values.max ?? Number.MAX_SAFE_INTEGER);
        return {
          ok: true,
          text: lineItems(input)
            .filter((line) => line.length >= min && line.length <= max)
            .join("\n")
        };
      }
      if (config.operation === "mask-text") {
        requireText(input);
        const keepStart = Math.max(0, Number(values.keepStart ?? 2));
        const keepEnd = Math.max(0, Number(values.keepEnd ?? 2));
        const mask = asText(values.mask) || "•";
        return {
          ok: true,
          text: lineItems(input)
            .map((line) => {
              const chars = [...line];
              if (chars.length <= keepStart + keepEnd) return mask.repeat(chars.length);
              return `${chars.slice(0, keepStart).join("")}${mask.repeat(chars.length - keepStart - keepEnd)}${chars.slice(chars.length - keepEnd).join("")}`;
            })
            .join("\n")
        };
      }
      return fail("Unsupported text operation", "不支持的文本操作");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const [en, zh] = message.split("|");
      return fail(en || "Unable to process the text", zh || en || "无法处理文本");
    }
  };
}

export { convertCase };
