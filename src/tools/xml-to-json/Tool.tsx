import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { xmlToJson } from "./logic";

export default function XmlToJsonTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: '<a x="1">text</a>' }}
      inputKey="input"
      transform={(state) => xmlToJson(state.input)}
      inputLabel="XML"
      outputLabel="JSON"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.json"}
      downloadMimeType="application/json"
    />
  );
}
