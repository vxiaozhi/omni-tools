import {
  Binary,
  Braces,
  ChevronRight,
  Clock3,
  Fingerprint,
  Flame,
  Hash,
  Heart,
  Link2,
  Search,
  Star,
  UserRound,
  WandSparkles,
  Wrench,
  type LucideIcon
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "./i18n";
import { initialVisibleCount, nextVisibleCount, PROGRESSIVE_THRESHOLD } from "./progressive";
import { usePageSeo } from "./seo";
import { useCatalog } from "./store";
import { Layout } from "./layout";
import type { CatalogTool } from "./types";

const iconMap: Record<string, LucideIcon> = {
  Binary,
  Braces,
  Clock3,
  Fingerprint,
  Hash,
  Link2,
  WandSparkles,
  Wrench
};

const categoryNames: Record<string, { en: string; zh: string }> = {
  all: { en: "All tools", zh: "全部工具" },
  data: { en: "Data", zh: "数据处理" },
  web: { en: "Web", zh: "Web 开发" },
  encoding: { en: "Encoding", zh: "编码转换" },
  crypto: { en: "Security", zh: "安全" },
  developer: { en: "Developer", zh: "开发辅助" },
  time: { en: "Time", zh: "时间" },
  custom: { en: "Custom", zh: "用户工具" }
};

function categoryLabel(category: string, locale: "en" | "zh") {
  return categoryNames[category]?.[locale] ?? category;
}

export function visibleTools(options: {
  tools: CatalogTool[];
  query: string;
  category: string;
  favoritesOnly: boolean;
  favorite: (tool: CatalogTool) => boolean;
  locale: "en" | "zh";
}) {
  const query = options.query.trim().toLowerCase();
  return options.tools
    .filter((tool) => {
      if (options.category !== "all" && tool.category !== options.category) return false;
      if (options.favoritesOnly && !options.favorite(tool)) return false;
      if (!query) return true;
      const copy = tool.i18n[options.locale] ?? tool.i18n.en;
      return [copy.name, copy.description, tool.category, tool.slug ?? "", ...tool.tags]
        .join(" ")
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (a.starCount !== b.starCount) return b.starCount - a.starCount;
      return (a.i18n[options.locale]?.name ?? a.slug ?? "").localeCompare(
        b.i18n[options.locale]?.name ?? b.slug ?? ""
      );
    });
}

function ToolIcon({ name, className = "" }: { name: string; className?: string }) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon className={className} size={22} />;
}

