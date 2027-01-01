import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { convertCases } from "./logic";

export default function CaseConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "lorem ipsum dolor sit amet" }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: convertCases(state.input) })}
      inputLabel={zh ? "输入文本" : "Input text"}
      outputLabel={zh ? "大小写格式" : "Case formats"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "case-conversions.txt"}
    />
  );
}
