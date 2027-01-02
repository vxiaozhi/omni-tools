import { asBoolean, asText, fail, formatNumber, ok } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type DataOperation =
  | "json-typescript"
  | "json-go"
  | "json-rust"
  | "json-java"
  | "json-python"
  | "json-sql-table"
  | "json-sql-insert"
  | "json-schema"
  | "json-sample"
  | "json-flatten"
  | "json-unflatten"
  | "json-merge"
  | "json-query"
  | "json-pointer"
  | "json-sort-keys"
  | "json-size"
  | "json-escape"
  | "json-unescape"
  | "json-query-string"
  | "csv-json"
  | "csv-tsv"
  | "tsv-csv"
  | "csv-select"
  | "csv-filter"
  | "csv-sort"
  | "csv-dedupe"
  | "csv-markdown"
  | "markdown-csv"
  | "ini-json"
  | "json-ini"
  | "dotenv-json"
  | "jsonl-json"
  | "json-jsonl"
  | "csv-stats";

function parseJson(input: string): unknown {
  if (!input.trim()) throw new Error("JSON input is required");
  try {
    return JSON.parse(input);
  } catch (error) {
    throw new Error(error instanceof Error ? `Invalid JSON: ${error.message}` : "Invalid JSON");
  }
}

function parseDelimited(input: string, delimiter: string): string[][] {
  if (!input.trim()) throw new Error("Delimited input is required");
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < input.length; index++) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') {
        cell += '"';
        index++;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
    } else if (char === '"' && cell === "") {
      quoted = true;
    } else if (char === delimiter) {
      row.push(cell);
      cell = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && input[index + 1] === "\n") index++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error("Unterminated quoted field");
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

