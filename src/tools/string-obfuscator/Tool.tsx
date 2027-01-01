import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { obfuscateString } from "./logic";

export default function StringObfuscatorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "Lorem ipsum dolor sit amet", keepFirst: 4, keepLast: 4, keepSpace: true }}
      inputKey="input"
      transform={(state) => ({
        ok: true,
        value: obfuscateString(state.input, {
          keepFirst: state.keepFirst,
          keepLast: state.keepLast,
          keepSpace: state.keepSpace
        })
      })}
      inputLabel={zh ? "待脱敏字符串" : "String to obfuscate"}
      outputLabel={zh ? "脱敏结果" : "Obfuscated string"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "obfuscated.txt"}
      rows={5}
      renderOptions={({ state, setState }) => (
        <div className="flex flex-wrap items-end gap-4">
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "保留开头" : "Keep first"}</span>
            <input
              className="field !w-24"
              type="number"
              min={0}
              value={state.keepFirst}
              onChange={(event) =>
                setState({ ...state, keepFirst: Math.max(0, Number(event.target.value) || 0) })
              }
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "保留结尾" : "Keep last"}</span>
            <input
              className="field !w-24"
              type="number"
              min={0}
              value={state.keepLast}
              onChange={(event) =>
                setState({ ...state, keepLast: Math.max(0, Number(event.target.value) || 0) })
              }
            />
          </label>
          <label className="flex items-center gap-2 pb-3 text-sm">
            <input
              type="checkbox"
              checked={state.keepSpace}
              onChange={(event) => setState({ ...state, keepSpace: event.target.checked })}
            />
            {zh ? "保留空格" : "Keep spaces"}
          </label>
        </div>
      )}
    />
  );
}