function ToolCard({ tool }: { tool: CatalogTool }) {
  const { locale } = useI18n();
  const { isStarred, isFavorited, starCount, toggleStar, toggleFavorite } = useCatalog();
  const copy = tool.i18n[locale] ?? tool.i18n.en;
  const starred = isStarred(tool);
  const favorited = isFavorited(tool);

  return (
    <article className="panel group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-500/70">
      <div className="flex items-start justify-between gap-3">
        <a
          href={tool.path}
          className="flex min-w-0 items-center gap-3 font-bold text-ink hover:text-brand-600"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <ToolIcon name={tool.icon} />
          </span>
          <span className="truncate">{copy.name}</span>
        </a>
        <div className="flex items-center gap-1">
          {tool.featured ? (
            <span title="Featured" className="rounded-lg p-2 text-amber-500">
              <Flame size={17} />
            </span>
          ) : null}
          <button
            type="button"
            className={`rounded-lg p-2 transition hover:bg-slate-100 ${favorited ? "text-rose-500" : "text-slate-400"}`}
            aria-label="Favorite"
            onClick={() => void toggleFavorite(tool)}
          >
            <Heart size={17} fill={favorited ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">{copy.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          {categoryLabel(tool.category, locale)}
        </span>
        {tool.kind === "user" ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-700">
            <UserRound size={11} /> User
          </span>
        ) : null}
        {tool.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="text-[11px] text-slate-500">#{tag}</span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <button
          type="button"
          className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold ${
            starred ? "bg-amber-50 text-amber-700" : "text-slate-500 hover:bg-slate-100"
          }`}
          onClick={() => void toggleStar(tool)}
        >
          <Star size={15} fill={starred ? "currentColor" : "none"} />
          {starCount(tool)}
        </button>
        <a href={tool.path} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2">
          Open <ChevronRight size={15} />
        </a>
      </div>
    </article>
  );
}

export function HomePage() {
  const { t, locale } = useI18n();
  const { snapshot, allTools, mode, error, isFavorited } = useCatalog();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const sentinelRef = useRef<HTMLDivElement>(null);
  usePageSeo(snapshot?.site, undefined, locale);

  const categories = useMemo(
    () => ["all", ...new Set(allTools.map((tool) => tool.category))],
    [allTools]
  );
  const filtered = useMemo(
    () =>
      visibleTools({
        tools: allTools,
        query,
        category,
        favoritesOnly,
        favorite: isFavorited,
        locale
      }),
    [allTools, category, favoritesOnly, isFavorited, locale, query]
  );

  useEffect(() => {
    setVisibleCount(initialVisibleCount(filtered.length));
  }, [filtered.length, query, category, favoritesOnly]);

  const hasMore = visibleCount < filtered.length;
  useEffect(() => {
    if (!hasMore || typeof IntersectionObserver === "undefined" || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((current) => nextVisibleCount(current, filtered.length));
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [filtered.length, hasMore]);

  return (
    <Layout>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">Local-first utilities</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
              {locale === "zh" ? "快速、私密、随开随用的在线工具" : "Fast, private tools that stay in your browser"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              {locale === "zh"
                ? "搜索、格式化、编码和转换都在端侧完成。登录仅用于收藏、Star 和创建工具。"
                : "Search, format, encode and convert locally. Sign in only when you need favorites, stars or custom tools."}
            </p>
          </div>
          <label className="relative mt-7 block max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              className="field h-14 rounded-2xl pl-12 text-base shadow-card"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
            />
          </label>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-7 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="min-w-0">
          <div className="sticky top-24 space-y-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                  category === item ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-white"
                }`}
                onClick={() => setCategory(item)}
              >
                <span>{item === "all" ? t("allCategories") : categoryLabel(item, locale)}</span>
                <span className="text-xs opacity-70">
                  {item === "all" ? allTools.length : allTools.filter((tool) => tool.category === item).length}
                </span>
              </button>
            ))}
            <button
              type="button"
              className={`mt-4 flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold ${
                favoritesOnly ? "border-rose-300 bg-rose-50 text-rose-700" : "border-slate-200 bg-white text-slate-600"
              }`}
              onClick={() => setFavoritesOnly((value) => !value)}
            >
              <Heart size={16} fill={favoritesOnly ? "currentColor" : "none"} />
              {t("favorites")}
            </button>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              <strong className="text-ink">{filtered.length}</strong> {t("results")}
            </p>
            {mode === "online" ? (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {t("onlineMode")}
              </span>
            ) : null}
          </div>
          {error ? <p className="panel p-6 text-rose-700">{t("error")}</p> : null}
          {!error && filtered.length === 0 ? (
            <div className="panel p-10 text-center text-slate-600">{t("noResults")}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" data-tool-grid>
                {filtered.slice(0, visibleCount).map((tool) => (
                  <ToolCard key={`${tool.kind}-${tool.slug ?? tool.uuid}`} tool={tool} />
                ))}
              </div>
              {hasMore ? (
                <div ref={sentinelRef} className="mt-7 text-center">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => setVisibleCount((current) => nextVisibleCount(current, filtered.length))}
                  >
                    {t("loadMore")}
                  </button>
                </div>
              ) : null}
            </>
          )}
          {filtered.length > PROGRESSIVE_THRESHOLD ? (
            <p className="mt-4 text-center text-xs text-slate-500">
              Progressive rendering active · {visibleCount}/{filtered.length}
            </p>
          ) : null}
        </section>
      </div>
    </Layout>
  );
}