function encodeCell(value: unknown, delimiter: string): string {
  const text = value === null || value === undefined ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /["\n\r]/.test(text) || text.includes(delimiter)
    ? `"${text.replaceAll('"', '""')}"`
    : text;
}

function serializeDelimited(rows: unknown[][], delimiter: string): string {
  return rows.map((row) => row.map((cell) => encodeCell(cell, delimiter)).join(delimiter)).join("\n");
}

function rowsToObjects(table: string[][]): Record<string, unknown>[] {
  const [headers = [], ...body] = table;
  return body
    .filter((row) => row.some((cell) => cell !== ""))
    .map((row) => Object.fromEntries(headers.map((header, index) => [header || `column_${index + 1}`, row[index] ?? ""])));
}

function objectsToRows(value: unknown): string[][] {
  const items = Array.isArray(value) ? value : [value];
  if (!items.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    throw new Error("Expected an object or an array of objects");
  }
  const keys = [...new Set(items.flatMap((item) => Object.keys(item as object)))];
  return [keys, ...items.map((item) => keys.map((key) => {
    const cell = (item as Record<string, unknown>)[key];
    return cell === undefined || cell === null ? "" : typeof cell === "object" ? JSON.stringify(cell) : String(cell);
  }))];
}

function typeOf(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function pascal(key: string, fallback = "Item"): string {
  const value = key
    .replace(/[^A-Za-z0-9]+(.)?/g, (_, char: string | undefined) => (char ? char.toUpperCase() : ""))
    .replace(/^./, (char) => char.toUpperCase());
  return value || fallback;
}

interface TypeNode {
  kinds: Set<string>;
  properties?: Record<string, TypeNode>;
  item?: TypeNode;
  values?: unknown[];
}

function infer(value: unknown): TypeNode {
  const node: TypeNode = { kinds: new Set([typeOf(value)]) };
  if (Array.isArray(value)) {
    node.item = value.length ? mergeNodes(value.map(infer)) : { kinds: new Set(["unknown"]) };
  } else if (value && typeof value === "object") {
    node.properties = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      node.properties[key] = infer(item);
    }
  }
  return node;
}

function mergeNodes(nodes: TypeNode[]): TypeNode {
  const result: TypeNode = { kinds: new Set(), properties: {}, values: [] };
  for (const node of nodes) {
    for (const kind of node.kinds) result.kinds.add(kind);
    if (node.properties) {
      result.properties ??= {};
      for (const [key, child] of Object.entries(node.properties)) {
        result.properties[key] = result.properties[key] ? mergeNodes([result.properties[key], child]) : child;
      }
    }
    if (node.item) result.item = result.item ? mergeNodes([result.item, node.item]) : node.item;
  }
  return result;
}

function tsType(node: TypeNode): string {
  const kinds = [...node.kinds];
  const types = kinds.map((kind) => {
    if (kind === "string" || kind === "number" || kind === "boolean" || kind === "null") return kind;
    if (kind === "array") return `${tsType(node.item ?? { kinds: new Set(["unknown"]) })}[]`;
    if (kind === "object") {
      return node.properties
        ? `{ ${Object.entries(node.properties).map(([key, child]) => `${JSON.stringify(key)}: ${tsType(child)}`).join("; ")} }`
        : "Record<string, unknown>";
    }
    return "unknown";
  });
  return [...new Set(types)].join(" | ");
}

function jsonToTypeScript(root: unknown): string {
  const node = infer(root);
  if (!Array.isArray(root) || !root.length || !root.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    return `export type Root = ${tsType(node)};\n`;
  }
  const objectNode = node.item ?? node;
  const interfaceNames = new Map<Record<string, TypeNode>, string>();
  const renderObject = (name: string, objectNodeValue: TypeNode, indent = ""): string => {
    const props = objectNodeValue.properties ?? {};
    const nested: string[] = [];
    const lines = Object.entries(props).map(([key, child]) => {
      let rendered = tsType(child);
      const childObject = child.kinds.has("object") ? child : child.kinds.has("array") && child.item?.kinds.has("object") ? child.item : undefined;
      if (childObject?.properties) {
        const childName = pascal(key, `${name}Item`);
        const existing = interfaceNames.get(childObject.properties);
        const actual = existing ?? childName;
        if (!existing) {
          interfaceNames.set(childObject.properties, actual);
          nested.push(renderObject(actual, childObject, indent));
        }
        rendered = child.kinds.has("array") ? `${actual}[]` : actual;
      }
      return `${indent}  ${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${rendered};`;
    });
    return `${nested.join("\n\n")}\n\n${indent}export interface ${name} {\n${lines.join("\n")}\n${indent}}`;
  };
  const declaration = renderObject("RootItem", objectNode);
  return `${declaration}\n\nexport type Root = RootItem[];\n`.trimStart();
}

function jsonToGo(root: unknown): string {
  const node = infer(root);
  if (!Array.isArray(root) || !root.length || !root.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    return `type Root ${goType(node, 0)}\n`;
  }
  const objectNode = node.item ?? node;
  return `${goStruct("RootItem", objectNode.properties ?? {}, 0)}\n\ntype Root []RootItem\n`;
}

function goType(node: TypeNode, depth: number): string {
  const kinds = [...node.kinds];
  if (kinds.length > 1) return "any";
  const kind = kinds[0];
  if (kind === "string") return "string";
  if (kind === "number") return "float64";
  if (kind === "boolean") return "bool";
  if (kind === "array") return `[]${goType(node.item ?? { kinds: new Set(["unknown"]) }, depth + 1)}`;
  if (kind === "object") return `map[string]any`;
  return "any";
}

function goStruct(name: string, props: Record<string, TypeNode>, depth: number): string {
  const lines = Object.entries(props).map(([key, child]) => `\t${pascal(key)} ${goType(child, depth)} \`json:"${key}"\``);
  return `type ${name} struct {\n${lines.join("\n")}\n}`;
}

function jsonToRust(root: unknown): string {
  const node = infer(root);
  if (!Array.isArray(root) || !root.length || !root.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    return `type Root = ${rustType(node)};\n`;
  }
  const objectNode = node.item ?? node;
  const props = objectNode.properties ?? {};
  const fields = Object.entries(props).map(([key, child]) => {
    const name = key.replace(/[^A-Za-z0-9_]/g, "_");
    const rename = name !== key ? `    #[serde(rename = "${key}")]\n` : "";
    return `${rename}    pub ${name}: ${rustType(child)},`;
  });
  return `use serde::{Deserialize, Serialize};\n\n#[derive(Debug, Clone, Serialize, Deserialize)]\npub struct RootItem {\n${fields.join("\n")}\n}\n\npub type Root = Vec<RootItem>;\n`;
}

function rustType(node: TypeNode): string {
  const kinds = [...node.kinds];
  if (kinds.length > 1) return "serde_json::Value";
  switch (kinds[0]) {
    case "string": return "String";
    case "number": return "f64";
    case "boolean": return "bool";
    case "array": return `Vec<${rustType(node.item ?? { kinds: new Set(["unknown"]) })}>`;
    case "object": return "serde_json::Map<String, serde_json::Value>";
    default: return "serde_json::Value";
  }
}

function jsonToJava(root: unknown): string {
  const node = infer(root);
  if (!Array.isArray(root) || !root.length || !root.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    return `public record Root(${javaType(node)} value) {}\n`;
  }
  const props = (node.item ?? node).properties ?? {};
  return `import java.util.List;\n\npublic record RootItem(\n${Object.entries(props).map(([key, child]) => `    ${javaType(child)} ${key.replace(/[^A-Za-z0-9_]/g, "_")}`).join(",\n")}\n) {}\n\npublic record Root(List<RootItem> items) {}\n`;
}

function javaType(node: TypeNode): string {
  const kinds = [...node.kinds];
  if (kinds.length > 1) return "Object";
  switch (kinds[0]) {
    case "string": return "String";
    case "number": return "Double";
    case "boolean": return "Boolean";
    case "array": return `List<${javaType(node.item ?? { kinds: new Set(["unknown"]) })}>`;
    default: return "Object";
  }
}

function jsonToPython(root: unknown): string {
  const node = infer(root);
  if (!Array.isArray(root) || !root.length || !root.every((item) => item && typeof item === "object" && !Array.isArray(item))) {
    return `from typing import Any\n\nRoot = ${pythonType(node)}\n`;
  }
  const props = (node.item ?? node).properties ?? {};
  return `from dataclasses import dataclass\nfrom typing import Any\n\n@dataclass\nclass RootItem:\n${Object.entries(props).map(([key, child]) => `    ${key.replace(/[^A-Za-z0-9_]/g, "_")}: ${pythonType(child)}`).join("\n")}\n\nRoot = list[RootItem]\n`;
}

function pythonType(node: TypeNode): string {
  const kinds = [...node.kinds];
  if (kinds.length > 1) return "Any";
  switch (kinds[0]) {
    case "string": return "str";
    case "number": return "float";
    case "boolean": return "bool";
    case "array": return `list[${pythonType(node.item ?? { kinds: new Set(["unknown"]) })}]`;
    case "object": return "dict[str, Any]";
    default: return "Any";
  }
}

function sqlName(value: string): string {
  return value.replace(/[^A-Za-z0-9_]/g, "_").replace(/^(\d)/, "_$1") || "value";
}

function sqlType(node: TypeNode): string {
  const kinds = [...node.kinds];
  if (kinds.some((kind) => kind === "number")) return "DOUBLE PRECISION";
  if (kinds.some((kind) => kind === "boolean")) return "BOOLEAN";
  if (kinds.some((kind) => kind === "object" || kind === "array")) return "JSONB";
  return "TEXT";
}

function jsonToSqlTable(root: unknown): string {
  const sample = Array.isArray(root) ? root[0] : root;
  if (!sample || typeof sample !== "object" || Array.isArray(sample)) throw new Error("Expected an object or array of objects");
  const node = infer(sample);
  const properties = Object.entries(node.properties ?? {});
  const columns = [
    ...(Object.hasOwn(node.properties ?? {}, "id") ? [] : ["  id BIGSERIAL PRIMARY KEY"]),
    ...properties.map(([key, child]) => `  ${sqlName(key)} ${sqlType(child)}`)
  ];
  return `CREATE TABLE items (\n${columns.join(",\n")}\n);\n`;
}

function jsonToSqlInsert(root: unknown): string {
  const rows = Array.isArray(root) ? root : [root];
  if (!rows.length || !rows.every((row) => row && typeof row === "object" && !Array.isArray(row))) {
    throw new Error("Expected an object or array of objects");
  }
  const keys = [...new Set(rows.flatMap((row) => Object.keys(row as object)))];
  const literal = (value: unknown) => {
    if (value === null || value === undefined) return "NULL";
    if (typeof value === "number") return String(value);
    if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
    return `'${typeof value === "object" ? JSON.stringify(value) : String(value).replaceAll("'", "''")}'`;
  };
  return rows.map((row) => `INSERT INTO items (${keys.map(sqlName).join(", ")}) VALUES (${keys.map((key) => literal((row as Record<string, unknown>)[key])).join(", ")});`).join("\n") + "\n";
}

function toSchema(node: TypeNode): Record<string, unknown> {
  if (node.kinds.has("null")) return { type: ["null", ...[...node.kinds].filter((kind) => kind !== "null")] };
  if (node.kinds.has("array")) return { type: "array", items: toSchema(node.item ?? { kinds: new Set(["unknown"]) }) };
  if (node.kinds.has("object")) {
    return {
      type: "object",
      properties: Object.fromEntries(Object.entries(node.properties ?? {}).map(([key, child]) => [key, toSchema(child)])),
      required: Object.keys(node.properties ?? {})
    };
  }
  if (node.kinds.has("number")) return { type: "number" };
  if (node.kinds.has("boolean")) return { type: "boolean" };
  if (node.kinds.has("string")) return { type: "string" };
  return {};
}

function flatten(value: unknown, prefix = "", output: Record<string, unknown> = {}): Record<string, unknown> {
  if (Array.isArray(value)) {
    if (!value.length) output[prefix || "$"] = [];
    value.forEach((item, index) => flatten(item, `${prefix}[${index}]`, output));
  } else if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (!entries.length) output[prefix || "$"] = {};
    for (const [key, item] of entries) flatten(item, prefix ? `${prefix}.${key}` : key, output);
  } else {
    output[prefix || "$"] = value;
  }
  return output;
}

