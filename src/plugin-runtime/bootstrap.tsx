import type { ComponentType } from "react";
import { createRoot } from "react-dom/client";
import { PluginRoot } from "./PluginRoot";

export function mountPlugin(pluginId: string, Tool: ComponentType) {
  const root = document.getElementById("root");
  if (!root) throw new Error("Plugin root element is missing");
  createRoot(root).render(
    <PluginRoot pluginId={pluginId}>
      <Tool />
    </PluginRoot>
  );
}
