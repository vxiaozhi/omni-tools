import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { normalizeEmailList } from "./logic";

export default function EmailNormalizerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "User.Name+tag@gmail.com\nuser.name@example.com" }}
      inputKey="input"
      transform={(state) => ({ ok: true, value: normalizeEmailList(state.input) })}
      inputLabel={zh ? "待规范化的邮箱（每行一个）" : "Raw emails to normalize (one per line)"}
      outputLabel={zh ? "规范化后的邮箱" : "Normalized emails"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "normalized-emails.txt"}
      rows={8}
    />
  );
}
