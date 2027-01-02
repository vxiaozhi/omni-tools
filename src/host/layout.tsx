import { Globe2 } from "lucide-react";
import type { ReactNode } from "react";
import { useHost } from "./context";
import { useI18n } from "./i18n";
import { localizedPath } from "./runtime";
import { HostSlot } from "./slots";

const COMMUNITY_LINKS = {
  x: "https://x.com/omnitools",
  telegram: "https://t.me/omnitools",
  discord: "https://discord.gg/omnitools"
} as const;

export function Layout({ children }: { children: ReactNode }) {
  const { route } = useHost();
  const { locale, t } = useI18n();
  const pluginId = route.kind === "tool" ? route.pluginId : null;
  const nextLocale = locale === "en" ? "zh" : "en";

  return (
    <div className="min-h-screen bg-mist text-ink">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href={localizedPath(null, locale)} className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink">
            <img
              src="/assets/brand/omnitools-mark.svg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0"
            />
            <span>
              <span className="text-brand-600">Omni</span>Tools
            </span>
          </a>
          <div className="flex items-center gap-2">
            <HostSlot name="header-actions" />
            <button
              type="button"
              className="button-secondary !px-3"
              onClick={() => window.location.assign(localizedPath(pluginId, nextLocale))}
              aria-label="Switch language"
            >
              <Globe2 size={16} />
              <span className="hidden sm:inline">{t("languageSwitch")}</span>
            </button>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6">
          <div>
            <p className="font-bold text-ink">OmniTools</p>
            <p className="mt-1">{t("localOnly")}</p>
          </div>
          <div>
            <p className="font-semibold text-ink">{t("community")}</p>
            <HostSlot name="footer-community">
              <div className="mt-2 flex gap-4">
                <a className="hover:text-brand-600" href={COMMUNITY_LINKS.x} target="_blank" rel="noreferrer">
                  {t("communityX")}
                </a>
                <a className="hover:text-brand-600" href={COMMUNITY_LINKS.telegram} target="_blank" rel="noreferrer">
                  {t("communityTelegram")}
                </a>
                <a className="hover:text-brand-600" href={COMMUNITY_LINKS.discord} target="_blank" rel="noreferrer">
                  {t("communityDiscord")}
                </a>
              </div>
            </HostSlot>
          </div>
        </div>
      </footer>
    </div>
  );
}
