import { ArrowLeft, Heart, HelpCircle, Star } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "./i18n";
import { Layout } from "./layout";
import { usePageSeo } from "./seo";
import { useCatalog } from "./store";
import type { CatalogTool, ToolMeta } from "./types";
import { ShareBar } from "./ui-controls";

export function toolFromMeta(meta: ToolMeta): CatalogTool {
  return {
    kind: "system",
    slug: meta.slug,
    path: `/tools/${meta.slug}`,
    category: meta.category,
    tags: meta.tags,
    icon: meta.icon,
    featured: Boolean(meta.featured),
    starCount: 0,
    i18n: meta.i18n,
    seo: meta.seo ?? null
  };
}

export function StarControls({ tool }: { tool: CatalogTool }) {
  const { isStarred, isFavorited, starCount, toggleStar, toggleFavorite } = useCatalog();
  const starred = isStarred(tool);
  const favorited = isFavorited(tool);
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className={`button-secondary ${starred ? "!border-amber-300 !bg-amber-50 !text-amber-700" : ""}`}
        onClick={() => void toggleStar(tool)}
      >
        <Star size={16} fill={starred ? "currentColor" : "none"} />
        {starCount(tool)}
      </button>
      <button
        type="button"
        className={`button-secondary ${favorited ? "!border-rose-300 !bg-rose-50 !text-rose-700" : ""}`}
        onClick={() => void toggleFavorite(tool)}
        aria-label="Favorite"
      >
        <Heart size={16} fill={favorited ? "currentColor" : "none"} />
      </button>
    </div>
  );
}

export function ToolPage({ meta, children }: { meta: ToolMeta; children: ReactNode }) {
  const { locale, t } = useI18n();
  const { snapshot, allTools } = useCatalog();
  const fallback = toolFromMeta(meta);
  const live = allTools.find((tool) => tool.kind === "system" && tool.slug === meta.slug);
  const tool = live ? { ...fallback, ...live } : fallback;
  const copy = tool.i18n[locale] ?? tool.i18n.en;
  usePageSeo(snapshot?.site, tool, locale);

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600">
          <ArrowLeft size={16} /> {t("backHome")}
        </a>
        <header className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">{tool.category}</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.name}</h1>
            <p className="mt-2 max-w-3xl text-slate-600">{copy.description}</p>
          </div>
          <StarControls tool={tool} />
        </header>

        <div className="mt-7">{children}</div>

        <section className="mt-7 grid grid-cols-1 gap-4">
          <details className="panel p-5" open>
            <summary className="flex cursor-pointer list-none items-center gap-2 font-bold">
              <HelpCircle size={18} className="text-brand-600" />
              {t("help")}
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{copy.help}</p>
          </details>
          <div className="panel p-5">
            <p className="mb-3 text-sm font-bold">{t("share")}</p>
            <ShareBar title={copy.name} />
          </div>
        </section>
      </div>
    </Layout>
  );
}
