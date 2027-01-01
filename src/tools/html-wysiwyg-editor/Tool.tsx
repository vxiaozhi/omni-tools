import { useEffect, useRef, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { formatHtmlSource, normalizeEditorHtml } from "./logic";

const commands = [
  ["bold", "B"],
  ["italic", "I"],
  ["underline", "U"],
  ["formatBlock:h1", "H1"],
  ["formatBlock:h2", "H2"],
  ["insertUnorderedList", "• List"],
  ["insertOrderedList", "1. List"],
  ["formatBlock:blockquote", "Quote"],
  ["formatBlock:pre", "Code"],
  ["undo", "Undo"],
  ["redo", "Redo"]
] as const;

export default function HtmlWysiwygEditorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    html: "<h1>Hey!</h1><p>Welcome to this HTML WYSIWYG editor</p>"
  });
  const editorRef = useRef<HTMLDivElement>(null);
  const [formatted, setFormatted] = useState(state.html);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== state.html) {
      editorRef.current.innerHTML = state.html;
    }
  }, []);

  useEffect(() => {
    let active = true;
    void formatHtmlSource(state.html).then((next) => {
      if (active) setFormatted(next);
    });
    return () => {
      active = false;
    };
  }, [state.html]);

  const syncEditor = () => {
    const next = normalizeEditorHtml(editorRef.current?.innerHTML ?? "");
    if (next !== state.html) setState({ html: next });
  };

  const runCommand = (command: string) => {
    const [name, value] = command.split(":");
    editorRef.current?.focus();
    document.execCommand(name, false, value);
    syncEditor();
  };

  return (
    <div className="panel grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {commands.map(([command, label]) => (
            <button
              key={command}
              type="button"
              className="button-secondary !px-3 !py-1.5 text-xs"
              onMouseDown={(event) => {
                event.preventDefault();
                runCommand(command);
              }}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            className="button-secondary !px-3 !py-1.5 text-xs"
            onMouseDown={(event) => {
              event.preventDefault();
              editorRef.current?.focus();
              document.execCommand("removeFormat");
              syncEditor();
            }}
          >
            {zh ? "清除格式" : "Clear format"}
          </button>
        </div>
        <Field label={zh ? "可视化编辑" : "Visual editor"}>
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            className="min-h-72 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-7 outline-none focus:border-brand-500"
            onInput={syncEditor}
            onBlur={syncEditor}
          />
        </Field>
        <p className="text-xs text-slate-500">
          {zh ? "编辑结果只在本机浏览器沙箱中处理。" : "Edits are processed only in this local browser sandbox."}
        </p>
      </div>
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{zh ? "格式化 HTML" : "Formatted HTML"}</h2>
          <div className="flex gap-2">
            <CopyButton value={formatted} label={copy.copy} />
            <DownloadButton value={formatted} filename="document.html" mimeType="text/html" label={copy.download} />
          </div>
        </div>
        <pre className="min-h-72 overflow-auto whitespace-pre-wrap break-all rounded-2xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-6">
          {formatted}
        </pre>
      </div>
    </div>
  );
}
