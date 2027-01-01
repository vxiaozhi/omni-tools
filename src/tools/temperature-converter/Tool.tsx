import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, Field } from "../../plugin-runtime/ui";
import {
  convertTemperatureAll,
  formatTemperature,
  TEMPERATURE_SCALES,
  type TemperatureScale
} from "./logic";

export default function TemperatureConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    source: "celsius" as TemperatureScale,
    value: 0
  });
  const values = convertTemperatureAll(state.value, state.source);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="panel grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
        <Field label={zh ? "来源温标" : "Source scale"}>
          <select
            className="field"
            value={state.source}
            onChange={(event) => setState({ ...state, source: event.target.value as TemperatureScale })}
          >
            {TEMPERATURE_SCALES.map((scale) => (
              <option key={scale.key} value={scale.key}>
                {scale.title} ({scale.unit})
              </option>
            ))}
          </select>
        </Field>
        <Field label={zh ? "温度" : "Temperature"}>
          <input
            className="field font-mono"
            type="number"
            value={Number.isFinite(state.value) ? state.value : ""}
            onChange={(event) =>
              setState({ ...state, value: event.target.value === "" ? Number.NaN : Number(event.target.value) })
            }
          />
        </Field>
      </div>
      <div className="panel overflow-hidden">
        {TEMPERATURE_SCALES.map((scale) => {
          const formatted = formatTemperature(values[scale.key]);
          return (
            <div
              key={scale.key}
              className={`flex items-center justify-between gap-3 border-b border-slate-100 p-4 last:border-0 ${
                scale.key === state.source ? "bg-brand-50/60" : ""
              }`}
            >
              <span className="font-semibold text-slate-700">{scale.title}</span>
              <div className="flex items-center gap-3">
                <output className="font-mono text-lg">
                  {formatted} {scale.unit}
                </output>
                {formatted ? <CopyButton value={formatted} label={copy.copy} /> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
