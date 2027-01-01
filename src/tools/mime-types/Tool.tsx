import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { lookupExtensions, lookupMimeType } from "./logic";

export default function MimeTypesTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ extension: "json", mime: "application/json" });
  const mime = lookupMimeType(state.extension);
  const extensions = lookupExtensions(state.mime).map((item) => `.${item}`).join(", ");
  const downloadText = `Extension: ${state.extension}\nMIME: ${mime}\n\nMIME: ${state.mime}\nExtensions: ${extensions}\n`;
  return (
    <div className="panel space-y-5 p-5">
      <div className="flex justify-end">
        <DownloadButton value={downloadText} filename="mime-types.txt" label={copy.download} />
      </div>
      <Field label={zh ? "扩展名 → MIME" : "Extension → MIME"}>
        <div className="flex flex-wrap gap-2">
          <input
            className="field min-w-0 flex-1"
            value={state.extension}
            onChange={(event) => setState({ ...state, extension: event.target.value })}
          />
          {mime ? <CopyButton value={mime} label={copy.copy} /> : null}
        </div>
      </Field>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm">
        {mime || (zh ? "未找到 MIME 类型" : "No MIME type found")}
      </div>
      <Field label={zh ? "MIME → 扩展名" : "MIME → extensions"}>
        <div className="flex flex-wrap gap-2">
          <input
            className="field min-w-0 flex-1"
            value={state.mime}
            onChange={(event) => setState({ ...state, mime: event.target.value })}
          />
          {extensions ? <CopyButton value={extensions} label={copy.copy} /> : null}
        </div>
      </Field>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm">
        {extensions || (zh ? "未找到扩展名" : "No extensions found")}
      </div>
    </div>
  );
}
