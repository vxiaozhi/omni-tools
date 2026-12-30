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
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const SAFE_MIME_TYPES = new Set([
  "text/plain",
  "application/json",
  "text/csv",
  "text/markdown",
  "application/octet-stream"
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
    if (
      typeof payload.filename !== "string" ||
      !/^[A-Za-z0-9._-]{1,160}$/.test(payload.filename) ||
      payload.filename === "." ||
      payload.filename === ".." ||
      typeof payload.text !== "string" ||
      utf8Size(payload.text) > MAX_DOWNLOAD_BYTES
    ) {
      return { ok: false, error: "Download payload is invalid or too large" };
    }
    const mimeType =
      typeof payload.mimeType === "string" && SAFE_MIME_TYPES.has(payload.mimeType)
        ? payload.mimeType
        : "text/plain";
    return {
      ok: true,
      payload: {
        filename: payload.filename,
        text: payload.text,
        mimeType,
        label
      },
      label
    };
  }

  if (capability === "file.read") {
    const accept =
      typeof payload.accept === "string" ? payload.accept.trim().slice(0, 160) : "";
    return { ok: true, payload: { accept, label }, label };
  }

  return { ok: false, error: "Unsupported capability" };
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
    if (file.size > MAX_FILE_BYTES) {
      onDecision(request, { ok: false, error: t("fileTooLarge") });
      return;
    }
    try {
      const text = await file.text();
      onDecision(request, {
        ok: true,
        data: { name: file.name, type: file.type, size: file.size, text }
      });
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
      const payload = request.payload as { filename: string; text: string; mimeType?: string };
      const blob = new Blob([payload.text], { type: payload.mimeType ?? "text/plain" });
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
        data: { filename: payload.filename, bytes: utf8Size(payload.text) }
      });
    } catch {
      onDecision(request, { ok: false, error: t("downloadFailed") });
    }
  };

  return (
    <section className="mt-4 space-y-3" aria-live="polite">
      {requests.map((request) => {
        const payload = request.payload as Record<string, unknown>;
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
                    {utf8Size(String(payload.text ?? "")).toLocaleString()} bytes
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
