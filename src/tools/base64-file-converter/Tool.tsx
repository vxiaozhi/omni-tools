import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, LoadFileButton } from "../../plugin-runtime/ui";
import { detectMimeType, extensionForMime, isValidBase64 } from "./logic";

export default function Base64FileConverterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ fileName: "file", fileExtension: "bin", base64: "" });
  const valid = isValidBase64(state.base64);
  const mime = useMemo(() => (valid ? detectMimeType(state.base64) : ""), [state.base64, valid]);
  const imagePreview = valid && mime.startsWith("image/") ? `data:${mime};base64,${state.base64}` : null;
  const downloadName = `${state.fileName || "file"}.${state.fileExtension || extensionForMime(mime)}`;
  return (
    <div className="space-y-5">
      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? "Base64 → 文件" : "Base64 to file"}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">{zh ? "文件名" : "File name"}</span>
            <input
              className="field"
              value={state.fileName}
              onChange={(event) => setState({ ...state, fileName: event.target.value })}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">{zh ? "扩展名" : "Extension"}</span>
            <input
              className="field"
              value={state.fileExtension}
              onChange={(event) => setState({ ...state, fileExtension: event.target.value })}
            />
          </label>
        </div>
        <textarea
          className="field min-h-44 font-mono text-xs"
          value={state.base64}
          placeholder={zh ? "粘贴 Base64 内容…" : "Paste Base64 content…"}
          onChange={(event) => setState({ ...state, base64: event.target.value })}
        />
        {state.base64 && !valid ? <ErrorNotice message={zh ? "Base64 格式无效。" : "Invalid Base64 string."} /> : null}
        {mime ? <p className="text-sm text-slate-600">MIME: {mime}</p> : null}
        {imagePreview ? <img src={imagePreview} alt="preview" className="max-h-80 rounded-xl object-contain" /> : null}
        <div className="flex flex-wrap gap-2">
          {valid ? <CopyButton value={state.base64} label={copy.copy} /> : null}
          {valid ? (
            <DownloadButton
              value={state.base64}
              filename={downloadName}
              label={copy.download}
              mimeType={mime || "application/octet-stream"}
              encoding="base64"
            />
          ) : null}
        </div>
      </section>
      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? "文件 → Base64" : "File to Base64"}</h2>
        <LoadFileButton
          label={zh ? "选择任意文件" : "Choose any file"}
          accept="*/*"
          mode="base64"
          onFile={(file) => {
            const parts = file.name.split(".");
            const extension = parts.length > 1 ? parts.pop() ?? extensionForMime(file.type) : extensionForMime(file.type);
            setState({ fileName: parts.join(".") || "file", fileExtension: extension, base64: file.base64 ?? "" });
          }}
        />
        {state.base64 ? <CopyButton value={state.base64} label={copy.copy} /> : null}
      </section>
    </div>
  );
}
