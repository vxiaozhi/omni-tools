import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { formatYaml } from "./logic";

export default function YamlViewerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "name: omni-tools\nitems:\n  - converter\n  - web", indentSize: 2, sortKeys: false }}
      inputKey="input"
      transform={(state) => formatYaml(state.input, { indentSize: state.indentSize, sortKeys: state.sortKeys })}
      inputLabel={zh ? "原始 YAML" : "Your raw YAML"}
      outputLabel={zh ? "格式化 YAML" : "Prettified YAML"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "formatted.yaml"}
      downloadMimeType="application/yaml"
      renderOptions={({ state, setState }) => (
        <div className="flex flex-wrap items-end gap-4">
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "缩进大小" : "Indent size"}</span>
            <input
              className="field !w-24"
              type="number"
              min={1}
              max={10}
              value={state.indentSize}
              onChange={(event) =>
                setState({ ...state, indentSize: Number(event.target.value) || 2 })
              }
            />
          </label>
          <label className="flex items-center gap-2 pb-3 text-sm">
            <input
              type="checkbox"
              checked={state.sortKeys}
              onChange={(event) => setState({ ...state, sortKeys: event.target.checked })}
            />
            {zh ? "排序键名" : "Sort keys"}
          </label>
        </div>
      )}
    />
  );
}
