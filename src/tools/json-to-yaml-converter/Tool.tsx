import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { jsonToYaml } from "./logic";

export default function JsonToYamlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: '{"name":"OmniTools","local":true}' }}
      inputKey="input"
      transform={(state) => jsonToYaml(state.input)}
      inputLabel="JSON"
      outputLabel="YAML"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.yaml"}
    />
  );
}
