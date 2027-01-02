import { describe, expect, it } from "vitest";
import { createAudioSpec } from "./audio";
import { createCodecRunner } from "./codec";
import { createCssRunner } from "./css";
import { createDataRunner } from "./data";
import { createDateRunner } from "./date";
import { createFormulaRunner, evaluateFormula } from "./formula";
import { createGeneratorRunner } from "./generator";
import { createImageSpec } from "./image";
import { createNetworkRunner } from "./network";
import { createReferenceRunner } from "./reference";
import { createSecurityRunner } from "./security";
import { createTextRunner } from "./text";
import { createUnitRunner } from "./unit";
import type { ToolResult } from "./types";

function resultText(result: ToolResult) {
  return result.ok ? result.text ?? result.rows?.[0]?.value ?? "" : "";
}

describe("shared declarative engines", () => {
  it("evaluates arithmetic, comparisons, functions, and conditional formulas", () => {
    expect(evaluateFormula("2 + 3 * 4^2", {})).toBe(50);
    expect(evaluateFormula("if(rate == 0, principal / months, 99)", { rate: 0, principal: 1200, months: 12 })).toBe(100);
    expect(evaluateFormula("sqrt(3^2 + 4^2)", {})).toBe(5);
    expect(evaluateFormula("gcd(48, 18) + lcm(6, 8)", {})).toBe(30);

    const run = createFormulaRunner({
      outputs: [{ label: { en: "Payment", zh: "付款" }, expression: "principal / months", digits: 2 }]
    });
    expect(resultText(run({ principal: 1200, months: 12 }))).toBe("100");
    expect(run({ principal: "", months: 12 }).ok).toBe(false);
  });

  it("converts units through explicit base factors", () => {
    const run = createUnitRunner({
      units: [
        { id: "kg", label: { en: "Kilogram", zh: "千克" }, factor: 1, symbol: "kg" },
        { id: "lb", label: { en: "Pound", zh: "磅" }, factor: 0.45359237, symbol: "lb" }
      ]
    });
    const result = run({ value: 1, from: "kg", to: "lb" });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.text).toBe("2.20462262 lb");
  });

  it("handles text transformations, extraction, and regex counting", () => {
    const caseRun = createTextRunner({ operation: "case" });
    const pascal = caseRun({ input: "hello local tools", mode: "pascal" });
    expect(pascal.ok).toBe(true);
    expect(resultText(pascal)).toBe("HelloLocalTools");

    const extractRun = createTextRunner({ operation: "extract" });
    const extracted = extractRun({ input: "a@example.com b@example.com", type: "email", unique: true });
    expect(extracted.ok && extracted.text).toBe("a@example.com\nb@example.com");

    const countRun = createTextRunner({ operation: "count-occurrences" });
    const counted = countRun({ input: "id=10 id=20 id=30", term: "id=\\d+", useRegex: true });
    expect(counted.ok && counted.rows?.[0]?.value).toBe("3");
  });

  it("round-trips binary codecs and preserves Unicode", () => {
    const encode32 = createCodecRunner("base32-encode");
    const decode32 = createCodecRunner("base32-decode");
    const encoded = encode32({ input: "OmniTools 本地" });
    expect(encoded.ok).toBe(true);
    if (encoded.ok) expect(resultText(decode32({ input: resultText(encoded) }))).toBe("OmniTools 本地");

    expect(resultText(createCodecRunner("base58-encode")({ input: "OmniTools" }))).toBe("21e2kkJ9Bxw9L");
    expect(resultText(createCodecRunner("base58-decode")({ input: "21e2kkJ9Bxw9L" }))).toBe("OmniTools");
  });

  it("parses structured data, CSV, and nested paths", () => {
    const csv = createDataRunner("csv-json")({ input: "name,score\nAlex,92\nSam,88" });
    expect(csv.ok && JSON.parse(resultText(csv))).toEqual([{ name: "Alex", score: "92" }, { name: "Sam", score: "88" }]);

    const unflatten = createDataRunner("json-unflatten")({ input: '{"user.name":"Alex","user.roles[0]":"admin"}' });
    expect(unflatten.ok && JSON.parse(resultText(unflatten))).toEqual({ user: { name: "Alex", roles: ["admin"] } });

    const query = createDataRunner("json-query")({
      input: '{"users":[{"name":"Alex"},{"name":"Sam"}]}',
      path: "users[1].name"
    });
    expect(query.ok && query.text).toBe("Sam");

    const sql = createDataRunner("json-sql-table")({ input: '{"id":1,"name":"alpha"}' });
    expect(sql.ok && resultText(sql).match(/\bid\b/g)?.length).toBe(1);
  });

  it("calculates dates and network ranges locally", () => {
    const diff = createDateRunner("date-diff")({ start: "2027-01-01", end: "2027-02-01" });
    expect(diff.ok && diff.rows?.find((row) => row.label.en === "Days")?.value).toBe("31");

    const cidr = createNetworkRunner("cidr-info")({ cidr: "192.168.1.10/24" });
    expect(cidr.ok && cidr.rows?.find((row) => row.label.en === "Network")?.value).toBe("192.168.1.0/24");

    const compressed = createNetworkRunner("ipv6-compress")({ input: "2001:0db8:0000:0000:0000:0000:0000:0001" });
    expect(compressed.ok && compressed.text).toBe("2001:db8::1");
  });

  it("generates CSS, colors, checksums, references, and media artifacts", () => {
    const contrast = createCssRunner("color-contrast")({ color1: "#000000", color2: "#ffffff" });
    expect(resultText(contrast)).toBe("21.00:1 (AAA)");

    const crc = createSecurityRunner("crc32")({ input: "123456789" });
    expect(resultText(crc)).toBe("cbf43926");
    expect(resultText(createSecurityRunner("luhn-validate")({ input: "79927398713" }))).toBe("valid");

    const encoded = createSecurityRunner("xor-cipher")({ input: "local", key: "key", mode: "encode" });
    expect(encoded.ok).toBe(true);
    if (encoded.ok) expect(resultText(createSecurityRunner("xor-cipher")({ input: resultText(encoded), key: "key", mode: "decode" }))).toBe("local");

    const password = createGeneratorRunner("password")({ length: 24, lower: true, upper: true, numbers: true, symbols: true });
    expect(password.ok).toBe(true);
    if (password.ok) expect(password.text).toHaveLength(24);

    const reference = createReferenceRunner({
      headers: [
        { en: "Key", zh: "键" },
        { en: "Value", zh: "值" }
      ],
      rows: [["alpha", "1"], ["beta", "2"]]
    })({ query: "beta" });
    expect(reference.ok && reference.table?.rows).toEqual([["beta", "2"]]);

    const invalidImage = createImageSpec("resize-width", [
      { id: "width", kind: "number", label: { en: "Width", zh: "宽度" }, defaultValue: 0, min: 1 }
    ]);
    expect(invalidImage.run({ width: 0 }).ok).toBe(false);

    const wav = createAudioSpec("tone", []).run({ frequency: 440, duration: 0.1, volume: 0.2, wave: "sine" });
    expect(wav.ok).toBe(true);
    if (wav.ok && wav.image) {
      expect(atob(wav.image.base64).slice(0, 4)).toBe("RIFF");
    }
  });
});
