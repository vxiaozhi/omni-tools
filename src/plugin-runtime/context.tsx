import type { createPluginClient, PluginInitialization } from "@omnitools/host-protocol/sdk";
import type { Locale } from "@omnitools/host-protocol";
import { createContext, useContext } from "react";

export type PluginClient = ReturnType<typeof createPluginClient>;

export interface PluginContextValue {
  client: PluginClient;
  initialization: PluginInitialization;
}

export const PluginContext = createContext<PluginContextValue | null>(null);

export function usePluginContext(): PluginContextValue {
  const value = useContext(PluginContext);
  if (!value) throw new Error("Plugin context is unavailable");
  return value;
}

export function usePluginLocale(): Locale {
  return usePluginContext().initialization.locale;
}