function unflatten(input: Record<string, unknown>): unknown {
  const root: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    const parts = key
      .replace(/\[(\d+)\]/g, ".$1")
      .split(".")
      .filter(Boolean);
    let cursor: Record<string, unknown> | unknown[] = root;
    for (let index = 0; index < parts.length; index++) {
      const part = parts[index];
      const nextPart = parts[index + 1];
      const nextContainer = nextPart && /^\d+$/.test(nextPart) ? [] : {};
      const isArray = Array.isArray(cursor);
      const indexOrKey = isArray ? Number(part) : part;
      if (index === parts.length - 1) {
        (cursor as Record<number | string, unknown>)[indexOrKey] = value;
      } else {
        const existing = (cursor as Record<number | string, unknown>)[indexOrKey];
        if (existing === undefined) (cursor as Record<number | string, unknown>)[indexOrKey] = nextContainer;
        cursor = ((cursor as Record<number | string, unknown>)[indexOrKey] ?? nextContainer) as Record<string, unknown> | unknown[];
      }
    }
  }
  return root;
}

function deepMerge(left: unknown, right: unknown): unknown {
  if (Array.isArray(left) && Array.isArray(right)) return [...left, ...right];
  if (left && typeof left === "object" && !Array.isArray(left) && right && typeof right === "object" && !Array.isArray(right)) {
    const result: Record<string, unknown> = { ...(left as Record<string, unknown>) };
    for (const [key, value] of Object.entries(right as Record<string, unknown>)) {
      result[key] = key in result ? deepMerge(result[key], value) : value;
    }
    return result;
  }
  return right;
}

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, item]) => [key, sortKeys(item)])
    );
  }
  return value;
}

