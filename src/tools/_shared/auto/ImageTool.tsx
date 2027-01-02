import { useEffect, useMemo, useState } from "react";
import { usePluginLocale } from "../../../plugin-runtime/context";
import { usePluginShareState } from "../../../plugin-runtime/share";
import {
  CopyButton,
  DownloadButton,
  ErrorNotice,
  Field,
  LoadFileButton
} from "../../../plugin-runtime/ui";
import { defaultValues, pick } from "./helpers";
import type { ImageSpec } from "./image";
import type { FieldValue, Locale } from "./types";

type LoadedFile = { name: string; type: string; base64: string; bytes: number };

interface ImageMessages {
  copy: string;
  download: string;
  loadImage: string;
  chooseImage: string;
  processing: string;
  output: string;
}

function ImageInput({
  field,
  value,
  locale,
  update
}: {
  field: ImageSpec["fields"][number];
  value: FieldValue;
  locale: Locale;
  update: (value: FieldValue) => void;
}) {
  if (field.kind === "select") {
    return (
      <Field label={pick(field.label, locale)} hint={pick(field.hint, locale)}>
        <select className="field" value={String(value)} onChange={(event) => update(event.target.value)}>
          {(field.options ?? []).map((option) => (
            <option key={option.value} value={option.value}>
              {pick(option.label, locale)}
            </option>
          ))}
        </select>
      </Field>
    );
  }
  if (field.kind === "color") {
    return (
      <Field label={pick(field.label, locale)} hint={pick(field.hint, locale)}>
        <div className="flex gap-2">
          <input
            type="color"
            className="h-11 w-14 rounded-xl border border-slate-200 bg-white p-1"
            value={String(value)}
            onChange={(event) => update(event.target.value)}
          />
          <input
            className="field font-mono"
            value={String(value)}
            onChange={(event) => update(event.target.value)}
          />
        </div>
      </Field>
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
        <span className="text-sm text-slate-600">{pick(field.label, locale)}</span>
      </label>
    );
  }
  return (
    <Field label={pick(field.label, locale)} hint={pick(field.hint, locale)}>
      <input
        type={field.kind === "number" ? "number" : "text"}
        className="field"
        value={String(value)}
        min={field.min}
        max={field.max}
        step={field.step}
        onChange={(event) =>
          update(field.kind === "number" && event.target.value !== "" ? Number(event.target.value) : event.target.value)
        }
      />
    </Field>
  );
}

export default function ImageTool({
  spec,
  messages
}: {
  spec: ImageSpec;
  messages: Record<Locale, ImageMessages>;
}) {
  const locale = usePluginLocale();
  const fallback = useMemo(() => defaultValues(spec.fields), [spec]);
  const { state, setState } = usePluginShareState<Record<string, FieldValue>>(fallback);
  const [loaded, setLoaded] = useState<LoadedFile | null>(null);
  const [result, setResult] = useState<Awaited<ReturnType<ImageSpec["process"]>> | null>(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!loaded) {
      setResult(null);
      return;
    }
    let active = true;
    setProcessing(true);
    spec
      .process(
        { base64: loaded.base64, mimeType: loaded.type || "image/png", name: loaded.name },
        { ...fallback, ...state },
        locale
      )
      .then((next) => {
        if (active) setResult(next);
      })
      .catch((error: unknown) => {
        if (active) {
          setResult({
            ok: false,
            error: {
              en: error instanceof Error ? error.message : "Unable to process the image",
              zh: error instanceof Error ? error.message : "无法处理图片"
            }
          });
        }
      })
      .finally(() => {
        if (active) setProcessing(false);
      });
    return () => {
      active = false;
    };
  }, [fallback, loaded, locale, spec, state]);

  const copyLabel = messages[locale].copy;
  const downloadLabel = messages[locale].download;

  return (
    <div className="space-y-5">
      <div className="panel space-y-4 p-5">
        <div className="flex flex-wrap items-center gap-3">
          <LoadFileButton
            label={messages[locale].loadImage}
            accept="image/*"
            mode="base64"
            onFile={(file) => {
              if (!file.base64) return;
              setLoaded({
                name: file.name,
                type: file.type || "image/png",
                base64: file.base64,
                bytes: file.size
              });
            }}
          />
          {loaded ? (
            <span className="text-sm text-slate-600">
              {loaded.name} · {loaded.bytes} bytes
            </span>
          ) : (
            <span className="text-sm text-slate-500">{messages[locale].chooseImage}</span>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {spec.fields.map((field) => (
            <ImageInput
              key={field.id}
              field={field}
              value={state[field.id] ?? field.defaultValue}
              locale={locale}
              update={(value) => setState({ ...state, [field.id]: value })}
            />
          ))}
        </div>
      </div>

      <div className="panel space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">{messages[locale].output}</h2>
          <div className="flex gap-2">
            {result?.ok && result.text ? (
              <CopyButton value={result.text} label={copyLabel} />
            ) : null}
            {result?.ok && result.image ? (
              <DownloadButton
                value={result.image.base64}
                filename={result.image.filename}
                mimeType={result.image.mimeType}
                encoding="base64"
                label={downloadLabel}
              />
            ) : null}
          </div>
        </div>
        {!loaded ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-slate-500">
            {messages[locale].chooseImage}
          </p>
        ) : processing ? (
          <p className="p-6 text-center text-slate-500">{messages[locale].processing}</p>
        ) : !result ? null : !result.ok ? (
          <ErrorNotice message={pick(result.error, locale)} />
        ) : (
          <>
            {result.image && result.image.mimeType.startsWith("image/") ? (
              <img
                src={result.image.src}
                alt={messages[locale].output}
                className="mx-auto max-h-[32rem] rounded-xl border border-slate-200 bg-slate-50"
              />
            ) : null}
            {result.rows?.length ? (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {result.rows.map((row, index) => (
                  <div key={`${row.label.en}-${index}`} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {pick(row.label, locale)}
                    </dt>
                    <dd className="mt-1 break-words font-mono text-sm font-bold text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {result.text ? (
              <pre className="max-h-[36rem] overflow-auto whitespace-pre rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-5">
                {result.text}
              </pre>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
