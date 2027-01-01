import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { convertList, type ListOptions } from "./logic";

export default function ListConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{
        input: "one\ntwo\nthree",
        separator: ", ",
        itemPrefix: "",
        itemSuffix: "",
        listPrefix: "",
        listSuffix: "",
        trimItems: true,
        removeDuplicates: true,
        reverseList: false,
        lowercase: false,
        sort: "none" as "none" | "asc" | "desc"
      }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: convertList(state.input, state as ListOptions) })}
      inputLabel={zh ? "每行一项" : "One item per line"}
      outputLabel={copy.output}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted-list.txt"}
      renderOptions={({ state, setState }) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">{zh ? "分隔符" : "Separator"}</span>
            <input className="field" value={state.separator} onChange={(event) => setState({ ...state, separator: event.target.value })} />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">{zh ? "排序" : "Sort"}</span>
            <select className="field" value={state.sort} onChange={(event) => setState({ ...state, sort: event.target.value as "none" | "asc" | "desc" })}>
              <option value="none">{zh ? "不排序" : "None"}</option>
              <option value="asc">{zh ? "升序" : "Ascending"}</option>
              <option value="desc">{zh ? "降序" : "Descending"}</option>
            </select>
          </label>
          {[
            ["trimItems", zh ? "去除首尾空白" : "Trim items"],
            ["removeDuplicates", zh ? "去重" : "Remove duplicates"],
            ["reverseList", zh ? "反转" : "Reverse"],
            ["lowercase", zh ? "转小写" : "Lowercase"]
          ].map(([key, label]) => (
            <label key={key} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm">
              <span>{label}</span>
              <input type="checkbox" checked={Boolean(state[key as keyof typeof state])} onChange={(event) => setState({ ...state, [key]: event.target.checked })} />
            </label>
          ))}
        </div>
      )}
    />
  );
}
