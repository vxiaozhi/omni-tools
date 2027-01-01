import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { generateBasicAuth } from "./logic";

export default function BasicAuthGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ username: "aladdin", password: "opensesame" });
  const output = generateBasicAuth(state.username, state.password);
  return (
    <div className="panel space-y-4 p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label={zh ? "用户名" : "Username"}>
          <input className="field" value={state.username} onChange={(event) => setState({ ...state, username: event.target.value })} />
        </Field>
        <Field label={zh ? "密码" : "Password"}>
          <input className="field" value={state.password} onChange={(event) => setState({ ...state, password: event.target.value })} />
        </Field>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold">{copy.output}</h2>
        <div className="flex flex-wrap gap-2">
          <CopyButton value={output} label={copy.copy} />
          <DownloadButton value={output} filename="basic-auth.txt" label={copy.download} />
        </div>
      </div>
      <pre className="overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-4 font-mono text-sm">{output}</pre>
    </div>
  );
}
