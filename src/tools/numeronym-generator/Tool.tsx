import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { generateNumeronym } from "./logic";

export default function NumeronymGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "internationalization" }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: generateNumeronym(state.input) })}
      inputLabel={zh ? "单词" : "Word"}
      outputLabel={zh ? "数字缩写" : "Numeronym"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "numeronym.txt"}
      inputType="text"
      showDownload={false}
      placeholder={zh ? "输入单词，例如 internationalization" : "Enter a word, e.g. internationalization"}
    />
  );
}
