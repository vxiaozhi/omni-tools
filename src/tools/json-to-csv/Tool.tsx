import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { jsonToCsv } from "./logic";

export default function JsonToCsvTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: '[\n  { "name": "Ada", "language": "TypeScript" },\n  { "name": "Lin", "language": "Go" }\n]' }}
      inputKey="input"
      transform={(state) => jsonToCsv(state.input)}
      inputLabel={zh ? "原始 JSON" : "Your raw JSON"}
      outputLabel={zh ? "CSV 结果" : "CSV version of your JSON"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "data.csv"}
      downloadMimeType="text/csv"
    />
  );
}
