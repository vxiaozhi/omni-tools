import { useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { calculateEta, formatMsDuration } from "./logic";

const multipliers = [
  { label: "milliseconds", value: 1 },
  { label: "seconds", value: 1000 },
  { label: "minutes", value: 60_000 },
  { label: "hours", value: 3_600_000 },
  { label: "days", value: 86_400_000 }
];

function toLocalInput(timestamp: number): string {
  const date = new Date(timestamp);
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

export default function EtaCalculatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [startedAt] = useState(() => Date.now());
  const { state, setState } = usePluginShareState({
    unitCount: 3 * 62,
    unitPerTimeSpan: 3,
    timeSpan: 5,
    timeSpanUnitMultiplier: 60_000,
    startedAtInput: toLocalInput(startedAt)
  });
  const startedAtMs = new Date(state.startedAtInput).getTime();
  const result = calculateEta({
    unitCount: state.unitCount,
    unitPerTimeSpan: state.unitPerTimeSpan,
    timeSpan: state.timeSpan,
    timeSpanUnitMultiplier: state.timeSpanUnitMultiplier,
    startedAt: Number.isNaN(startedAtMs) ? Date.now() : startedAtMs
  });

  return (
    <div className="space-y-5">
      <div className="panel space-y-5 p-5">
        <p className="text-sm leading-6 text-slate-600">
          {zh
            ? "示例：3 分钟清洗 5 个盘子，清洗 500 个盘子需要 5 小时。"
            : "Example: if you wash 5 plates in 3 minutes, washing 500 plates takes 5 hours."}
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label={zh ? "待完成数量" : "Amount of elements to consume"}>
            <input
              className="field"
              type="number"
              min={0}
              value={state.unitCount}
              onChange={(event) => setState({ ...state, unitCount: Number(event.target.value) })}
            />
          </Field>
          <Field label={zh ? "开始时间" : "Consumption started at"}>
            <input
              className="field"
              type="datetime-local"
              value={state.startedAtInput}
              onChange={(event) => setState({ ...state, startedAtInput: event.target.value })}
            />
          </Field>
        </div>
        <Field label={zh ? "每个时间跨度完成的数量" : "Amount consumed during time span"}>
          <div className="flex flex-wrap items-center gap-2">
            <input
              className="field !w-28"
              type="number"
              min={1}
              value={state.unitPerTimeSpan}
              onChange={(event) =>
                setState({ ...state, unitPerTimeSpan: Number(event.target.value) })
              }
            />
            <span>{zh ? "每" : "in"}</span>
            <input
              className="field !w-28"
              type="number"
              min={1}
              value={state.timeSpan}
              onChange={(event) => setState({ ...state, timeSpan: Number(event.target.value) })}
            />
            <select
              className="field !w-auto"
              value={state.timeSpanUnitMultiplier}
              onChange={(event) =>
                setState({ ...state, timeSpanUnitMultiplier: Number(event.target.value) })
              }
            >
              {multipliers.map((unit) => (
                <option key={unit.value} value={unit.value}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>
        </Field>
      </div>
      {result ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="panel space-y-2 p-5">
            <p className="text-sm text-slate-500">{zh ? "总耗时" : "Total duration"}</p>
            <div className="flex items-center justify-between gap-3">
              <output className="text-xl font-bold">{formatMsDuration(result.durationMs)}</output>
              <CopyButton value={formatMsDuration(result.durationMs)} label={copy.copy} />
            </div>
          </div>
          <div className="panel space-y-2 p-5">
            <p className="text-sm text-slate-500">{zh ? "预计完成时间" : "It will end"}</p>
            <output className="block text-xl font-bold">
              {new Date(result.endAt).toLocaleString(zh ? "zh-CN" : "en-GB")}
            </output>
          </div>
        </div>
      ) : (
        <ErrorNotice message={zh ? "数量和速率必须大于 0。" : "Amounts and rates must be positive."} />
      )}
    </div>
  );
}
