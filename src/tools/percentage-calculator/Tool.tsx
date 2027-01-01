import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton } from "../../plugin-runtime/ui";
import { formatPercentage, percentOf, percentageChange, whatPercent } from "./logic";

function NumberInput({
  value,
  placeholder,
  onChange
}: {
  value: number;
  placeholder: string;
  onChange: (value: number) => void;
}) {
  return (
    <input
      className="field !w-32"
      type="number"
      value={Number.isFinite(value) ? value : ""}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value === "" ? Number.NaN : Number(event.target.value))}
    />
  );
}

function Result({ value, label }: { value: string; label: string }) {
  return value ? (
    <span className="inline-flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2">
      <output className="font-mono font-semibold">{value}</output>
      <CopyButton value={value} label={label} />
    </span>
  ) : (
    <span className="rounded-xl border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-400">—</span>
  );
}

export default function PercentageCalculatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    percentageX: 20,
    percentageY: 150,
    numberX: 30,
    numberY: 150,
    numberFrom: 80,
    numberTo: 100
  });

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <section className="panel flex flex-wrap items-center gap-3 p-5">
        <span className="font-medium">{zh ? "多少是" : "What is"}</span>
        <NumberInput
          value={state.percentageX}
          placeholder="X"
          onChange={(value) => setState({ ...state, percentageX: value })}
        />
        <span>% {zh ? "的" : "of"}</span>
        <NumberInput
          value={state.percentageY}
          placeholder="Y"
          onChange={(value) => setState({ ...state, percentageY: value })}
        />
        <Result
          value={formatPercentage(percentOf(state.percentageX, state.percentageY))}
          label={copy.copy}
        />
      </section>
      <section className="panel flex flex-wrap items-center gap-3 p-5">
        <NumberInput
          value={state.numberX}
          placeholder="X"
          onChange={(value) => setState({ ...state, numberX: value })}
        />
        <span className="font-medium">{zh ? "是" : "is what percent of"}</span>
        <NumberInput
          value={state.numberY}
          placeholder="Y"
          onChange={(value) => setState({ ...state, numberY: value })}
        />
        <Result value={formatPercentage(whatPercent(state.numberX, state.numberY))} label={copy.copy} />
      </section>
      <section className="panel flex flex-wrap items-center gap-3 p-5">
        <span className="font-medium">{zh ? "变化百分比：从" : "Percentage increase/decrease: from"}</span>
        <NumberInput
          value={state.numberFrom}
          placeholder="From"
          onChange={(value) => setState({ ...state, numberFrom: value })}
        />
        <span>{zh ? "到" : "to"}</span>
        <NumberInput
          value={state.numberTo}
          placeholder="To"
          onChange={(value) => setState({ ...state, numberTo: value })}
        />
        <Result
          value={formatPercentage(percentageChange(state.numberFrom, state.numberTo))}
          label={copy.copy}
        />
      </section>
    </div>
  );
}
