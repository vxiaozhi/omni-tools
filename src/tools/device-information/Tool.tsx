import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton, DownloadButton } from "../../plugin-runtime/ui";
import { getDeviceInformation } from "./logic";

export default function DeviceInformationTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const info = getDeviceInformation();
  const serialized = JSON.stringify(info, null, 2);
  const rows = [
    [zh ? "用户代理" : "User agent", info.userAgent],
    [zh ? "语言" : "Languages", info.languages.join(", ")],
    [zh ? "平台" : "Platform", info.platform],
    [zh ? "厂商" : "Vendor", info.vendor],
    [zh ? "CPU 核心" : "CPU cores", info.hardwareConcurrency],
    [zh ? "设备内存 (GB)" : "Device memory (GB)", info.deviceMemory ?? "N/A"],
    [zh ? "视口" : "Viewport", `${info.viewport.width} × ${info.viewport.height}`],
    [zh ? "屏幕" : "Screen", `${info.screen.width} × ${info.screen.height} (${info.screen.colorDepth}-bit)`],
    [zh ? "时区" : "Timezone", info.timezone],
    [zh ? "触点" : "Touch points", info.touchPoints]
  ];
  return (
    <div className="panel space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-bold">{copy.output}</h2>
        <div className="flex flex-wrap gap-2">
          <CopyButton value={serialized} label={copy.copy} />
          <DownloadButton value={serialized} filename="device-information.json" label={copy.download} mimeType="application/json" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={String(label)} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1 break-all font-mono text-sm">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
