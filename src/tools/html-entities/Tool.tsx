import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { escapeHtmlEntities, unescapeHtmlEntities } from "./logic";

export default function HtmlEntitiesTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "<title>IT Tool</title>", mode: "escape" as "escape" | "unescape" }}
      inputKey="input"
      transform={(state) => ({
        ok: true,
        value: state.mode === "escape" ? escapeHtmlEntities(state.input) : unescapeHtmlEntities(state.input)
      })}
      inputLabel={zh ? "输入" : "Input"}
      outputLabel={zh ? "结果" : "Result"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "html-entities.txt"}
      renderOptions={({ state, setState }) => (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "模式" : "Mode"}</span>
          <select
            className="field"
            value={state.mode}
            onChange={(event) => setState({ ...state, mode: event.target.value as "escape" | "unescape" })}
          >
            <option value="escape">{zh ? "转义 HTML" : "Escape HTML"}</option>
            <option value="unescape">{zh ? "还原 HTML" : "Unescape HTML"}</option>
          </select>
        </label>
      )}
    />
  );
}
