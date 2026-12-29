export interface DiscoveredTool {
  slug: string;
  category: string;
  tags: string[];
  icon: string;
  featured?: boolean;
  i18n: {
    en: { name: string; description: string; help: string };
    zh: { name: string; description: string; help: string };
  };
  seo?: Record<string, { title: string; description: string; keywords?: string[] }>;
}

export const ROOT: string;
export const TOOLS_DIR: string;
export const GENERATED_DIR: string;
export function discoverTools(): DiscoveredTool[];
export function ensureToolArtifacts(): DiscoveredTool[];
export function generatedToolEntries(tools: DiscoveredTool[]): Record<string, string>;
