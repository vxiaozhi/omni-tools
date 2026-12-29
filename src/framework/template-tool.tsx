import { useMemo } from "react";
import { useShareState } from "./share";
import type { CustomToolConfig, Locale } from "./types";
import { Field } from "./ui-controls";

export function executeTemplate(input: string, config: CustomToolConfig): string {
  switch (config.operation) {
    case "uppercase":
      return input.toUpperCase();
    case "lowercase":
      return input.toLowerCase();
    case "trim":
      return input.trim();
    case "reverse":
      return [...input].reverse().join("");
    case "replace":
      return input.replaceAll(config.find ?? "", config.replace ?? "");
    case "prefix":
      return `${config.prefix ?? ""}${input}`;
    case "suffix":
      return `${input}${config.suffix ?? ""}`;
    default:
      return input;
  }
}

export function TemplateTool({
  config,
  locale
}: {
  config: CustomToolConfig;
  locale: Locale;
}) {
  const { state, setState } = useShareState({ input: config.defaultValue ?? "" });
  const output = useMemo(() => executeTemplate(state.input, config), [config, state.input]);
  return (
    <div className="panel grid grid-cols-1 gap-5 p-5">
      <Field label={config.inputLabel ?? (locale === "zh" ? "输入" : "Input")}>
        <textarea
          className="field min-h-44 font-mono"
          value={state.input}
          onChange={(event) => setState({ input: event.target.value })}
          placeholder={config.placeholder ?? ""}
        />
      </Field>
      <Field label={locale === "zh" ? "结果" : "Result"}>
        <pre className="min-h-32 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm">
          {output}
        </pre>
      </Field>
    </div>
  );
}
