import ImageTool from "../_shared/auto/ImageTool";
import messages from "./messages.json";
import { spec } from "./logic";

export default function Tool() {
  return <ImageTool spec={spec} messages={messages} />;
}
