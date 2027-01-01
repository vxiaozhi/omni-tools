import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { minifyJson } from "./logic";

export default function JsonMinifyTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: '{\n  "hello": [\n    "world"\n  ]\n}' }}
      inputKey="input"
      transform={(state) => minifyJson(state.input)}
      inputLabel={zh ? "原始 JSON" : "Your raw JSON"}
      outputLabel={zh ? "压缩后的 JSON" : "Minified JSON"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "minified.json"}
      placeholder={zh ? "粘贴 JSON…" : "Paste your raw JSON here…"}
    />
  );
}
