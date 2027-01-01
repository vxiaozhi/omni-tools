import {
  HOST_PROTOCOL_CHANNEL,
  HOST_PROTOCOL_VERSION,
  isCapabilityRequestMessage,
  isPluginReadyMessage,
  isRecord,
  SHARE_STATE_SCHEMA_VERSION,
  type Capability,
  type CapabilityPayloadMap,
  type HostHelloMessage
} from "@omnitools/host-protocol";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import type { CatalogPlugin, Locale } from "@omnitools/host-protocol";
import { useI18n } from "./i18n";
import { canonicalUrl, encodeShareState } from "./runtime";

const MAX_CLIPBOARD_BYTES = 256 * 1024;
const MAX_DOWNLOAD_BYTES = 5 * 1024 * 1024;
const MAX_BASE64_DOWNLOAD_BYTES = 10 * 1024 * 1024;
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const MAX_BINARY_FILE_BYTES = 10 * 1024 * 1024;
const MAX_CAMERA_RECORDING_MS = 5 * 60 * 1000;
const MAX_CAMERA_RECORDING_BYTES = 25 * 1024 * 1024;
const MAX_CAMERA_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_CAMERA_CAPTURE_EDGE = 1920;
const MAX_CAMERA_CLIPS = 8;
const SAFE_MIME_TYPES = new Set([
  "text/plain",
  "application/json",
  "text/csv",
  "text/markdown",
  "application/octet-stream",
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/svg+xml",
  "video/webm"
]);

interface PendingCapability {
  requestId: string;
  capability: Capability;
  payload: unknown;
  label: string;
}

interface PendingShare {
  resolve: (payload: Record<string, unknown>) => void;
  reject: (error: Error) => void;
}

export interface SandboxHandle {
  generateShareState: () => Promise<string>;
  isReady: () => boolean;
}

