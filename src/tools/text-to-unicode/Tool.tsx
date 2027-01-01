import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { textToUnicode, unicodeToText } from "./logic";

export default function TextToUnicodeTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "", mode: "encode" as "encode" | "decode" }}
      inputKey="input"
      transform={(state) => ({
        ok: true,
        value: state.mode === "encode" ? textToUnicode(state.input) : unicodeToText(state.input)
      })}
      inputLabel={zh ? "输入" : "Input"}
      outputLabel={zh ? "结果" : "Result"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "unicode.txt"}
      renderOptions={({ state, setState }) => (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "模式" : "Mode"}</span>
          <select
            className="field"
            value={state.mode}
            onChange={(event) => setState({ ...state, mode: event.target.value as "encode" | "decode" })}
          >
            <option value="encode">{zh ? "文本 → Unicode" : "Text → Unicode"}</option>
            <option value="decode">{zh ? "Unicode → 文本" : "Unicode → Text"}</option>
          </select>
        </label>
      )}
    />
  );
}
