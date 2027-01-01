import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { textToNato } from "./logic";

export default function TextToNatoAlphabetTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "" }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: textToNato(state.input) })}
      inputLabel={zh ? "输入文本" : "Input text"}
      outputLabel={zh ? "NATO 音标" : "NATO alphabet"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "nato-alphabet.txt"}
    />
  );
}
