import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { convertRoman } from "./logic";

export default function RomanNumeralConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ input: "1994" }}
      inputKey="input"
      transform={(state) => {
        try {
          return { ok: true, value: convertRoman(state.input) };
        } catch (error) {
          return { ok: false, error: error instanceof Error ? error.message : "Invalid input" };
        }
      }}
      inputLabel={zh ? "数字或罗马数字" : "Arabic or Roman numeral"}
      outputLabel={copy.output}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "roman-numeral.txt"}
      inputType="text"
    />
  );
}
