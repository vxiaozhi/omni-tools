import { asBoolean, asNumber, asText, fail, ok } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type GeneratorOperation =
  | "password"
  | "passphrase"
  | "pin"
  | "token"
  | "random-string"
  | "nanoid"
  | "cuid"
  | "objectid"
  | "snowflake"
  | "uuid-v7"
  | "random-integer"
  | "random-decimal"
  | "random-hex"
  | "random-bytes"
  | "dice"
  | "coin"
  | "lottery"
  | "shuffle"
  | "random-choice"
  | "random-date"
  | "random-ip"
  | "fake-name"
  | "fake-email"
  | "fake-phone"
  | "fake-address"
  | "fake-company"
  | "fake-job"
  | "fake-username";

const WORDS = `amber anchor apple arrow atlas autumn bamboo beacon berry blossom breeze bridge butter cactus canopy cedar cherry cipher citrus clover cobalt comet coral cotton crane crystal dawn delta desert ember emerald falcon fern field flame forest frost galaxy garden garnet glacier harbor hazel honey horizon island ivory jade jasmine jungle kernel lantern lemon lily lunar maple marlin meadow meteor mint mirror monsoon moss nectar nightingale north nova ocean olive onyx orbit orchid pebble pepper pine planet plum prairie prism quartz quiet rain raven reef ripple river saffron sage silver sky spark spruce star stone storm summit sunset swift timber topaz trail tulip valley velvet violet wave willow wind winter wolf`.split(/\s+/);
const FIRST = ["Alex", "Avery", "Blake", "Cameron", "Casey", "Drew", "Emery", "Finley", "Harper", "Jordan", "Kai", "Logan", "Morgan", "Noah", "Quinn", "Riley", "Sage", "Taylor", "Wren", "Zoe"];
const LAST = ["Adams", "Baker", "Chen", "Davis", "Evans", "Foster", "Garcia", "Harris", "Ito", "Jones", "Kim", "Lopez", "Miller", "Nguyen", "Park", "Patel", "Quinn", "Rivera", "Smith", "Wang"];
const ZH_FIRST = ["子涵", "浩然", "雨桐", "思远", "梓萱", "嘉宁", "明轩", "欣怡", "宇航", "诗涵", "一诺", "若溪"];
const ZH_LAST = ["王", "李", "张", "刘", "陈", "杨", "黄", "周", "吴", "徐", "孙", "胡"];
const COMPANIES = ["Atlas Labs", "Beacon Works", "Cedar Systems", "Delta Studio", "Evergreen Digital", "Harbor Cloud", "Juniper Tech", "Northstar Group", "Orbit Supply", "Summit Partners"];
const JOBS = ["Product Designer", "Software Engineer", "Data Analyst", "Project Manager", "Technical Writer", "Marketing Specialist", "Operations Coordinator", "Research Scientist", "Customer Success Manager", "Quality Engineer"];
const STREETS = ["Maple Street", "Oak Avenue", "Cedar Lane", "Harbor Road", "Park Boulevard", "Lake Drive", "Hillcrest Way", "Sunset Terrace"];
const CITIES = ["Amsterdam", "Austin", "Berlin", "Brisbane", "Dublin", "Lisbon", "Melbourne", "Montreal", "Osaka", "Portland", "Seoul", "Toronto"];

function randomUint32(): number {
  if (globalThis.crypto?.getRandomValues) {
    return globalThis.crypto.getRandomValues(new Uint32Array(1))[0];
  }
  return Math.floor(Math.random() * 0x1_0000_0000);
}

function randomInt(min: number, max: number): number {
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  return low + (randomUint32() % (high - low + 1));
}

function randomBytes(length: number): Uint8Array {
  const size = Math.max(1, Math.min(4096, Math.floor(length)));
  const result = new Uint8Array(size);
  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(result);
  } else {
    for (let index = 0; index < size; index++) result[index] = randomInt(0, 255);
  }
  return result;
}

