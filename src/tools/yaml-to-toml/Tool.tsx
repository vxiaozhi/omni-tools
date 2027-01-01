import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { yamlToToml } from "./logic";

export default function YamlToTomlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: "title: OmniTools\nlocal: true" }}
      inputKey="input"
      transform={(state) => yamlToToml(state.input)}
      inputLabel="YAML"
      outputLabel="TOML"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.toml"}
    />
  );
}
