import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { tomlToJson } from "./logic";

export default function TomlToJsonTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: 'title = "OmniTools"\nlocal = true' }}
      inputKey="input"
      transform={(state) => tomlToJson(state.input)}
      inputLabel="TOML"
      outputLabel="JSON"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.json"}
      downloadMimeType="application/json"
    />
  );
}
