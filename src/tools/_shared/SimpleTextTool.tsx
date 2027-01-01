import type { Locale } from "@omnitools/host-protocol";
import type { ReactNode } from "react";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";

export type TransformResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export interface SimpleTextToolProps<T extends object, K extends keyof T & string> {
  initial: T;
  inputKey: K;
  transform: (state: T) => TransformResult;
  inputLabel: string;
  outputLabel: string;
  copyLabel: string;
  downloadLabel: string;
  filename: (state: T) => string;
  placeholder?: string;
  rows?: number;
  inputType?: "textarea" | "text" | "password";
  showDownload?: boolean;
  downloadMimeType?: string;
  downloadEncoding?: "text" | "base64";
  renderOptions?: (context: {
    state: T;
    setState: (next: T) => void;
    locale: Locale;
  }) => ReactNode;
  renderInputActions?: (context: {
    state: T;
    setState: (next: T) => void;
    locale: Locale;
  }) => ReactNode;
  outputClassName?: string;
}

export function SimpleTextTool<T extends object, K extends keyof T & string>({
  initial,
  inputKey,
  transform,
  inputLabel,
  outputLabel,
  copyLabel,
  downloadLabel,
  filename,
  placeholder,
  rows = 8,
  inputType = "textarea",
  showDownload = true,
  downloadMimeType = "text/plain",
  downloadEncoding = "text",
  renderOptions,
  renderInputActions,
  outputClassName
}: SimpleTextToolProps<T, K>) {
  const locale = usePluginLocale();
  const { state, setState } = usePluginShareState(initial);
  const value = String((state as Record<string, unknown>)[inputKey] ?? "");
  const result = transform(state);
  const context = { state, setState, locale };

  return (
    <div className="panel grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
      <div className="space-y-3">
        {renderOptions ? <div className="space-y-3">{renderOptions(context)}</div> : null}
        <Field label={inputLabel}>
          {inputType === "textarea" ? (
            <textarea
              className="field min-h-56 font-mono text-xs leading-6"
              rows={rows}
              value={value}
              placeholder={placeholder}
              spellCheck={false}
              onChange={(event) =>
                setState({ ...state, [inputKey]: event.target.value } as T)
              }
            />
          ) : (
            <input
              className="field font-mono"
              type={inputType}
              value={value}
              placeholder={placeholder}
              spellCheck={false}
              onChange={(event) =>
                setState({ ...state, [inputKey]: event.target.value } as T)
              }
            />
          )}
        </Field>
        {renderInputActions ? <div>{renderInputActions(context)}</div> : null}
      </div>

      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{outputLabel}</h2>
          {result.ok ? (
            <div className="flex flex-wrap gap-2">
              <CopyButton value={result.value} label={copyLabel} />
              {showDownload ? (
                <DownloadButton
                  value={result.value}
                  filename={filename(state)}
                  label={downloadLabel}
                  mimeType={downloadMimeType}
                  encoding={downloadEncoding}
                />
              ) : null}
            </div>
          ) : null}
        </div>
        {result.ok ? (
          <pre
            className={`min-h-56 overflow-auto whitespace-pre-wrap break-all rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-6 ${outputClassName ?? ""}`}
          >
            {result.value}
          </pre>
        ) : (
          <ErrorNotice message={result.error} />
        )}
      </div>
    </div>
  );
}
