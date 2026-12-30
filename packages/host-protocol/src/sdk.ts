import {
  HOST_PROTOCOL_CHANNEL,
  HOST_PROTOCOL_VERSION,
  isCapabilityRequestMessage,
  isHostHelloMessage,
  isPluginId,
  isRecord,
  type Capability,
  type CapabilityPayloadMap,
  type CapabilityResultDataMap,
  type Locale,
  type PluginReadyMessage
} from "./index";

export interface PluginInitialization {
  pluginId: string;
  locale: Locale;
  initialState: Record<string, unknown>;
  capabilities: Capability[];
}

export interface PluginClient {
  readonly ready: Promise<PluginInitialization>;
  readonly initialization: PluginInitialization | null;
  setShareProvider(provider: () => Record<string, unknown>): () => void;
  requestCapability<K extends Capability>(
    capability: K,
    payload: CapabilityPayloadMap[K]
  ): Promise<CapabilityResultDataMap[K]>;
}

function randomId(bytes = 24): string {
  const data = new Uint8Array(bytes);
  crypto.getRandomValues(data);
  return [...data].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function safeClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function createPluginClient(pluginId: string): PluginClient {
  if (!isPluginId(pluginId)) throw new Error("Invalid plugin id");
  if (window.parent === window) throw new Error("Plugin must be embedded in a sandbox iframe");

  let initialized: PluginInitialization | null = null;
  let channel = "";
  let shareProvider: (() => Record<string, unknown>) | null = null;
  const pending = new Map<
    string,
    {
      resolve: (value: unknown) => void;
      reject: (reason: Error) => void;
    }
  >();

  const readyPromise = new Promise<PluginInitialization>((resolveReady, rejectReady) => {
    const timeout = window.setTimeout(() => rejectReady(new Error("Host handshake timed out")), 10_000);

    const onMessage = (event: MessageEvent<unknown>) => {
      if (event.source !== window.parent) return;
      const message = event.data;

      if (isHostHelloMessage(message) && message.pluginId === pluginId) {
        window.clearTimeout(timeout);
        initialized = {
          pluginId,
          locale: message.locale,
          initialState: message.initialState,
          capabilities: [...message.capabilities]
        };
        channel = message.channel;
        window.removeEventListener("message", onMessage);
        window.addEventListener("message", (reply) => {
          if (reply.source !== window.parent) return;
          const data = reply.data;
          if (!isRecord(data) || data.pluginId !== pluginId || data.channel !== channel) return;
          if (data.type === "capability.result" && typeof data.requestId === "string") {
            const entry = pending.get(data.requestId);
            if (!entry) return;
            pending.delete(data.requestId);
            if (data.ok) entry.resolve(data.data);
            else entry.reject(new Error(typeof data.error === "string" ? data.error : "Capability request failed"));
          }
          if (data.type === "share.request" && typeof data.requestId === "string") {
            try {
              const payload = shareProvider ? safeClone(shareProvider()) : {};
              if (!isRecord(payload)) throw new Error("Share state must be an object");
              window.parent.postMessage(
                {
                  protocol: HOST_PROTOCOL_CHANNEL,
                  version: HOST_PROTOCOL_VERSION,
                  pluginId,
                  channel,
                  type: "share.result",
                  requestId: data.requestId,
                  payload
                },
                "*"
              );
            } catch (error) {
              window.parent.postMessage(
                {
                  protocol: HOST_PROTOCOL_CHANNEL,
                  version: HOST_PROTOCOL_VERSION,
                  pluginId,
                  channel,
                  type: "share.result",
                  requestId: data.requestId,
                  error: error instanceof Error ? error.message : "Unable to create share state"
                },
                "*"
              );
            }
          }
        });
        window.parent.postMessage(
          {
            protocol: HOST_PROTOCOL_CHANNEL,
            version: HOST_PROTOCOL_VERSION,
            pluginId,
            channel,
            type: "plugin.initialized"
          },
          "*"
        );
        resolveReady(initialized);
        return;
      }
    };

    window.addEventListener("message", onMessage);
    const readyMessage: PluginReadyMessage = {
      protocol: HOST_PROTOCOL_CHANNEL,
      version: HOST_PROTOCOL_VERSION,
      pluginId,
      type: "plugin.ready"
    };
    window.parent.postMessage(readyMessage, "*");
  });

  return {
    ready: readyPromise,
    get initialization() {
      return initialized;
    },
    setShareProvider(provider) {
      shareProvider = provider;
      return () => {
        if (shareProvider === provider) shareProvider = null;
      };
    },
    requestCapability<K extends Capability>(capability: K, payload: CapabilityPayloadMap[K]) {
      if (!initialized) return Promise.reject(new Error("Plugin is not initialized"));
      if (!initialized.capabilities.includes(capability)) {
        return Promise.reject(new Error(`Capability ${capability} is not declared`));
      }
      const requestId = randomId();
      const message = {
        protocol: HOST_PROTOCOL_CHANNEL,
        version: HOST_PROTOCOL_VERSION,
        pluginId,
        channel,
        type: "capability.request",
        requestId,
        capability,
        payload
      };
      if (!isCapabilityRequestMessage(message)) {
        return Promise.reject(new Error("Invalid capability request"));
      }

      return new Promise<CapabilityResultDataMap[K]>((resolve, reject) => {
        pending.set(requestId, {
          resolve: (value) => resolve(value as CapabilityResultDataMap[K]),
          reject
        });
        window.parent.postMessage(message, "*");
        window.setTimeout(() => {
          const entry = pending.get(requestId);
          if (entry) {
            pending.delete(requestId);
            entry.reject(new Error("Capability request timed out"));
          }
        }, 5 * 60_000);
      });
    }
  };
}