function choice<T>(items: readonly T[]): T {
  if (!items.length) throw new Error("No choices are available");
  return items[randomInt(0, items.length - 1)];
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = randomInt(0, index);
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

function bytesToHex(value: Uint8Array): string {
  return [...value].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function bytesToBase64(value: Uint8Array): string {
  let binary = "";
  for (const byte of value) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function randomString(length: number, alphabet: string): string {
  let output = "";
  for (let index = 0; index < length; index++) output += alphabet[randomInt(0, alphabet.length - 1)];
  return output;
}

function generatePassword(length: number, options: Record<string, FieldValue>): string {
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const numbers = "23456789";
  const symbols = "!@#$%^&*()-_=+[]{}";
  const groups = [
    ...(asBoolean(options.lower ?? true) ? [lower] : []),
    ...(asBoolean(options.upper ?? true) ? [upper] : []),
    ...(asBoolean(options.numbers ?? true) ? [numbers] : []),
    ...(asBoolean(options.symbols ?? true) ? [symbols] : [])
  ];
  if (!groups.length) throw new Error("Select at least one character group");
  const alphabet = groups.join("");
  const chars = groups.map((group) => choice([...group]));
  while (chars.length < length) chars.push(choice([...alphabet]));
  return shuffle(chars).slice(0, length).join("");
}

export function createGeneratorRunner(operation: GeneratorOperation) {
  return (
    values: Record<string, FieldValue>,
    locale: Locale = "en"
  ): ToolResult => {
    try {
      let text = "";
      if (operation === "password") {
        const length = Math.max(4, Math.min(256, Math.floor(asNumber(values.length) || 20)));
        text = generatePassword(length, values);
      } else if (operation === "passphrase") {
        const count = Math.max(3, Math.min(16, Math.floor(asNumber(values.count) || 5)));
        const separator = asText(values.separator) || "-";
        const words = Array.from({ length: count }, () => choice(WORDS));
        if (asBoolean(values.capitalize)) words[0] = `${words[0][0].toUpperCase()}${words[0].slice(1)}`;
        if (asBoolean(values.number)) words.push(String(randomInt(0, 99)));
        text = words.join(separator);
      } else if (operation === "pin") {
        const length = Math.max(4, Math.min(24, Math.floor(asNumber(values.length) || 6)));
        text = randomString(length, "0123456789");
      } else if (operation === "token") {
        const length = Math.max(8, Math.min(256, Math.floor(asNumber(values.length) || 32)));
        text = bytesToHex(randomBytes(Math.ceil(length / 2))).slice(0, length);
      } else if (operation === "random-string") {
        const length = Math.max(1, Math.min(512, Math.floor(asNumber(values.length) || 24)));
        const alphabet = asText(values.alphabet) || "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
        text = randomString(length, alphabet);
      } else if (operation === "nanoid") {
        const length = Math.max(8, Math.min(64, Math.floor(asNumber(values.length) || 21)));
        text = randomString(length, "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW");
      } else if (operation === "cuid") {
        text = `c${Date.now().toString(36)}${randomString(12, "0123456789abcdefghijklmnopqrstuvwxyz")}`;
      } else if (operation === "objectid") {
        const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, "0");
        text = timestamp + bytesToHex(randomBytes(8)).slice(0, 16);
      } else if (operation === "snowflake") {
        const epoch = 1_704_067_200_000n;
        const timestamp = BigInt(Date.now()) - epoch;
        const worker = BigInt(randomInt(0, 31));
        const process = BigInt(randomInt(0, 31));
        const sequence = BigInt(randomInt(0, 4095));
        text = ((timestamp << 22n) | (worker << 17n) | (process << 12n) | sequence).toString();
      } else if (operation === "uuid-v7") {
        const time = Date.now().toString(16).padStart(12, "0");
        const random = bytesToHex(randomBytes(10));
        text = `${time.slice(0, 8)}-${time.slice(8, 12)}-7${random.slice(0, 3)}-${((Number.parseInt(random.slice(3, 5), 16) & 0x3f) | 0x80).toString(16)}${random.slice(5, 7)}-${random.slice(7, 19)}`;
      } else if (operation === "random-integer") {
        const min = asNumber(values.min), max = asNumber(values.max);
        if (!Number.isFinite(min) || !Number.isFinite(max) || max > 1e12 || min < -1e12) throw new Error("Enter valid integer limits");
        text = String(randomInt(min, max));
      } else if (operation === "random-decimal") {
        const min = asNumber(values.min), max = asNumber(values.max), digits = Math.max(0, Math.min(12, Math.floor(asNumber(values.digits) || 4)));
        if (!Number.isFinite(min) || !Number.isFinite(max)) throw new Error("Enter valid decimal limits");
        text = (Math.min(min, max) + (randomUint32() / 0xffff_ffff) * Math.abs(max - min)).toFixed(digits);
      } else if (operation === "random-hex") {
        const length = Math.max(2, Math.min(2048, Math.floor(asNumber(values.length) || 32)));
        text = bytesToHex(randomBytes(Math.ceil(length / 2))).slice(0, length);
      } else if (operation === "random-bytes") {
        const length = Math.max(1, Math.min(1024, Math.floor(asNumber(values.length) || 16)));
        const data = randomBytes(length);
        text = asText(values.mode) === "hex" ? bytesToHex(data) : bytesToBase64(data);
      } else if (operation === "dice") {
        const count = Math.max(1, Math.min(20, Math.floor(asNumber(values.count) || 2)));
        const sides = Math.max(2, Math.min(1000, Math.floor(asNumber(values.sides) || 6)));
        const rolls = Array.from({ length: count }, () => randomInt(1, sides));
        return ok([
          { label: { en: "Rolls", zh: "点数" }, value: rolls.join(", "), mono: true },
          { label: { en: "Total", zh: "总和" }, value: String(rolls.reduce((sum, value) => sum + value, 0)), mono: true }
        ], { text: rolls.join(", ") });
      } else if (operation === "coin") {
        text = randomInt(0, 1) ? (locale === "zh" ? "正面" : "Heads") : (locale === "zh" ? "反面" : "Tails");
      } else if (operation === "lottery") {
        const min = Math.floor(asNumber(values.min) || 1);
        const max = Math.floor(asNumber(values.max) || 49);
        const count = Math.max(1, Math.min(Math.max(1, max - min + 1), Math.floor(asNumber(values.count) || 6)));
        if (max - min + 1 > 100000) throw new Error("Range is too large");
        const pool = Array.from({ length: max - min + 1 }, (_, index) => min + index);
        text = shuffle(pool).slice(0, count).sort((a, b) => a - b).join(", ");
      } else if (operation === "shuffle") {
        const separator = asText(values.separator) || "\n";
        text = shuffle(asText(values.input).split(separator)).join(separator);
      } else if (operation === "random-choice") {
        const items = asText(values.input).split(/\r?\n/).filter((item) => item.trim());
        if (!items.length) throw new Error("Enter at least one choice");
        text = choice(items);
      } else if (operation === "random-date") {
        const start = new Date(asText(values.start) || "2000-01-01T00:00:00Z").getTime();
        const end = new Date(asText(values.end) || "2030-12-31T00:00:00Z").getTime();
        if (!Number.isFinite(start) || !Number.isFinite(end)) throw new Error("Enter valid start and end dates");
        text = new Date(start + (randomUint32() / 0xffff_ffff) * (end - start)).toISOString().slice(0, 10);
      } else if (operation === "random-ip") {
        const bytes = randomBytes(4);
        text = [...bytes].map((byte) => byte.toString()).join(".");
      } else {
        const zh = locale === "zh";
        const first = zh ? choice(ZH_FIRST) : choice(FIRST);
        const last = zh ? choice(ZH_LAST) : choice(LAST);
        const fullName = zh ? `${last}${first}` : `${first} ${last}`;
        if (operation === "fake-name") text = fullName;
        else if (operation === "fake-email") text = `${first.toLocaleLowerCase()}.${last.toLocaleLowerCase()}${randomInt(1, 999)}@example.com`;
        else if (operation === "fake-phone") text = zh ? `1${randomInt(3, 9)}${String(randomInt(0, 999_999_999)).padStart(9, "0")}` : `+1 ${randomInt(200, 999)} ${randomInt(200, 999)} ${String(randomInt(0, 9999)).padStart(4, "0")}`;
        else if (operation === "fake-address") text = `${randomInt(1, 9999)} ${choice(STREETS)}, ${choice(CITIES)} ${randomInt(10000, 99999)}`;
        else if (operation === "fake-company") text = `${choice(COMPANIES)}${asBoolean(values.suffix) ? ", Inc." : ""}`;
        else if (operation === "fake-job") text = choice(JOBS);
        else if (operation === "fake-username") text = `${first.toLocaleLowerCase()}_${last.toLocaleLowerCase()}${randomInt(1, 999)}`;
      }
      return ok(
        [
          {
            label: {
              en: operation.includes("fake") ? "Generated data" : "Generated value",
              zh: operation.includes("fake") ? "生成数据" : "生成结果"
            },
            value: text,
            mono: true
          }
        ],
        { text }
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to generate a value", message ? `生成失败：${message}` : "无法生成数据");
    }
  };
}
