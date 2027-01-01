import { MarkdownMemo } from "../_shared/MarkdownMemo";
import { REGEX_MEMO } from "./logic";

export default function RegexMemoTool() {
  return <MarkdownMemo source={REGEX_MEMO} />;
}
