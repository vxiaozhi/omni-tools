import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { tomlToYaml } from "./logic";

export default function TomlToYamlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: 'title = "OmniTools"' }}
      inputKey="input"
      transform={(state) => tomlToYaml(state.input)}
      inputLabel="TOML"
      outputLabel="YAML"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.yaml"}
    />
  );
}
