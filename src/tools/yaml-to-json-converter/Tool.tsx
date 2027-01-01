import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { yamlToJson } from "./logic";

export default function YamlToJsonTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: "name: OmniTools\nlocal: true" }}
      inputKey="input"
      transform={(state) => yamlToJson(state.input)}
      inputLabel="YAML"
      outputLabel="JSON"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.json"}
      downloadMimeType="application/json"
    />
  );
}
