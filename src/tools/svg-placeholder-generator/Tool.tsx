import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { generateSvgPlaceholder, svgToDataUrl, utf8ToBase64 } from "./logic";

export default function SvgPlaceholderGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    width: 600,
    height: 350,
    fontSize: 26,
    background: "#cccccc",
    foreground: "#333333",
    useExactSize: true,
    customText: ""
  });
  const svg = generateSvgPlaceholder(state);
  const base64 = svgToDataUrl(svg);
  const numericField = (key: "width" | "height" | "fontSize", label: string) => (
    <Field label={label}>
      <input
        className="field"
        type="number"
        min={1}
        max={key === "fontSize" ? 1000 : 10000}
        value={state[key]}
        onChange={(event) => setState({ ...state, [key]: Number(event.target.value) })}
      />
    </Field>
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="panel space-y-4 p-5">
        <div className="grid grid-cols-2 gap-3">
          {numericField("width", zh ? "宽度（px）" : "Width (px)")}
          {numericField("height", zh ? "高度（px）" : "Height (px)")}
          {numericField("fontSize", zh ? "字号" : "Font size")}
          <Field label={zh ? "自定义文字" : "Custom text"}>
            <input
              className="field"
              value={state.customText}
              placeholder={`${state.width}x${state.height}`}
              onChange={(event) => setState({ ...state, customText: event.target.value })}
            />
          </Field>
          <Field label={zh ? "背景色" : "Background"}>
            <input
              type="color"
              className="field h-12 p-1"
              value={state.background}
              onChange={(event) => setState({ ...state, background: event.target.value })}
            />
          </Field>
          <Field label={zh ? "文字颜色" : "Text color"}>
            <input
              type="color"
              className="field h-12 p-1"
              value={state.foreground}
              onChange={(event) => setState({ ...state, foreground: event.target.value })}
            />
          </Field>
        </div>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={state.useExactSize}
            onChange={(event) => setState({ ...state, useExactSize: event.target.checked })}
          />
          {zh ? "使用精确尺寸属性" : "Use exact size attributes"}
        </label>
        <div className="flex flex-wrap gap-2">
          <CopyButton value={svg} label={zh ? "复制 SVG" : "Copy SVG"} />
          <CopyButton value={base64} label={zh ? "复制 Base64" : "Copy Base64"} />
          <DownloadButton value={utf8ToBase64(svg)} filename="placeholder.svg" mimeType="image/svg+xml" encoding="base64" label={copy.download} />
        </div>
        <div className="space-y-2">
          <h2 className="font-bold">{zh ? "SVG 源码" : "SVG source"}</h2>
          <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-3 font-mono text-xs">
            {svg}
          </pre>
        </div>
      </div>
      <div className="panel flex min-h-80 items-center justify-center overflow-hidden p-5">
        <img src={base64} alt="SVG placeholder preview" className="max-h-full max-w-full rounded-lg shadow" />
      </div>
    </div>
  );
}
