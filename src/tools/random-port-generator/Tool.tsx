import { useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton } from "../../plugin-runtime/ui";
import { formatPort, generatePort } from "./logic";

export default function RandomPortGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const [port, setPort] = useState(() => generatePort());
  return (
    <div className="panel mx-auto max-w-xl space-y-6 p-8 text-center">
      <p className="text-sm text-slate-500">
        {locale === "zh" ? "1024–65535 范围内的随机可用端口号" : "Random unprivileged port in the 1024–65535 range"}
      </p>
      <output className="block font-mono text-6xl font-semibold tracking-tight text-slate-900">
        {formatPort(port)}
      </output>
      <div className="flex flex-wrap justify-center gap-3">
        <CopyButton value={String(port)} label={copy.copy} />
        <button type="button" className="button-primary" onClick={() => setPort(generatePort())}>
          {locale === "zh" ? "换一个" : "Refresh"}
        </button>
      </div>
    </div>
  );
}
