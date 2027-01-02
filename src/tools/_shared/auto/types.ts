export type Locale = "en" | "zh";

export interface Copy {
  en: string;
  zh: string;
}

export type FieldValue = string | number | boolean;

export type FieldKind =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "checkbox"
  | "date"
  | "time"
  | "color";

export interface SelectOption {
  value: string;
  label: Copy;
}

export interface FieldSpec {
  id: string;
  kind: FieldKind;
  label: Copy;
  defaultValue: FieldValue;
  options?: SelectOption[];
  min?: number;
  max?: number;
  step?: number | "any";
  rows?: number;
  placeholder?: Copy;
  hint?: Copy;
  suffix?: Copy;
}

export interface ResultRow {
  label: Copy;
  value: string;
  mono?: boolean;
}

export interface ResultTable {
  headers: Copy[];
  rows: string[][];
}

export interface ResultImage {
  src: string;
  base64: string;
  filename: string;
  mimeType: string;
}

export interface ToolResultSuccess {
  ok: true;
  rows?: ResultRow[];
  text?: string;
  table?: ResultTable;
  image?: ResultImage;
  notice?: Copy;
}

export interface ToolResultFailure {
  ok: false;
  error: Copy;
}

export type ToolResult = ToolResultSuccess | ToolResultFailure;

export interface DownloadSpec {
  filename: string;
  mimeType?: string;
  encoding?: "text" | "base64";
}

export interface ToolSpec {
  fields: FieldSpec[];
  run: (
    values: Record<string, FieldValue>,
    locale?: Locale,
    nonce?: number
  ) => ToolResult;
  resultTitle?: Copy;
  download?: DownloadSpec;
  regenerate?: boolean;
  copyText?: boolean;
}

export interface AutoMessages {
  copy?: string;
  download?: string;
  regenerate?: string;
}
