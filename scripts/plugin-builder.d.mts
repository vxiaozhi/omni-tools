import type { CatalogPlugin } from "@omnitools/host-protocol";
import type { DiscoveredTool } from "./tools.mjs";

export function buildPlugins(
  tools: DiscoveredTool[],
  outDir: string
): Promise<CatalogPlugin[]>;
