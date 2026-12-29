import { useEffect } from "react";
import type { CatalogTool, Locale, SiteSettings } from "./types";

function setMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const [key, name] = selector.replace("meta[", "").replace("]", "").split("=");
    element.setAttribute(key, name.replaceAll('"', ""));
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export function usePageSeo(site: SiteSettings | undefined, tool: CatalogTool | undefined, locale: Locale) {
  useEffect(() => {
    if (!site) return;
    const siteCopy = site.seo[locale] ?? site.seo.en;
    const toolCopy = tool?.i18n[locale] ?? tool?.i18n.en;
    const toolSeo = tool?.seo?.[locale] ?? tool?.seo?.en;
    const title = toolCopy ? `${toolSeo?.title ?? toolCopy.name} · OmniTools` : toolSeo?.title ?? siteCopy.title;
    const description = toolSeo?.description ?? toolCopy?.description ?? siteCopy.description;
    const keywords = toolSeo?.keywords ?? siteCopy.keywords ?? [];
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[name="keywords"]', "content", keywords.join(", "));
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
  }, [locale, site, tool]);
}
