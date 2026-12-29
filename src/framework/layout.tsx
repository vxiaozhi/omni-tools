import {
  CheckCircle2,
  CloudOff,
  ExternalLink,
  Globe2,
  LogOut,
  Plus,
  ShieldCheck,
  UserRound,
  Wrench
} from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { AuthModal } from "./auth-modal";
import { CreateToolDialog } from "./create-tool-dialog";
import { useI18n } from "./i18n";
import { useCatalog } from "./store";

export function Layout({ children }: { children: ReactNode }) {
  const { t, locale, setLocale } = useI18n();
  const { snapshot, mode, user, logout, openAuth, openCreate } = useCatalog();

  useEffect(() => {
    const config = snapshot?.site.umami;
    if (!config?.scriptUrl || !config.websiteId || document.getElementById("omnitools-umami")) return;
    const script = document.createElement("script");
    script.id = "omnitools-umami";
    script.defer = true;
    script.src = config.scriptUrl;
    script.dataset.websiteId = config.websiteId;
    document.head.appendChild(script);
  }, [snapshot]);

  const community = snapshot?.site.community;

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
              <Wrench size={18} />
            </span>
            OmniTools
          </a>
          <div className="flex items-center gap-2">
            <button type="button" className="button-secondary !px-3" onClick={openCreate}>
              <Plus size={16} />
              <span className="hidden sm:inline">{t("createTool")}</span>
            </button>
            {user?.role === "admin" ? (
              <a href="/admin" className="button-secondary !px-3" aria-label={t("admin")}>
                <ShieldCheck size={16} />
              </a>
            ) : null}
            <button
              type="button"
              className="button-secondary !px-3"
              onClick={() => setLocale(locale === "en" ? "zh" : "en")}
              aria-label="Switch language"
            >
              <Globe2 size={16} />
              {locale === "en" ? "中文" : "EN"}
            </button>
            {user ? (
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 pl-3">
                <span className="hidden max-w-28 truncate text-xs font-medium text-slate-600 md:block">
                  {user.email}
                </span>
                <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={() => void logout()}>
                  <LogOut size={16} aria-label={t("logout")} />
                </button>
              </div>
            ) : (
              <button type="button" className="button-secondary !px-3" onClick={() => openAuth()}>
                <UserRound size={16} />
                <span className="hidden sm:inline">{t("login")}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {mode === "local" ? (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-900">
          <CloudOff className="mr-1 inline" size={14} />
          {t("localHint")}
        </div>
      ) : null}

      <main>{children}</main>

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6">
          <div>
            <p className="font-bold text-ink">OmniTools</p>
            <p className="mt-1">{t("builtLocally")}</p>
            <p className="mt-2 flex items-center gap-1 text-xs">
              {mode === "online" ? <CheckCircle2 size={13} className="text-emerald-600" /> : <CloudOff size={13} />}
              {mode === "online" ? t("onlineMode") : t("localMode")}
            </p>
          </div>
          <div>
            <p className="font-semibold text-ink">{t("community")}</p>
            <div className="mt-2 flex gap-4">
              <a className="hover:text-brand-600" href={community?.x ?? "#"} target="_blank" rel="noreferrer">
                X <ExternalLink className="inline" size={12} />
              </a>
              <a className="hover:text-brand-600" href={community?.telegram ?? "#"} target="_blank" rel="noreferrer">
                Telegram <ExternalLink className="inline" size={12} />
              </a>
              <a className="hover:text-brand-600" href={community?.discord ?? "#"} target="_blank" rel="noreferrer">
                Discord <ExternalLink className="inline" size={12} />
              </a>
            </div>
          </div>
        </div>
      </footer>
      <AuthModal />
      <CreateToolDialog />
    </div>
  );
}
