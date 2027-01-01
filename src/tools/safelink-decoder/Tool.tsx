import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { decodeSafeLink } from "./logic";

export default function SafeLinkDecoderTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "" }}
      inputKey="input"
      transform={(state) => {
        try {
          return { ok: true, value: decodeSafeLink(state.input) };
        } catch (error) {
          return { ok: false, error: error instanceof Error ? error.message : "Invalid SafeLinks URL" };
        }
      }}
      inputLabel={zh ? "Outlook SafeLink URL" : "Outlook SafeLink URL"}
      outputLabel={zh ? "解码后的 URL" : "Decoded URL"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "decoded-url.txt"}
      placeholder="https://nam12.safelinks.protection.outlook.com/?url=..."
      rows={5}
    />
  );
}
