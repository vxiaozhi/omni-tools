import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { convertIntegerAll } from "./logic";

export default function IntegerBaseConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ value: "42", base: 10 }}
      inputKey="value"
      transform={(state) => {
        try {
          return { ok: true, value: convertIntegerAll(state.value, state.base) };
        } catch (error) {
          return { ok: false, error: error instanceof Error ? error.message : "Invalid number" };
        }
      }}
      inputLabel={zh ? "输入数字" : "Input number"}
      outputLabel={zh ? "各进制结果" : "Converted values"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "base-conversion.txt"}
      renderOptions={({ state, setState }) => (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "输入进制" : "Input base"}</span>
          <input
            className="field"
            type="number"
            min={2}
            max={64}
            value={state.base}
            onChange={(event) => setState({ ...state, base: Number(event.target.value) })}
          />
        </label>
      )}
    />
  );
}
