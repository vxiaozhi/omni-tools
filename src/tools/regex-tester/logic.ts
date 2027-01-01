import RandExp from "randexp";

export interface RegexCapture {
  name: string;
  value: string;
  start: number;
  end: number;
}

export interface RegexMatch {
  index: number;
  value: string;
  captures: RegexCapture[];
  groups: RegexCapture[];
}

export interface RegexOptions {
  global: boolean;
  ignoreCase: boolean;
  multiline: boolean;
  dotAll: boolean;
  unicode: boolean;
  unicodeSets: boolean;
}

export function buildRegexFlags(options: RegexOptions): string {
  let flags = "d";
  if (options.global) flags += "g";
  if (options.ignoreCase) flags += "i";
  if (options.multiline) flags += "m";
  if (options.dotAll) flags += "s";
  if (options.unicode) flags += "u";
  else if (options.unicodeSets) flags += "v";
  return flags;
}

export function validateRegex(pattern: string, options?: RegexOptions): string | null {
  try {
    new RegExp(pattern, options ? buildRegexFlags(options) : undefined);
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : "Invalid regular expression";
  }
}

export function matchRegex(pattern: string, text: string, flags: string): RegexMatch[] {
  const expression = new RegExp(pattern, flags);
  const results: RegexMatch[] = [];
  let match = expression.exec(text);
  let guard = 0;
  while (match && guard++ < 10000) {
    const indices = (
      match as RegExpExecArray & {
        indices?: Array<[number, number] | undefined> & {
          groups?: Record<string, [number, number] | undefined>;
        };
      }
    ).indices;
    const captures: RegexCapture[] = [];
    for (let index = 1; index < match.length; index++) {
      const range = indices?.[index];
      captures.push({
        name: String(index),
        value: match[index] ?? "",
        start: range?.[0] ?? -1,
        end: range?.[1] ?? -1
      });
    }
    const groups: RegexCapture[] = Object.entries(match.groups ?? {}).map(([name, value]) => {
      const range = indices?.groups?.[name];
      return {
        name,
        value: value ?? "",
        start: range?.[0] ?? -1,
        end: range?.[1] ?? -1
      };
    });
    results.push({ index: match.index, value: match[0], captures, groups });
    if (!expression.global) break;
    if (match[0] === "") {
      expression.lastIndex += flags.includes("u") || flags.includes("v") ? 2 : 1;
    }
    match = expression.exec(text);
  }
  return results;
}

export function generateRegexSample(pattern: string): string {
  try {
    return new RandExp(new RegExp(pattern.replace(/\(\?<[^>]*>/g, "(?:"))).gen();
  } catch {
    return "";
  }
}
