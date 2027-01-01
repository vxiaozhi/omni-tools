import { Camera, Check, Copy, Download, FileUp } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { usePluginCapability } from "./capabilities";

export function Field({
  label,
  children,
  hint
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {hint ? <span className="block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function ErrorNotice({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
      {message}
    </p>
  );
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const capability = usePluginCapability("clipboard.write");
  const [done, setDone] = useState(false);
  const run = async () => {
    const result = await capability.request({ text: value, label });
    if (result) {
      setDone(true);
      window.setTimeout(() => setDone(false), 1500);
    }
  };
  return (
    <button type="button" className="button-secondary" disabled={capability.pending} onClick={() => void run()}>
      {done ? <Check size={16} /> : <Copy size={16} />}
      {done ? "Copied" : capability.pending ? "Awaiting host…" : label}
    </button>
  );
}

export function DownloadButton({
  value,
  filename,
  label,
  mimeType = "text/plain",
  encoding = "text"
}: {
  value: string;
  filename: string;
  label: string;
  mimeType?: string;
  encoding?: "text" | "base64";
}) {
  const capability = usePluginCapability("download.create");
  return (
    <button
      type="button"
      className="button-secondary"
      disabled={capability.pending}
      onClick={() =>
        void capability.request({
          filename,
          ...(encoding === "base64" ? { base64: value } : { text: value }),
          mimeType,
          label
        })
      }
    >
      <Download size={16} />
      {capability.pending ? "Awaiting host…" : label}
    </button>
  );
}

export function LoadFileButton({
  label,
  onText,
  onFile,
  mode = "text",
  accept = "text/plain,.json,.txt,.md"
}: {
  label: string;
  onText?: (text: string, name: string) => void;
  onFile?: (result: {
    name: string;
    type: string;
    size: number;
    text?: string;
    base64?: string;
  }) => void;
  mode?: "text" | "base64";
  accept?: string;
}) {
  const capability = usePluginCapability("file.read");
  return (
    <button
      type="button"
      className="button-secondary"
      disabled={capability.pending}
      onClick={async () => {
        const result = await capability.request({ accept, mode, label });
        if (!result) return;
        if (onFile) onFile(result);
        else if (onText) onText(result.text ?? "", result.name);
      }}
    >
      <FileUp size={16} />
      {capability.pending ? "Awaiting host…" : label}
    </button>
  );
}

export function CameraRecorderButton({
  label,
  idleLabel
}: {
  label: string;
  idleLabel?: string;
}) {
  const capability = usePluginCapability("camera.record");
  const [opened, setOpened] = useState(false);
  return (
    <button
      type="button"
      className="button-primary"
      disabled={capability.pending}
      onClick={async () => {
        const result = await capability.request({ label });
        if (result) {
          setOpened(true);
          window.setTimeout(() => setOpened(false), 2000);
        }
      }}
    >
      <Camera size={16} />
      {capability.pending ? "Host camera panel open…" : opened ? "Camera panel closed" : (idleLabel ?? label)}
    </button>
  );
}
