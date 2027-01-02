import { AutoTool } from "../_shared/auto/AutoTool";
import messages from "./messages.json";
import { spec } from "./logic";

export default function Tool() {
  return <AutoTool spec={spec} messages={messages} />;
}
