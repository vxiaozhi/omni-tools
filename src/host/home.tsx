import {
  Binary,
  Braces,
  ChevronRight,
  Clock3,
  Fingerprint,
  Flame,
  Hash,
  Link2,
  Search,
  Wrench,
  type LucideIcon
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogPlugin } from "@omnitools/host-protocol";
import { useHost } from "./context";
import { useI18n } from "./i18n";
import { Layout } from "./layout";
import { initialVisibleCount, nextVisibleCount, PROGRESSIVE_THRESHOLD } from "./progressive";
import { localizedPath, orderedPlugins } from "./runtime";

const iconMap: Record<string, LucideIcon> = {
  Binary,
  Braces,
  Clock3,
  Fingerprint,
  Hash,
  Link2,
  Wrench
};

const categoryNames: Record<string, { en: string; zh: string }> = {
  development: { en: "Development", zh: "开发辅助" },
  text: { en: "Text", zh: "文本" },
  data: { en: "Data", zh: "数据处理" },
  converter: { en: "Converter", zh: "单位转换" },
  encoding: { en: "Encoding", zh: "编码转换" },
  security: { en: "Security", zh: "安全与隐私" },
  network: { en: "Network", zh: "网络工具" },
  time: { en: "Time", zh: "时间" },
  math: { en: "Math", zh: "数学" },
  finance: { en: "Finance", zh: "财务" },
  business: { en: "Business", zh: "商业" },
  design: { en: "Design", zh: "设计与配色" },
  generator: { en: "Generator", zh: "生成器" },
  "images-media": { en: "Images & Media", zh: "图像与媒体" },
  productivity: { en: "Productivity", zh: "效率" },
  ai: { en: "AI Prompts", zh: "AI 提示词" },
  health: { en: "Health", zh: "健康" },
  life: { en: "Life", zh: "生活" },
  education: { en: "Education", zh: "教育" },
  fun: { en: "Fun", zh: "趣味" }
};

function categoryLabel(category: string, locale: "en" | "zh") {
  return categoryNames[category]?.[locale] ?? category;
}

function ToolIcon({ name }: { name: string }) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon size={22} />;
}

function ToolCard({ plugin }: { plugin: CatalogPlugin }) {
  const { route } = useHost();
  const { locale, t } = useI18n();
  const copy = plugin.i18n[locale] ?? plugin.i18n.en;
  const href = localizedPath(plugin.pluginId, locale);

  return (
    <article className="panel group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:border-brand-500/70">
      <div className="flex items-start justify-between gap-3">
        <a href={href} className="flex min-w-0 items-center gap-3 font-bold text-ink hover:text-brand-600">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <ToolIcon name={plugin.icon} />
          </span>
          <span className="truncate">{copy.name}</span>
        </a>
        {plugin.featured ? (
          <span title="Featured" className="rounded-lg p-2 text-amber-500">
            <Flame size={17} />
          </span>
        ) : null}
      </div>
      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">{copy.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
          {categoryLabel(plugin.category, locale)}
        </span>
        {plugin.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="text-[11px] text-slate-500">
            #{tag}
          </span>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-4">
        <a href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 group-hover:gap-2">
          {t("open")} <ChevronRight size={15} />
        </a>
      </div>
    </article>
  );
}

export function HomePage() {
  const { route, runtime } = useHost();
  const { locale, t } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(0);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => ["all", ...new Set(runtime.catalog.map((plugin) => plugin.category))],
    [runtime.catalog]
  );
  const filtered = useMemo(
    () => orderedPlugins(runtime.catalog, locale, query, category),
    [runtime.catalog, locale, query, category]
  );

  useEffect(() => {
    setVisibleCount(initialVisibleCount(filtered.length));
  }, [filtered.length, query, category]);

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
              {locale === "zh"
                ? "快速、私密、随开随用的在线工具"
                : "Fast, private tools that stay in your browser"}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              {locale === "zh"
                ? "搜索、格式化、编码和转换都在端侧完成。工具运行在隔离沙箱中，未获授权不能访问网络或宿主页面。"
                : "Search, format, encode and convert locally. Each tool runs in an isolated sandbox with no network access unless the host explicitly mediates a capability."}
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
            <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-slate-400">
              {t("categories")}
            </p>
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold transition ${
                  category === item ? "bg-brand-600 text-white" : "text-slate-600 hover:bg-white"
                }`}
                onClick={() => setCategory(item)}
              >
                <span>{item === "all" ? t("allTools") : categoryLabel(item, locale)}</span>
                <span className="text-xs opacity-70">
                  {item === "all"
                    ? runtime.catalog.length
                    : runtime.catalog.filter((plugin) => plugin.category === item).length}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              <strong className="text-ink">{filtered.length}</strong> {t("results")}
            </p>
          </div>
          {filtered.length === 0 ? (
            <div className="panel p-10 text-center text-slate-600">{t("noResults")}</div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3" data-tool-grid>
                {filtered.slice(0, visibleCount).map((plugin) => (
                  <ToolCard key={plugin.pluginId} plugin={plugin} />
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
              {t("progressive")} · {visibleCount}/{filtered.length}
            </p>
          ) : null}
        </section>
      </div>
    </Layout>
  );
}
