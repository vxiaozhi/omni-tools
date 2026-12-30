import type { CatalogPlugin, PluginManifest } from "@omnitools/host-protocol";

export interface DiscoveredTool {
  dir: string;
  manifest: PluginManifest;
}

export const ROOT: string;
export const TOOLS_DIR: string;
export const GENERATED_DIR: string;
export const HOST_PROTOCOL_VERSION: string;
export const PLUGIN_SCHEMA_VERSION: number;
export const SITE_ORIGIN: string;

export function validateManifest(manifest: unknown, directoryName: string): string[];
export function discoverTools(): DiscoveredTool[];
export function ensureToolArtifacts(): DiscoveredTool[];
export function toCatalogPlugin(tool: DiscoveredTool): CatalogPlugin;
export function generatedRouteEntries(tools: DiscoveredTool[]): Record<string, string>;
export function generatedPluginEntries(tools: DiscoveredTool[]): Record<string, string>;
export function htmlOutputTargets(tools: DiscoveredTool[]): Record<string, string>;