function queryPath(value: unknown, path: string): unknown {
  const clean = path.trim().replace(/^\$\.?/, "");
  if (!clean) return value;
  const parts = clean.replace(/\[(\d+)\]/g, ".$1").split(".").filter(Boolean);
  let cursor = value;
  for (const part of parts) {
    if (cursor && typeof cursor === "object" && part in (cursor as object)) {
      cursor = (cursor as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return cursor;
}

function jsonPointer(value: unknown, pointer: string): unknown {
  if (!pointer || pointer === "/") return value;
  if (!pointer.startsWith("/")) throw new Error("JSON Pointer must start with /");
  let cursor = value;
  for (const raw of pointer.slice(1).split("/")) {
    const part = raw.replaceAll("~1", "/").replaceAll("~0", "~");
    if (Array.isArray(cursor)) cursor = cursor[Number(part)];
    else if (cursor && typeof cursor === "object") cursor = (cursor as Record<string, unknown>)[part];
    else return undefined;
  }
  return cursor;
}

function jsonStats(value: unknown): { nodes: number; keys: number; depth: number; arrays: number; objects: number } {
  let nodes = 0, keys = 0, depth = 0, arrays = 0, objects = 0;
  const walk = (item: unknown, level: number) => {
    nodes++;
    depth = Math.max(depth, level);
    if (Array.isArray(item)) {
      arrays++;
      item.forEach((child) => walk(child, level + 1));
    } else if (item && typeof item === "object") {
      objects++;
      const entries = Object.entries(item as Record<string, unknown>);
      keys += entries.length;
      entries.forEach(([, child]) => walk(child, level + 1));
    }
  };
  walk(value, 0);
  return { nodes, keys, depth, arrays, objects };
}

function parseIni(input: string): Record<string, unknown> {
  const root: Record<string, unknown> = {};
  let current: Record<string, string> = root as Record<string, string>;
  for (const raw of input.replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith(";") || line.startsWith("#")) continue;
    if (/^\[.+\]$/.test(line)) {
      const section = line.slice(1, -1).trim();
      root[section] ??= {};
      current = root[section] as Record<string, string>;
    } else {
      const index = line.indexOf("=");
      if (index < 1) throw new Error(`Invalid INI line: ${line}`);
      current[line.slice(0, index).trim()] = line.slice(index + 1).trim();
    }
  }
  return root;
}

function toIni(value: unknown): string {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Expected a JSON object");
  const scalar: string[] = [];
  const sections: string[] = [];
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    if (item && typeof item === "object" && !Array.isArray(item)) {
      sections.push(`[${key}]\n${Object.entries(item as Record<string, unknown>).map(([childKey, child]) => `${childKey}=${String(child)}`).join("\n")}`);
    } else {
      scalar.push(`${key}=${item === null ? "" : String(item)}`);
    }
  }
  return [...scalar, ...sections].join("\n\n") + "\n";
}

function parseDotenv(input: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const raw of input.replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const clean = line.startsWith("export ") ? line.slice(7).trim() : line;
    const index = clean.indexOf("=");
    if (index < 1) throw new Error(`Invalid dotenv line: ${line}`);
    const key = clean.slice(0, index).trim();
    let value = clean.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "");
    }
    result[key] = value;
  }
  return result;
}

