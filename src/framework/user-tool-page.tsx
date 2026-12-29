import { ArrowLeft, HelpCircle } from "lucide-react";
import { useI18n } from "./i18n";
import { Layout } from "./layout";
import { usePageSeo } from "./seo";
import { useCatalog } from "./store";
import { TemplateTool } from "./template-tool";
import { ShareBar } from "./ui-controls";
import { StarControls } from "./tool-page";

export function UserToolPage() {
  const { locale, t } = useI18n();
  const { findUserTool, snapshot, mode } = useCatalog();
  const uuid = window.location.pathname.split("/").filter(Boolean).at(-1) ?? "";
  const tool = findUserTool(uuid);
  usePageSeo(snapshot?.site, tool, locale);

  if (!tool?.config) {
    return (
      <Layout>
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">{mode === "loading" ? t("loading") : "Tool not found"}</h1>
          <p className="mt-3 text-slate-600">This custom tool may still be awaiting review or is no longer public.</p>
          <a href="/" className="button-primary mt-6">{t("backHome")}</a>
        </div>
      </Layout>
    );
  }

  const copy = tool.i18n[locale] ?? tool.i18n.en;
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
        <a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600">
          <ArrowLeft size={16} /> {t("backHome")}
        </a>
        <header className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-600">User tool · UUID</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.name}</h1>
            <p className="mt-2 max-w-3xl text-slate-600">{copy.description}</p>
          </div>
          <StarControls tool={tool} />
        </header>
        <div className="mt-7">
          <TemplateTool config={tool.config} locale={locale} />
        </div>
        <section className="mt-7 grid grid-cols-1 gap-4">
          <details className="panel p-5" open>
            <summary className="flex cursor-pointer list-none items-center gap-2 font-bold">
              <HelpCircle size={18} className="text-brand-600" /> {t("help")}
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
