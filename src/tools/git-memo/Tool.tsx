import { MarkdownMemo } from "../_shared/MarkdownMemo";
import { GIT_MEMO } from "./logic";

export default function GitMemoTool() {
  return <MarkdownMemo source={GIT_MEMO} />;
}
