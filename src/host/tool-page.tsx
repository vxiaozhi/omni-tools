import { ArrowLeft, Check, Copy, HelpCircle, Link as LinkIcon, Share2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useHost } from "./context";
import { useI18n } from "./i18n";
import { Layout } from "./layout";
import { canonicalUrl, localizedPath, readInitialShareState } from "./runtime";
import { SandboxFrame, type SandboxHandle } from "./sandbox";
import { HostSlot } from "./slots";

export function ToolPage() {
  const { route, runtime } = useHost();
  if (route.kind !== "tool") return null;
  const plugin = runtime.catalog.find((item) => item.pluginId === route.pluginId);
  const sandboxRef = useRef<SandboxHandle>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState<"canonical" | "state" | null>(null);
  const { locale, t } = useI18n();

  const initialState = useMemo(
    () => (plugin ? readInitialShareState(plugin.pluginId) : {}),
    [plugin]
  );

  if (!plugin) {
    return (
      <Layout>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold">{t("notFound")}</h1>
          <a href={localizedPath(null, locale)} className="button-primary mt-6">
            {t("backHome")}
          </a>
        </div>
      </Layout>
    );
  }

  const copy = plugin.i18n[locale] ?? plugin.i18n.en;
  const canonical = canonicalUrl(route.canonicalPath);
  const encodedUrl = encodeURIComponent(canonical);
  const encodedTitle = encodeURIComponent(copy.name);

  const copyText = async (value: string, target: "canonical" | "state") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(target);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  const generateStateLink = async () => {
    if (!sandboxRef.current) return;
    setGenerating(true);
    setShareError(null);
    try {
      setGeneratedUrl(await sandboxRef.current.generateShareState());
    } catch (failure) {
      setShareError(
        failure instanceof Error ? failure.message : "Unable to generate a state link"
      );
    } finally {
      setGenerating(false);
    }
  };

  const shareDiscord = async () => {
    await copyText(canonical, "canonical");
    window.open("https://discord.com/app", "_blank", "noopener,noreferrer");
  };

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6" data-plugin-id={plugin.pluginId}>
        <a
          href={localizedPath(null, locale)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand-600"
        >
          <ArrowLeft size={16} /> {t("backHome")}
        </a>
        <header className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
              {plugin.category}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {copy.name}
            </h1>
            <p className="mt-2 max-w-3xl text-slate-600">{copy.description}</p>
          </div>
          <HostSlot name="tool-actions" pluginId={plugin.pluginId} />
        </header>

        <div className="mt-7">
          <SandboxFrame
            ref={sandboxRef}
            plugin={plugin}
            locale={locale}
            initialState={initialState}
            canonicalPath={route.canonicalPath}
          />
        </div>

        <section className="mt-7 grid grid-cols-1 gap-4">
          <details className="panel p-5" open>
            <summary className="flex cursor-pointer list-none items-center gap-2 font-bold">
              <HelpCircle size={18} className="text-brand-600" />
              {t("help")}
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{copy.help}</p>
          </details>

          <div className="panel p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold">{t("share")}</p>
              <button
                type="button"
                className="button-secondary"
                onClick={() => void copyText(canonical, "canonical")}
              >
                {copied === "canonical" ? <Check size={16} /> : <LinkIcon size={16} />}
                {copied === "canonical" ? t("copied") : t("copyCanonical")}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="button-secondary"
                disabled={generating}
                onClick={() => void generateStateLink()}
              >
                <Share2 size={16} />
                {generating ? t("generatingStateLink") : t("generateStateLink")}
              </button>
              <a
                className="button-secondary"
                href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                target="_blank"
                rel="noreferrer"
              >
                {t("shareOnX")}
              </a>
              <a
                className="button-secondary"
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`}
                target="_blank"
                rel="noreferrer"
              >
                {t("shareOnTelegram")}
              </a>
              <button
                type="button"
                className="button-secondary"
                onClick={() => void shareDiscord()}
              >
                {t("shareOnDiscord")}
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">{t("stateLinkHint")}</p>

            {shareError ? (
              <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {shareError}
              </p>
            ) : null}
            {generatedUrl ? (
              <div className="mt-3 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                <p className="text-sm font-semibold text-emerald-900">{t("stateLinkReady")}</p>
                <div className="flex flex-wrap gap-2">
                  <input
                    className="field min-w-0 flex-1 font-mono text-xs"
                    readOnly
                    value={generatedUrl}
                    aria-label={t("stateLinkReady")}
                  />
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => void copyText(generatedUrl, "state")}
                  >
                    {copied === "state" ? <Check size={16} /> : <Copy size={16} />}
                    {copied === "state" ? t("copied") : t("copyCanonical")}
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </Layout>
  );
}
