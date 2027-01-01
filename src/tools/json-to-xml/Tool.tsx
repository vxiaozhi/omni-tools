import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { jsonToXml } from "./logic";

export default function JsonToXmlTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: '{"a":{"_attributes":{"x":"1"}}}' }}
      inputKey="input"
      transform={(state) => jsonToXml(state.input)}
      inputLabel="JSON"
      outputLabel="XML"
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "converted.xml"}
    />
  );
}
