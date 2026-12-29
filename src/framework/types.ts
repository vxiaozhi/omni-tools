export type Locale = "en" | "zh";

export interface ToolLocalizedCopy {
  name: string;
  description: string;
  help: string;
}

export interface SeoCopy {
  title: string;
  description: string;
  keywords?: string[];
}

export interface ToolMeta {
  slug: string;
  category: string;
  tags: string[];
  icon: string;
  featured?: boolean;
  i18n: Record<Locale, ToolLocalizedCopy>;
  seo?: Partial<Record<Locale, SeoCopy>>;
}

export interface CustomToolConfig {
  inputLabel?: string;
  placeholder?: string;
  defaultValue?: string;
  operation: "uppercase" | "lowercase" | "trim" | "reverse" | "replace" | "prefix" | "suffix";
  find?: string;
  replace?: string;
  prefix?: string;
  suffix?: string;
}

export interface CatalogTool {
  kind: "system" | "user";
  slug?: string;
  uuid?: string;
  path: string;
  category: string;
  tags: string[];
  icon: string;
  featured: boolean;
  starCount: number;
  i18n: Record<Locale, ToolLocalizedCopy>;
  seo?: Partial<Record<Locale, SeoCopy>> | null;
  config?: CustomToolConfig | null;
}

export interface SiteSettings {
  seo: Record<Locale, SeoCopy>;
  community: {
    x: string;
    telegram: string;
    discord: string;
  };
  umami: {
    scriptUrl: string;
    websiteId: string;
  };
}

export interface CatalogSnapshot {
  version: string;
  generatedAt: string;
  site: SiteSettings;
  systemTools: CatalogTool[];
  userTools: CatalogTool[];
}

export interface UserSession {
  id: string;
  email: string;
  role: "user" | "admin";
  starredSystemSlugs: string[];
  favoritedSystemSlugs: string[];
  starredUserToolIDs: string[];
  favoritedUserToolIDs: string[];
  local?: boolean;
}

export type CatalogMode = "loading" | "online" | "local";
