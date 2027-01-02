import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import defaultMessages from "./messages.json";
import { usePluginLocale } from "../../../plugin-runtime/context";
import { usePluginShareState } from "../../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../../plugin-runtime/ui";
import {
  defaultValues,
  describeRows,
  describeTable,
  pick
} from "./helpers";
import type {
  AutoMessages,
  FieldSpec,
  FieldValue,
  Locale,
  ToolSpec
} from "./types";

function inputValue(
  field: FieldSpec,
  value: FieldValue,
  update: (value: FieldValue) => void,
  locale: Locale
) {
  const placeholder = pick(field.placeholder, locale);
  if (field.kind === "textarea") {
    return (
      <textarea
        className="field min-h-40 font-mono text-sm"
        rows={field.rows ?? 8}
        value={String(value)}
        placeholder={placeholder}
        spellCheck={false}
        onChange={(event) => update(event.target.value)}
      />
    );
  }
  if (field.kind === "select") {
    return (
      <select
        className="field"
        value={String(value)}
        onChange={(event) => update(event.target.value)}
      >
        {(field.options ?? []).map((option) => (
          <option key={option.value} value={option.value}>
            {pick(option.label, locale)}
          </option>
        ))}
      </select>
    );
  }
  if (field.kind === "checkbox") {
    return (
      <label className="flex min-h-10 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3">
        <input
          type="checkbox"
          className="h-4 w-4 accent-brand-600"
          checked={Boolean(value)}
          onChange={(event) => update(event.target.checked)}
        />
        <span className="text-sm text-slate-600">{pick(field.hint, locale)}</span>
      </label>
    );
  }
  return (
    <input
      type={field.kind === "number" ? "number" : field.kind}
      className={`field ${field.kind === "number" ? "font-mono" : ""}`}
      value={String(value)}
      placeholder={placeholder}
      min={field.min}
      max={field.max}
      step={field.step}
      onChange={(event) =>
        update(field.kind === "number" && event.target.value !== "" ? Number(event.target.value) : event.target.value)
      }
    />
  );
}

function Input({ field, value, update }: { field: FieldSpec; value: FieldValue; update: (value: FieldValue) => void }) {
  const locale = usePluginLocale();
  if (field.kind === "checkbox") {
    return (
      <div className="space-y-1.5">
        <span className="text-sm font-semibold text-slate-700">{pick(field.label, locale)}</span>
        {inputValue(field, value, update, locale)}
      </div>
    );
  }
  return (
    <Field label={pick(field.label, locale)} hint={pick(field.hint, locale)}>
      {inputValue(field, value, update, locale)}
    </Field>
  );
}

export function AutoTool({
  spec,
  messages
}: {
  spec: ToolSpec;
  messages?: Record<Locale, AutoMessages>;
}) {
  const locale = usePluginLocale();
  const local = messages?.[locale] ?? defaultMessages[locale];
  const fallback = useMemo(() => defaultValues(spec.fields), [spec]);
  const { state, setState } = usePluginShareState<Record<string, FieldValue>>(fallback);
  const [nonce, setNonce] = useState(0);
  const result = useMemo(
    () => spec.run({ ...fallback, ...state }, locale, nonce),
    [fallback, locale, nonce, spec, state]
  );
  const copyLabel = local.copy ?? defaultMessages[locale].copy;
  const downloadLabel = local.download ?? defaultMessages[locale].download;
  const resultText = result.ok
    ? result.text ?? describeRows(result.rows, locale) ?? ""
    : "";
  const dlSpec = spec.download;
  const dlValue =
    result.ok && result.image
      ? result.image.base64
      : resultText || describeTable(result.ok ? result.table : undefined, locale);
  const canCopy = result.ok && Boolean(resultText || result.rows?.length);
  const canDownload = result.ok && Boolean(dlSpec && dlValue);

  return (
    <div className="space-y-5">
      <div className="panel space-y-4 p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {spec.fields.map((field) => (
            <div
              key={field.id}
              className={field.kind === "textarea" ? "md:col-span-2" : ""}
            >
              <Input
                field={field}
                value={state[field.id] ?? field.defaultValue}
                update={(value) => setState({ ...state, [field.id]: value })}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="panel space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">
            {pick(spec.resultTitle ?? { en: "Result", zh: "结果" }, locale)}
          </h2>
          <div className="flex flex-wrap gap-2">
            {spec.regenerate ? (
              <button
                type="button"
                className="button-secondary"
                onClick={() => setNonce((value) => value + 1)}
              >
                <RotateCcw size={16} />
                {local.regenerate ?? defaultMessages[locale].regenerate}
              </button>
            ) : null}
            {canCopy ? <CopyButton value={resultText || describeTable(result.table, locale) || describeRows(result.rows, locale)} label={copyLabel} /> : null}
            {canDownload && dlSpec ? (
              <DownloadButton
                value={dlValue}
                filename={result.ok && result.image ? result.image.filename : dlSpec.filename}
                label={downloadLabel}
                mimeType={result.ok && result.image ? result.image.mimeType : dlSpec.mimeType}
                encoding={result.ok && result.image ? "base64" : dlSpec.encoding}
              />
            ) : null}
          </div>
        </div>

        {!result.ok ? (
          <ErrorNotice message={pick(result.error, locale)} />
        ) : (
          <>
            {result.notice ? (
              <p className="rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-sm text-brand-800">
                {pick(result.notice, locale)}
              </p>
            ) : null}
            {result.image && result.image.mimeType.startsWith("image/") ? (
              <img
                src={result.image.src}
                alt={pick({ en: "Generated output", zh: "生成结果" }, locale)}
                className="mx-auto max-h-[32rem] rounded-xl border border-slate-200 bg-[linear-gradient(45deg,#f8fafc_25%,transparent_25%),linear-gradient(-45deg,#f8fafc_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f8fafc_75%),linear-gradient(-45deg,transparent_75%,#f8fafc_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0]"
              />
            ) : null}
            {result.text !== undefined ? (
              <pre className="max-h-[36rem] overflow-auto whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6">
                {result.text || "—"}
              </pre>
            ) : null}
            {result.rows?.length ? (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {result.rows.map((row, index) => (
                  <div
                    key={`${pick(row.label, "en")}-${index}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {pick(row.label, locale)}
                    </dt>
                    <dd className={`mt-1 break-words text-lg font-bold text-ink ${row.mono ? "font-mono text-sm" : ""}`}>
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {result.table ? (
              <div className="max-h-[36rem] overflow-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="sticky top-0 bg-slate-100">
                    <tr>
                      {result.table.headers.map((header) => (
                        <th key={header.en} className="border-b border-slate-200 px-3 py-2 font-bold text-slate-700">
                          {pick(header, locale)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {result.table.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="odd:bg-white even:bg-slate-50">
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="border-b border-slate-100 px-3 py-2 align-top text-slate-700">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
