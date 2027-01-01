import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { decodeJwt } from "./logic";

export default function JwtParserTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "" }}
      inputKey="input"
      transform={(state) => decodeJwt(state.input.trim())}
      inputLabel="JWT"
      outputLabel={zh ? "Header 与 Payload（不验证签名）" : "Header & payload (signature is not verified)"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "jwt.json"}
      placeholder="eyJhbGciOi..."
    />
  );
}
