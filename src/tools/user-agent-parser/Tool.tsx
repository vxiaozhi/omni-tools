import { useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton } from "../../plugin-runtime/ui";
import { formatUserAgentSummary, parseUserAgent } from "./logic";

export default function UserAgentParserTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    value: typeof navigator === "undefined" ? "" : navigator.userAgent
  });
  const [showJson, setShowJson] = useState(false);
  const parsed = parseUserAgent(state.value);
  const sections = [
    [zh ? "浏览器" : "Browser", parsed.browser, ["name", "version"]],
    [zh ? "渲染引擎" : "Engine", parsed.engine, ["name", "version"]],
    [zh ? "操作系统" : "OS", parsed.os, ["name", "version"]],
    [zh ? "设备" : "Device", parsed.device, ["model", "type", "vendor"]],
    [zh ? "CPU" : "CPU", parsed.cpu, ["architecture"]]
  ] as const;

  return (
    <div className="space-y-5">
      <div className="panel space-y-3 p-5">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">
            {zh ? "User-Agent 字符串" : "User agent string"}
          </span>
          <textarea
            className="field min-h-28 font-mono text-xs"
            value={state.value}
            placeholder={zh ? "在这里粘贴 User-Agent…" : "Put your user-agent here…"}
            onChange={(event) => setState({ value: event.target.value })}
          />
        </label>
        <button type="button" className="button-secondary" onClick={() => setShowJson((value) => !value)}>
          {showJson ? (zh ? "显示卡片" : "Show cards") : zh ? "显示 JSON" : "Show JSON"}
        </button>
      </div>
      {showJson ? (
        <div className="panel space-y-3 p-5">
          <div className="flex justify-end">
            <CopyButton value={formatUserAgentSummary(parsed)} label={copy.copy} />
          </div>
          <pre className="overflow-auto rounded-xl bg-slate-50 p-4 font-mono text-xs">
            {formatUserAgentSummary(parsed)}
          </pre>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sections.map(([heading, values, keys]) => (
            <section key={heading} className="panel space-y-3 p-5">
              <h2 className="font-bold">{heading}</h2>
              <dl className="space-y-2 text-sm">
                {keys.map((key) => (
                  <div key={key} className="flex items-center justify-between gap-3">
                    <dt className="text-slate-500">{key}</dt>
                    <dd className="rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800">
                      {String((values as Record<string, unknown>)[key] || (zh ? "未知" : "Unknown"))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
