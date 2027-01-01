import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { binaryToText, textToBinary } from "./logic";

export default function TextToBinaryTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "", mode: "encode" as "encode" | "decode" }}
      inputKey="input"
      transform={(state) => {
        try {
          return {
            ok: true,
            value: state.mode === "encode" ? textToBinary(state.input) : binaryToText(state.input)
          };
        } catch (error) {
          return { ok: false, error: error instanceof Error ? error.message : "Invalid binary" };
        }
      }}
      inputLabel={zh ? "输入" : "Input"}
      outputLabel={zh ? "结果" : "Result"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "text-binary.txt"}
      renderOptions={({ state, setState }) => (
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "模式" : "Mode"}</span>
          <select
            className="field"
            value={state.mode}
            onChange={(event) => setState({ ...state, mode: event.target.value as "encode" | "decode" })}
          >
            <option value="encode">{zh ? "文本 → 二进制" : "Text → Binary"}</option>
            <option value="decode">{zh ? "二进制 → 文本" : "Binary → Text"}</option>
          </select>
        </label>
      )}
    />
  );
}
