import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { formatXmlInput } from "./logic";

export default function XmlFormatterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "<root><item>value</item></root>", indent: "2", collapseContent: false }}
      inputKey="input"
      transform={(state) =>
        formatXmlInput(
          state.input,
          state.indent === "4" ? "    " : state.indent === "tab" ? "\t" : "  ",
          state.collapseContent
        )
      }
      inputLabel={zh ? "原始 XML" : "Your raw XML"}
      outputLabel={zh ? "格式化 XML" : "Formatted XML"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "formatted.xml"}
      downloadMimeType="application/xml"
      renderOptions={({ state, setState }) => (
        <div className="flex flex-wrap items-end gap-4">
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "缩进" : "Indentation"}</span>
            <select
              className="field"
              value={state.indent}
              onChange={(event) => setState({ ...state, indent: event.target.value })}
            >
              <option value="2">2 spaces</option>
              <option value="4">4 spaces</option>
              <option value="tab">Tab</option>
            </select>
          </label>
          <label className="flex items-center gap-2 pb-3 text-sm">
            <input
              type="checkbox"
              checked={state.collapseContent}
              onChange={(event) => setState({ ...state, collapseContent: event.target.checked })}
            />
            {zh ? "折叠文本内容" : "Collapse content"}
          </label>
        </div>
      )}
    />
  );
}