function markdownToTable(input: string): string[][] {
  const rows = input
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"))
    .map((line) => line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
  return rows.filter((row) => !row.every((cell) => /^:?-{3,}:?$/.test(cell))).map((row) => row.map((cell) => cell.replace(/\\\|/g, "|")));
}

export function createDataRunner(operation: DataOperation) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    try {
      const input = asText(values.input);
      if (["csv-json", "csv-tsv", "tsv-csv", "csv-select", "csv-filter", "csv-sort", "csv-dedupe", "csv-markdown", "csv-stats"].includes(operation)) {
        const sourceDelimiter = operation === "tsv-csv" ? "\t" : asBoolean(values.tabs) ? "\t" : ",";
        let table = parseDelimited(input, sourceDelimiter);
        if (!table.length) throw new Error("No rows found");
        if (operation === "csv-json") {
          return { ok: true, text: JSON.stringify(rowsToObjects(table), null, 2) };
        }
        if (operation === "csv-tsv" || operation === "tsv-csv") {
          return { ok: true, text: serializeDelimited(table, operation === "csv-tsv" ? "\t" : ",") };
        }
        if (operation === "csv-stats") {
          const rows = rowsToObjects(table);
          return ok([
            { label: { en: "Rows", zh: "行数" }, value: formatNumber(rows.length, locale, 0), mono: true },
            { label: { en: "Columns", zh: "列数" }, value: formatNumber(table[0]?.length ?? 0, locale, 0), mono: true },
            { label: { en: "Columns names", zh: "列名" }, value: (table[0] ?? []).join(", "), mono: true }
          ]);
        }
        if (operation === "csv-select") {
          const selected = asText(values.columns).split(",").map((column) => column.trim()).filter(Boolean);
          if (!selected.length) throw new Error("Choose at least one column");
          const indexes = selected.map((column) => table[0].indexOf(column)).filter((index) => index >= 0);
          if (!indexes.length) throw new Error("None of the selected columns exist");
          return { ok: true, text: serializeDelimited(table.map((row) => indexes.map((index) => row[index] ?? "")), ",") };
        }
        const column = asText(values.column) || table[0][0];
        const columnIndex = table[0].indexOf(column);
        if (columnIndex < 0) throw new Error(`Column not found: ${column}`);
        if (operation === "csv-filter") {
          const term = asText(values.term).toLocaleLowerCase();
          const invert = asBoolean(values.invert);
          table = [table[0], ...table.slice(1).filter((row) => {
            const match = (row[columnIndex] ?? "").toLocaleLowerCase().includes(term);
            return invert ? !match : match;
          })];
        } else if (operation === "csv-sort") {
          const numeric = asBoolean(values.numeric);
          const reverse = asBoolean(values.reverse);
          table = [table[0], ...table.slice(1).sort((a, b) => {
            const av = a[columnIndex] ?? "", bv = b[columnIndex] ?? "";
            const order = numeric ? Number(av) - Number(bv) : av.localeCompare(bv, locale === "zh" ? "zh-CN" : "en", { numeric: true });
            return reverse ? -order : order;
          })];
        } else if (operation === "csv-dedupe") {
          const seen = new Set<string>();
          table = [table[0], ...table.slice(1).filter((row) => {
            const key = asBoolean(values.fullRow) ? row.join("\u0000") : row[columnIndex] ?? "";
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
          })];
        } else if (operation === "csv-markdown") {
          const escape = (cell: string) => cell.replaceAll("|", "\\|").replace(/\n/g, "<br>");
          return {
            ok: true,
            text: [
              `| ${table[0].map(escape).join(" | ")} |`,
              `| ${table[0].map(() => "---").join(" | ")} |`,
              ...table.slice(1).map((row) => `| ${row.map(escape).join(" | ")} |`)
            ].join("\n")
          };
        }
        return { ok: true, text: serializeDelimited(table, ",") };
      }
      if (operation === "markdown-csv") {
        return { ok: true, text: serializeDelimited(markdownToTable(input), ",") };
      }
      if (operation === "jsonl-json") {
        const items = input.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => {
          try { return JSON.parse(line); } catch { throw new Error(`Invalid JSON on line ${index + 1}`); }
        });
        return { ok: true, text: JSON.stringify(items, null, 2) };
      }
      if (operation === "json-jsonl") {
        const value = parseJson(input);
        if (!Array.isArray(value)) throw new Error("Expected a JSON array");
        return { ok: true, text: value.map((item) => JSON.stringify(item)).join("\n") };
      }
      if (operation === "json-escape") return { ok: true, text: JSON.stringify(input).slice(1, -1) };
      if (operation === "json-unescape") return { ok: true, text: JSON.parse(`"${input}"`) as string };
      if (operation === "ini-json") return { ok: true, text: JSON.stringify(parseIni(input), null, 2) };
      if (operation === "dotenv-json") return { ok: true, text: JSON.stringify(parseDotenv(input), null, 2) };
      const value = parseJson(input);
      if (operation === "json-typescript") return { ok: true, text: jsonToTypeScript(value) };
      if (operation === "json-go") return { ok: true, text: jsonToGo(value) };
      if (operation === "json-rust") return { ok: true, text: jsonToRust(value) };
      if (operation === "json-java") return { ok: true, text: jsonToJava(value) };
      if (operation === "json-python") return { ok: true, text: jsonToPython(value) };
      if (operation === "json-sql-table") return { ok: true, text: jsonToSqlTable(value) };
      if (operation === "json-sql-insert") return { ok: true, text: jsonToSqlInsert(value) };
      if (operation === "json-schema") {
        return { ok: true, text: JSON.stringify({ $schema: "https://json-schema.org/draft/2020-12/schema", ...toSchema(infer(value)) }, null, 2) };
      }
      if (operation === "json-sample") {
        const sample = (node: TypeNode): unknown => {
          if (node.kinds.has("array")) return [sample(node.item ?? { kinds: new Set(["unknown"]) })];
          if (node.kinds.has("object")) return Object.fromEntries(Object.entries(node.properties ?? {}).map(([key, child]) => [key, sample(child)]));
          if (node.kinds.has("number")) return 0;
          if (node.kinds.has("boolean")) return false;
          if (node.kinds.has("null")) return null;
          return "";
        };
        return { ok: true, text: JSON.stringify(sample(infer(value)), null, 2) };
      }
      if (operation === "json-flatten") return { ok: true, text: JSON.stringify(flatten(value), null, 2) };
      if (operation === "json-unflatten") {
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Expected a flat JSON object");
        return { ok: true, text: JSON.stringify(unflatten(value as Record<string, unknown>), null, 2) };
      }
      if (operation === "json-merge") return { ok: true, text: JSON.stringify(deepMerge(value, parseJson(asText(values.second))), null, 2) };
      if (operation === "json-query") {
        const result = queryPath(value, asText(values.path));
        if (result === undefined) return fail("Path not found", "未找到路径");
        return { ok: true, text: typeof result === "string" ? result : JSON.stringify(result, null, 2) };
      }
      if (operation === "json-pointer") {
        const result = jsonPointer(value, asText(values.path));
        if (result === undefined) return fail("Pointer not found", "未找到指针");
        return { ok: true, text: typeof result === "string" ? result : JSON.stringify(result, null, 2) };
      }
      if (operation === "json-sort-keys") return { ok: true, text: JSON.stringify(sortKeys(value), null, 2) };
      if (operation === "json-size") {
        const stats = jsonStats(value);
        return ok([
          { label: { en: "Nodes", zh: "节点数" }, value: String(stats.nodes), mono: true },
          { label: { en: "Object keys", zh: "对象键数" }, value: String(stats.keys), mono: true },
          { label: { en: "Maximum depth", zh: "最大深度" }, value: String(stats.depth), mono: true },
          { label: { en: "Objects", zh: "对象数" }, value: String(stats.objects), mono: true },
          { label: { en: "Arrays", zh: "数组数" }, value: String(stats.arrays), mono: true },
          { label: { en: "Serialized bytes", zh: "序列化字节" }, value: String(new TextEncoder().encode(JSON.stringify(value)).length), mono: true }
        ]);
      }
      if (operation === "json-query-string") {
        if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Expected a JSON object");
        const params = new URLSearchParams();
        for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
          if (Array.isArray(item)) item.forEach((entry) => params.append(key, String(entry)));
          else params.set(key, String(item));
        }
        return { ok: true, text: `?${params.toString()}` };
      }
      if (operation === "json-ini") return { ok: true, text: toIni(value) };
      return fail("Unsupported data operation", "不支持的数据操作");
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to process the data", message ? `数据处理失败：${message}` : "无法处理数据");
    }
  };
}
