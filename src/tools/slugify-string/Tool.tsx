import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { slugifyText } from "./logic";

export default function SlugifyStringTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "Hello World" }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: slugifyText(state.input) })}
      inputLabel={zh ? "输入文本" : "Input text"}
      outputLabel="Slug"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "slug.txt"}
    />
  );
}