function randomChannel(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function randomRequestId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function utf8Size(value: string): number {
  return new TextEncoder().encode(value).byteLength;
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let index = 0; index < bytes.length; index += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
  }
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

function isValidBase64(value: string): boolean {
  const compact = value.replace(/\s+/g, "");
  return (
    compact.length % 4 !== 1 &&
    /^[A-Za-z0-9+/]*={0,2}$/.test(compact) &&
    compact.length <= Math.ceil((MAX_BASE64_DOWNLOAD_BYTES * 4) / 3) + 4
  );
}

function validateCapabilityPayload(
  capability: Capability,
  payload: unknown
): { ok: true; payload: CapabilityPayloadMap[Capability]; label: string } | { ok: false; error: string } {
  if (!isRecord(payload)) return { ok: false, error: "Capability payload must be an object" };
  const label =
    typeof payload.label === "string" && payload.label.trim().slice(0, 120)
      ? payload.label.trim().slice(0, 120)
      : "";

  if (capability === "clipboard.write") {
    if (typeof payload.text !== "string" || utf8Size(payload.text) > MAX_CLIPBOARD_BYTES) {
      return { ok: false, error: "Clipboard payload is invalid or too large" };
    }
    return { ok: true, payload: { text: payload.text, label }, label };
  }

  if (capability === "download.create") {
    const hasText = typeof payload.text === "string";
    const hasBase64 = typeof payload.base64 === "string";
    if (
      typeof payload.filename !== "string" ||
      !/^[A-Za-z0-9._-]{1,160}$/.test(payload.filename) ||
      payload.filename === "." ||
      payload.filename === ".." ||
      hasText === hasBase64 ||
      (hasText && utf8Size(payload.text as string) > MAX_DOWNLOAD_BYTES) ||
      (hasBase64 && !isValidBase64(payload.base64 as string))
    ) {
      return { ok: false, error: "Download payload is invalid or too large" };
    }
    const mimeType =
      typeof payload.mimeType === "string" && SAFE_MIME_TYPES.has(payload.mimeType)
        ? payload.mimeType
        : "text/plain";
    const validated: { filename: string; text?: string; base64?: string; mimeType: string; label: string } = {
      filename: payload.filename,
      mimeType,
      label
    };
    if (hasText) validated.text = payload.text as string;
    else validated.base64 = payload.base64 as string;
    return {
      ok: true,
      payload: validated,
      label
    };
  }

  if (capability === "file.read") {
    const accept =
      typeof payload.accept === "string" ? payload.accept.trim().slice(0, 160) : "";
    const mode = payload.mode === "base64" ? "base64" : "text";
    return { ok: true, payload: { accept, mode, label }, label };
  }

  if (capability === "camera.record") {
    return { ok: true, payload: { label }, label };
  }

  return { ok: false, error: "Unsupported capability" };
}

function CameraRecorderPanel({
  request,
  onDecision
}: {
  request: PendingCapability;
  onDecision: (
    request: PendingCapability,
    result: { ok: true; data: unknown } | { ok: false; error: string }
  ) => void;
}) {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordingBytesRef = useRef(0);
  const recordingTimerRef = useRef<number | null>(null);
  const clipUrlsRef = useRef<string[]>([]);
  const [state, setState] = useState<
    "idle" | "requesting" | "ready" | "recording" | "paused" | "error"
  >("idle");
  const [error, setError] = useState("");
  const [clips, setClips] = useState<Array<{ kind: "image" | "video"; url: string; name: string }>>([]);

  const clearRecordingTimer = () => {
    if (recordingTimerRef.current !== null) {
      window.clearTimeout(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  };

  const prependClip = (clip: { kind: "image" | "video"; url: string; name: string }) => {
    setClips((current) => {
      const next = [clip, ...current];
      for (const removed of next.slice(MAX_CAMERA_CLIPS)) {
        if (removed.url.startsWith("blob:")) URL.revokeObjectURL(removed.url);
      }
      return next.slice(0, MAX_CAMERA_CLIPS);
    });
  };

  const release = () => {
    clearRecordingTimer();
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.onstop = null;
      recorderRef.current.stop();
    }
    recorderRef.current = null;
    chunksRef.current = [];
    recordingBytesRef.current = 0;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  useEffect(
    () => () => {
      release();
      clipUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    []
  );

  useEffect(() => {
    if (
      (state === "ready" || state === "recording" || state === "paused") &&
      videoRef.current &&
      streamRef.current
    ) {
      videoRef.current.srcObject = streamRef.current;
      void videoRef.current.play().catch(() => undefined);
    }
  }, [state]);

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError(t("cameraUnsupported"));
      setState("error");
      return;
    }
    setError("");
    setState("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      setState("ready");
    } catch {
      setError(t("cameraPermissionDenied"));
      setState("error");
    }
  };

  const startRecording = () => {
    const stream = streamRef.current;
    if (!stream || typeof MediaRecorder === "undefined") {
      setError(t("cameraUnsupported"));
      return;
    }
    try {
      const mimeType = MediaRecorder.isTypeSupported("video/webm") ? "video/webm" : "";
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      chunksRef.current = [];
      recordingBytesRef.current = 0;
      recorder.ondataavailable = (event) => {
        if (event.data.size <= 0) return;
        if (recordingBytesRef.current + event.data.size > MAX_CAMERA_RECORDING_BYTES) {
          setError(t("cameraRecordingLimitReached"));
          if (recorder.state !== "inactive") recorder.stop();
          return;
        }
        recordingBytesRef.current += event.data.size;
        chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        clearRecordingTimer();
        if (recorderRef.current === recorder) recorderRef.current = null;
        const chunks = chunksRef.current;
        chunksRef.current = [];
        recordingBytesRef.current = 0;
        if (chunks.length === 0) {
          setState("ready");
          return;
        }
        const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
        if (blob.size > MAX_CAMERA_RECORDING_BYTES) {
          setError(t("cameraRecordingLimitReached"));
          setState("ready");
          return;
        }
        const url = URL.createObjectURL(blob);
        clipUrlsRef.current.push(url);
        prependClip(
          { kind: "video" as const, url, name: `camera-${Date.now()}.webm` },
        );
        setState("ready");
      };
      recorder.start();
      recorderRef.current = recorder;
      clearRecordingTimer();
      recordingTimerRef.current = window.setTimeout(() => {
        if (recorder.state !== "inactive") {
          setError(t("cameraRecordingLimitReached"));
          recorder.stop();
        }
      }, MAX_CAMERA_RECORDING_MS);
      setError("");
      setState("recording");
    } catch {
      setError(t("cameraRecordFailed"));
      setState("ready");
    }
  };

  const stopRecording = () => {
    clearRecordingTimer();
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    recorderRef.current = null;
    setState("ready");
  };

  const pauseRecording = () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.pause();
      setState("paused");
    }
  };

  const resumeRecording = () => {
    if (recorderRef.current?.state === "paused") {
      recorderRef.current.resume();
      setState("recording");
    }
  };

  const takeScreenshot = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;
    const scale = Math.min(1, MAX_CAMERA_CAPTURE_EDGE / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL("image/png");
    if (url.length > Math.ceil((MAX_CAMERA_IMAGE_BYTES * 4) / 3)) {
      setError(t("cameraCaptureTooLarge"));
      return;
    }
    prependClip(
      { kind: "image" as const, url, name: `screenshot-${Date.now()}.png` },
    );
  };

  const downloadClip = (clip: { url: string; name: string }) => {
    const anchor = document.createElement("a");
    anchor.href = clip.url;
    anchor.download = clip.name;
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const removeClip = (index: number) => {
    setClips((current) => {
      const clip = current[index];
      if (clip?.url.startsWith("blob:")) URL.revokeObjectURL(clip.url);
      return current.filter((_, itemIndex) => itemIndex !== index);
    });
  };

  const finish = (approved: boolean) => {
    release();
    clipUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    clipUrlsRef.current = [];
    if (approved) {
      onDecision(request, { ok: true, data: { closed: true } });
    } else {
      onDecision(request, { ok: false, error: t("capabilityDenied") });
    }
  };

  const active = state === "ready" || state === "recording" || state === "paused";

  return (
    <div
      className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm"
      data-capability-tray="camera.record"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-bold">{request.label || t("cameraRecorderTitle")}</p>
          <p className="mt-1 text-amber-900">{t("cameraRecorderHint")}</p>
        </div>
        <button
          type="button"
          className="button-secondary !border-amber-300 !bg-white !text-amber-900"
          onClick={() => finish(false)}
        >
          {t("deny")}
        </button>
      </div>

      {error ? (
        <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-rose-700">
          {error}
        </p>
      ) : null}

      {state === "idle" || state === "error" ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="button-primary !bg-amber-600 !text-white hover:!bg-amber-700"
            onClick={() => void startCamera()}
          >
            {t("allowCamera")}
          </button>
        </div>
      ) : null}

      {state === "requesting" ? <p className="mt-3 text-amber-900">{t("requestingCamera")}</p> : null}

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        controls
        className={`mt-3 w-full rounded-xl bg-black ${active ? "block" : "hidden"}`}
      />

      {active ? (
        <div className="mt-3 flex flex-wrap gap-2">
          {state === "ready" ? (
            <button
              type="button"
              className="button-primary !bg-amber-600 !text-white hover:!bg-amber-700"
              onClick={startRecording}
            >
              {t("cameraStartRecording")}
            </button>
          ) : null}
          {state === "recording" ? (
            <button type="button" className="button-secondary" onClick={pauseRecording}>
              {t("cameraPause")}
            </button>
          ) : null}
          {state === "paused" ? (
            <button type="button" className="button-secondary" onClick={resumeRecording}>
              {t("cameraResume")}
            </button>
          ) : null}
          {state === "recording" || state === "paused" ? (
            <button type="button" className="button-secondary" onClick={stopRecording}>
              {t("cameraStop")}
            </button>
          ) : null}
          <button type="button" className="button-secondary" onClick={takeScreenshot}>
            {t("cameraScreenshot")}
          </button>
          <button type="button" className="button-secondary" onClick={() => finish(true)}>
            {t("cameraClose")}
          </button>
        </div>
      ) : null}

      {clips.length ? (
        <div className="mt-4 space-y-2">
          <p className="font-semibold">{t("cameraRecordings")}</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {clips.map((clip, index) => (
              <div key={`${clip.url}-${index}`} className="rounded-xl bg-white p-3 shadow-sm">
                {clip.kind === "image" ? (
                  <img src={clip.url} alt={clip.name} className="max-h-48 w-full rounded-lg object-contain" />
                ) : (
                  <video src={clip.url} controls className="max-h-48 w-full rounded-lg bg-black" />
                )}
                <div className="mt-2 flex gap-2">
                  <button type="button" className="button-secondary !px-2 !py-1" onClick={() => downloadClip(clip)}>
                    {t("cameraDownload")}
                  </button>
                  <button type="button" className="button-secondary !px-2 !py-1" onClick={() => removeClip(index)}>
                    {t("cameraDelete")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function CapabilityTray({
  requests,
  onDecision
}: {
  requests: PendingCapability[];
  onDecision: (
    request: PendingCapability,
    result:
      | { ok: true; data: unknown }
      | { ok: false; error: string }
  ) => void;
}) {
  const { t } = useI18n();
  if (!requests.length) return null;

  const decideFile = async (request: PendingCapability, file: File | null) => {
    if (!file) return;
    const payload = request.payload as { mode?: "text" | "base64" };
    const binary = payload.mode === "base64";
    if (file.size > (binary ? MAX_BINARY_FILE_BYTES : MAX_FILE_BYTES)) {
      onDecision(request, {
        ok: false,
        error: t(binary ? "binaryFileTooLarge" : "fileTooLarge")
      });
      return;
    }
    try {
      if (binary) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        onDecision(request, {
          ok: true,
          data: { name: file.name, type: file.type, size: file.size, base64: bytesToBase64(bytes) }
        });
      } else {
        const text = await file.text();
        onDecision(request, {
          ok: true,
          data: { name: file.name, type: file.type, size: file.size, text }
        });
      }
    } catch {
      onDecision(request, { ok: false, error: "Unable to read the selected file" });
    }
  };

  const decideClipboard = async (request: PendingCapability) => {
    const payload = request.payload as { text: string };
    try {
      await navigator.clipboard.writeText(payload.text);
      onDecision(request, { ok: true, data: { copied: true } });
    } catch {
      onDecision(request, { ok: false, error: t("copyFailed") });
    }
  };

  const decideDownload = (request: PendingCapability) => {
    try {
      const payload = request.payload as {
        filename: string;
        text?: string;
        base64?: string;
        mimeType?: string;
      };
      const bytes = payload.base64 !== undefined ? base64ToBytes(payload.base64) : null;
      const blob = bytes
        ? new Blob(
            [bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer],
            { type: payload.mimeType ?? "application/octet-stream" }
          )
        : new Blob([payload.text ?? ""], { type: payload.mimeType ?? "text/plain" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = payload.filename;
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      onDecision(request, {
        ok: true,
        data: {
          filename: payload.filename,
          bytes: bytes ? bytes.byteLength : utf8Size(payload.text ?? "")
        }
      });
    } catch {
      onDecision(request, { ok: false, error: t("downloadFailed") });
    }
  };

  return (
    <section className="mt-4 space-y-3" aria-live="polite">
      {requests.map((request) => {
        if (request.capability === "camera.record") {
          return (
            <CameraRecorderPanel
              key={request.requestId}
              request={request}
              onDecision={onDecision}
            />
          );
        }
        const payload = request.payload as Record<string, unknown>;
        const downloadBytes =
          typeof payload.base64 === "string"
            ? Math.floor(payload.base64.length * 3 / 4)
            : utf8Size(String(payload.text ?? ""));
        return (
          <div
            key={request.requestId}
            className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm"
            data-capability-tray={request.capability}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-bold">{request.label || t("capabilityTitle")}</p>
                <p className="mt-1 text-amber-900">
                  {request.capability === "clipboard.write"
                    ? t("capabilityCopy")
                    : request.capability === "download.create"
                      ? t("capabilityDownload")
                      : t("capabilityFile")}
                </p>
                {request.capability === "clipboard.write" ? (
                  <details className="mt-2">
                    <summary className="cursor-pointer font-semibold">Preview · {String(payload.text ?? "").length} chars</summary>
                    <pre className="mt-2 max-h-32 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-white/70 p-2 font-mono text-xs">
                      {String(payload.text ?? "").slice(0, 2000)}
                    </pre>
                  </details>
                ) : null}
                {request.capability === "download.create" ? (
                  <p className="mt-2 font-mono text-xs">
                    {String(payload.filename ?? "download.txt")} ·{" "}
                    {downloadBytes.toLocaleString()} bytes
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                className="button-secondary !border-amber-300 !bg-white !text-amber-900"
                onClick={() => onDecision(request, { ok: false, error: t("capabilityDenied") })}
              >
                {t("deny")}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {request.capability === "clipboard.write" ? (
                <button
                  type="button"
                  className="button-primary !bg-amber-600 !text-white hover:!bg-amber-700"
                  onClick={() => void decideClipboard(request)}
                >
                  {t("allowCopy")}
                </button>
              ) : null}
              {request.capability === "download.create" ? (
                <button
                  type="button"
                  className="button-primary !bg-amber-600 !text-white hover:!bg-amber-700"
                  onClick={() => decideDownload(request)}
                >
                  {t("allowDownload")}
                </button>
              ) : null}
              {request.capability === "file.read" ? (
                <label className="button-primary cursor-pointer !bg-amber-600 !text-white hover:!bg-amber-700">
                  {t("chooseFile")}
                  <input
                    className="sr-only"
                    type="file"
                    accept={typeof payload.accept === "string" ? payload.accept : undefined}
                    onChange={(event) => void decideFile(request, event.target.files?.[0] ?? null)}
                  />
                </label>
              ) : null}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export const SandboxFrame = forwardRef<
  SandboxHandle,
  {
    plugin: CatalogPlugin;
    locale: Locale;
    initialState: Record<string, unknown>;
    canonicalPath: string;
  }
>(function SandboxFrame({ plugin, locale, initialState, canonicalPath }, ref) {
  const { t } = useI18n();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const channelRef = useRef(randomChannel());
  const readyRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [frameSrc, setFrameSrc] = useState<string | null>(null);
  const [pendingCapabilities, setPendingCapabilities] = useState<PendingCapability[]>([]);
  const pendingCapabilitiesRef = useRef<PendingCapability[]>([]);
  const pendingShareRef = useRef(new Map<string, PendingShare>());
  const localeRef = useRef(locale);
  const initialStateRef = useRef(initialState);
  localeRef.current = locale;
  initialStateRef.current = initialState;

  const capabilities = useMemo(() => plugin.capabilities, [plugin.capabilities]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    setFrameSrc(`/plugins/${plugin.pluginId}/index.html`);

    const post = (message: unknown) => {
      iframe.contentWindow?.postMessage(message, "*");
    };

    const respond = (
      requestId: string,
      ok: boolean,
      data?: unknown,
      error?: string
    ) => {
      post({
        protocol: HOST_PROTOCOL_CHANNEL,
        version: HOST_PROTOCOL_VERSION,
        pluginId: plugin.pluginId,
        channel: channelRef.current,
        type: "capability.result",
        requestId,
        ok,
        data,
        error
      });
    };

    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== iframe.contentWindow) return;
      const message = event.data;

      if (isPluginReadyMessage(message) && message.pluginId === plugin.pluginId) {
        const hello: HostHelloMessage = {
          protocol: HOST_PROTOCOL_CHANNEL,
          version: HOST_PROTOCOL_VERSION,
          pluginId: plugin.pluginId,
          type: "host.hello",
          channel: channelRef.current,
          locale: localeRef.current,
          initialState: initialStateRef.current,
          capabilities: [...capabilities]
        };
        post(hello);
        return;
      }

      if (
        !isRecord(message) ||
        message.protocol !== HOST_PROTOCOL_CHANNEL ||
        message.pluginId !== plugin.pluginId ||
        message.channel !== channelRef.current
      ) {
        return;
      }

      if (message.type === "plugin.initialized") {
        readyRef.current = true;
        setReady(true);
        return;
      }

      if (isCapabilityRequestMessage(message)) {
        if (!readyRef.current) {
          respond(message.requestId, false, undefined, "Plugin handshake is incomplete");
          return;
        }
        if (!capabilities.includes(message.capability)) {
          respond(message.requestId, false, undefined, "Capability is not declared in the manifest");
          return;
        }
        const validated = validateCapabilityPayload(message.capability, message.payload);
        if (!validated.ok) {
          respond(message.requestId, false, undefined, validated.error);
          return;
        }
        const current = pendingCapabilitiesRef.current;
        if (
          current.length >= 3 ||
          current.some((item) => item.requestId === message.requestId)
        ) {
          respond(message.requestId, false, undefined, "Too many pending capability requests");
          return;
        }
        const next = [
          ...current,
          {
            requestId: message.requestId,
            capability: message.capability,
            payload: validated.payload,
            label: validated.label
          }
        ];
        pendingCapabilitiesRef.current = next;
        setPendingCapabilities(next);
        return;
      }

      if (message.type === "share.result" && typeof message.requestId === "string") {
        const pending = pendingShareRef.current.get(message.requestId);
        if (!pending) return;
        pendingShareRef.current.delete(message.requestId);
        if (message.error || !isRecord(message.payload)) {
          pending.reject(
            new Error(
              typeof message.error === "string" ? message.error : "Plugin returned invalid share state"
            )
          );
        } else {
          pending.resolve(message.payload);
        }
      }
    };

    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      for (const pending of pendingShareRef.current.values()) {
        pending.reject(new Error("Tool sandbox closed"));
      }
      pendingShareRef.current.clear();
    };
  }, [capabilities, plugin.pluginId]);

  const settleCapability = (
    request: PendingCapability,
    result: { ok: true; data: unknown } | { ok: false; error: string }
  ) => {
    const next = pendingCapabilitiesRef.current.filter(
      (item) => item.requestId !== request.requestId
    );
    pendingCapabilitiesRef.current = next;
    setPendingCapabilities(next);
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        {
          protocol: HOST_PROTOCOL_CHANNEL,
          version: HOST_PROTOCOL_VERSION,
          pluginId: plugin.pluginId,
          channel: channelRef.current,
          type: "capability.result",
          requestId: request.requestId,
          ok: result.ok,
          data: result.ok ? result.data : undefined,
          error: result.ok ? undefined : result.error
        },
        "*"
      );
    }
  };

  useImperativeHandle(
    ref,
    () => ({
      isReady: () => readyRef.current,
      generateShareState() {
        if (!readyRef.current || !iframeRef.current?.contentWindow) {
          return Promise.reject(new Error("The tool sandbox is not ready"));
        }
        const requestId = randomRequestId();
        return new Promise<string>((resolve, reject) => {
          const timer = window.setTimeout(() => {
            pendingShareRef.current.delete(requestId);
            reject(new Error("Timed out waiting for the tool state"));
          }, 10_000);
          pendingShareRef.current.set(requestId, {
            resolve: (payload) => {
              window.clearTimeout(timer);
              try {
                const encoded = encodeShareState({
                  schemaVersion: SHARE_STATE_SCHEMA_VERSION,
                  pluginId: plugin.pluginId,
                  payload
                });
                const relative = `${canonicalPath}#state=${encoded}`;
                window.history.replaceState(null, "", relative);
                resolve(canonicalUrl(relative));
              } catch (error) {
                reject(error instanceof Error ? error : new Error("Unable to encode share state"));
              }
            },
            reject: (error) => {
              window.clearTimeout(timer);
              reject(error);
            }
          });
          iframeRef.current?.contentWindow?.postMessage(
            {
              protocol: HOST_PROTOCOL_CHANNEL,
              version: HOST_PROTOCOL_VERSION,
              pluginId: plugin.pluginId,
              channel: channelRef.current,
              type: "share.request",
              requestId
            },
            "*"
          );
        });
      }
    }),
    [canonicalPath, plugin.pluginId]
  );

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
        <iframe
          ref={iframeRef}
          className="block min-h-[540px] w-full border-0 bg-white"
          title={`${plugin.i18n[locale].name} · ${t("toolSandboxTitle")}`}
          sandbox="allow-scripts"
          allow=""
          referrerPolicy="no-referrer"
          src={frameSrc ?? undefined}
          data-omnitools-plugin-frame={plugin.pluginId}
        />
      </div>
      {!ready ? (
        <p className="mt-2 text-xs text-slate-500" aria-live="polite">
          {t("loading")}
        </p>
      ) : null}
      <CapabilityTray requests={pendingCapabilities} onDecision={settleCapability} />
    </>
  );
});
