export const HOST_PROTOCOL_CHANNEL = "omnitools-host" as const;
export const HOST_PROTOCOL_VERSION = "1.1.0" as const;
export const HOST_PROTOCOL_MAJOR = 1 as const;
export const PLUGIN_MANIFEST_SCHEMA_VERSION = 1 as const;
export const SHARE_STATE_SCHEMA_VERSION = 1 as const;
export const HOST_READY_EVENT = "omnitools:host-ready" as const;
export const SLOT_READY_EVENT = "omnitools:slot-ready" as const;
export const SLOT_CLEARED_EVENT = "omnitools:slot-cleared" as const;

export const HOST_SLOTS = [
  "header-actions",
  "tool-actions",
  "footer-community"
] as const;

export const CAPABILITIES = [
  "file.read",
  "clipboard.write",
  "download.create",
  "camera.record"
] as const;

export const HOSTABLE_LOCALES = ["en", "zh"] as const;

export type Locale = (typeof HOSTABLE_LOCALES)[number];
export type HostSlot = (typeof HOST_SLOTS)[number];
export type Capability = (typeof CAPABILITIES)[number];

export interface LocalizedPluginCopy {
  name: string;
  description: string;
  help: string;
}

export interface SeoCopy {
  title: string;
  description: string;
  keywords?: string[];
}

export interface PluginManifest {
  schemaVersion: typeof PLUGIN_MANIFEST_SCHEMA_VERSION;
  hostProtocol: string;
  pluginId: string;
  version: string;
  entry: string;
  category: string;
  tags: string[];
  icon: string;
  featured: boolean;
  sortOrder: number;
  capabilities: Capability[];
  i18n: Record<Locale, LocalizedPluginCopy>;
  seo?: Partial<Record<Locale, SeoCopy>>;
}

export interface CatalogPlugin {
  pluginId: string;
  version: string;
  category: string;
  tags: string[];
  icon: string;
  featured: boolean;
  sortOrder: number;
  capabilities: Capability[];
  i18n: Record<Locale, LocalizedPluginCopy>;
  seo?: Partial<Record<Locale, SeoCopy>>;
}

export interface ShareStateEnvelope {
  schemaVersion: typeof SHARE_STATE_SCHEMA_VERSION;
  pluginId: string;
  payload: Record<string, unknown>;
}

export interface CapabilityPayloadMap {
  "file.read": {
    accept?: string;
    mode?: "text" | "base64";
    label?: string;
  };
  "clipboard.write": {
    text: string;
    label?: string;
  };
  "download.create": {
    filename: string;
    text?: string;
    base64?: string;
    mimeType?: string;
    label?: string;
  };
  "camera.record": {
    label?: string;
  };
}

export type CapabilityRequest<K extends Capability = Capability> = {
  [P in K]: {
    capability: P;
    payload: CapabilityPayloadMap[P];
  };
}[K];

export interface CapabilityResultDataMap {
  "file.read": {
    name: string;
    type: string;
    size: number;
    text?: string;
    base64?: string;
  };
  "clipboard.write": {
    copied: true;
  };
  "download.create": {
    filename: string;
    bytes: number;
  };
  "camera.record": {
    closed: true;
  };
}

export interface PluginReadyMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  type: "plugin.ready";
}

export interface HostHelloMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  type: "host.hello";
  channel: string;
  locale: Locale;
  initialState: Record<string, unknown>;
  capabilities: Capability[];
}

export interface PluginInitializedMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  channel: string;
  type: "plugin.initialized";
}

export interface CapabilityRequestMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  channel: string;
  type: "capability.request";
  requestId: string;
  capability: Capability;
  payload: unknown;
}

export interface CapabilityResultMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  channel: string;
  type: "capability.result";
  requestId: string;
  ok: boolean;
  data?: unknown;
  error?: string;
}

export interface ShareRequestMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  channel: string;
  type: "share.request";
  requestId: string;
}

export interface ShareResultMessage {
  protocol: typeof HOST_PROTOCOL_CHANNEL;
  version: string;
  pluginId: string;
  channel: string;
  type: "share.result";
  requestId: string;
  payload?: Record<string, unknown>;
  error?: string;
}

export type PluginToHostMessage =
  | PluginReadyMessage
  | PluginInitializedMessage
  | CapabilityRequestMessage
  | ShareResultMessage;

export type HostToPluginMessage =
  | HostHelloMessage
  | CapabilityResultMessage
  | ShareRequestMessage;

const pluginIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const semverPattern = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

export function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function isPluginId(value: unknown): value is string {
  return typeof value === "string" && value.length <= 80 && pluginIdPattern.test(value);
}

export function isProtocolVersionCompatible(version: unknown): boolean {
  return typeof version === "string" && Number.parseInt(version.split(".")[0] ?? "", 10) === HOST_PROTOCOL_MAJOR;
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (HOSTABLE_LOCALES as readonly string[]).includes(value);
}

export function isCapability(value: unknown): value is Capability {
  return typeof value === "string" && (CAPABILITIES as readonly string[]).includes(value);
}

export function validatePluginManifest(value: unknown): string[] {
  const errors: string[] = [];
  if (!isRecord(value)) return ["manifest must be an object"];
  if (value.schemaVersion !== PLUGIN_MANIFEST_SCHEMA_VERSION) {
    errors.push("manifest schemaVersion must be 1");
  }
  if (!isProtocolVersionCompatible(value.hostProtocol)) {
    errors.push("manifest hostProtocol must be compatible with hostProtocol 1.x");
  }
  if (!isPluginId(value.pluginId)) errors.push("pluginId must use lowercase kebab-case");
  if (typeof value.version !== "string" || !semverPattern.test(value.version)) {
    errors.push("version must be semantic version");
  }
  if (typeof value.entry !== "string" || !value.entry.startsWith("/plugins/")) {
    errors.push("entry must start with /plugins/");
  }
  if (typeof value.category !== "string" || !value.category.trim()) errors.push("category is required");
  if (!Array.isArray(value.tags) || !value.tags.every((tag) => typeof tag === "string")) {
    errors.push("tags must be a string array");
  }
  if (typeof value.icon !== "string" || !value.icon.trim()) errors.push("icon is required");
  if (typeof value.featured !== "boolean") errors.push("featured must be a boolean");
  if (!Number.isInteger(value.sortOrder)) errors.push("sortOrder must be an integer");
  if (!Array.isArray(value.capabilities) || !value.capabilities.every(isCapability)) {
    errors.push("capabilities may only contain file.read, clipboard.write, download.create and camera.record");
  }
  if (!isRecord(value.i18n)) {
    errors.push("i18n is required");
  } else {
    for (const locale of HOSTABLE_LOCALES) {
      const copy = value.i18n[locale];
      if (!isRecord(copy) || !copy.name || !copy.description || !copy.help) {
        errors.push(`i18n.${locale} requires name, description and help`);
      }
    }
  }
  return errors;
}

export function isPluginReadyMessage(value: unknown): value is PluginReadyMessage {
  return (
    isRecord(value) &&
    value.protocol === HOST_PROTOCOL_CHANNEL &&
    value.type === "plugin.ready" &&
    isPluginId(value.pluginId) &&
    isProtocolVersionCompatible(value.version)
  );
}

export function isHostHelloMessage(value: unknown): value is HostHelloMessage {
  return (
    isRecord(value) &&
    value.protocol === HOST_PROTOCOL_CHANNEL &&
    value.type === "host.hello" &&
    isPluginId(value.pluginId) &&
    isProtocolVersionCompatible(value.version) &&
    typeof value.channel === "string" &&
    value.channel.length >= 24 &&
    isLocale(value.locale) &&
    isRecord(value.initialState) &&
    Array.isArray(value.capabilities) &&
    value.capabilities.every(isCapability)
  );
}

export function isCapabilityRequestMessage(value: unknown): value is CapabilityRequestMessage {
  return (
    isRecord(value) &&
    value.protocol === HOST_PROTOCOL_CHANNEL &&
    value.type === "capability.request" &&
    isPluginId(value.pluginId) &&
    isProtocolVersionCompatible(value.version) &&
    typeof value.channel === "string" &&
    typeof value.requestId === "string" &&
    value.requestId.length >= 8 &&
    value.requestId.length <= 128 &&
    isCapability(value.capability)
  );
}

export function isShareResultMessage(value: unknown): value is ShareResultMessage {
  return (
    isRecord(value) &&
    value.protocol === HOST_PROTOCOL_CHANNEL &&
    value.type === "share.result" &&
    isPluginId(value.pluginId) &&
    isProtocolVersionCompatible(value.version) &&
    typeof value.channel === "string" &&
    typeof value.requestId === "string"
  );
}
