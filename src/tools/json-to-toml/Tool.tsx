import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { jsonToToml } from "./logic";

export default function JsonToTomlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: '{"title":"OmniTools"}' }}
      inputKey="input"
      transform={(state) => jsonToToml(state.input)}
      inputLabel="JSON"
      outputLabel="TOML"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.toml"}
    />
  );
}
