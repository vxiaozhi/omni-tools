import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { parseUrl } from "./logic";

export default function UrlParserTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  return (
    <SimpleTextTool
      initial={{ input: "https://me:pwd@example.com:3000/url-parser?key1=value&key2=value2#hash" }}
      inputKey="input"
      transform={(state) => {
        const parsed = parseUrl(state.input);
        if (!parsed.ok) return parsed;
        const lines = [
          `Protocol: ${parsed.value.protocol}`,
          `Username: ${parsed.value.username}`,
          `Password: ${parsed.value.password}`,
          `Hostname: ${parsed.value.hostname}`,
          `Port: ${parsed.value.port}`,
          `Path: ${parsed.value.pathname}`,
          `Search: ${parsed.value.search}`,
          `Hash: ${parsed.value.hash}`,
          ...parsed.value.params.map(([key, value]) => `Param ${key}: ${value}`)
        ];
        return { ok: true, value: lines.join("\n") };
      }}
      inputLabel="URL"
      outputLabel={copy.output}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "url-parts.txt"}
      inputType="text"
    />
  );
}
