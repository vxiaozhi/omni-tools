import { Check, RefreshCw, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "./i18n";
import { Layout } from "./layout";
import { useCatalog } from "./store";
import type { CatalogTool } from "./types";

export function AdminPage() {
  const { t, locale } = useI18n();
  const { user, mode, adminListPending, moderateUserTool, refreshCatalog } = useCatalog();
  const [items, setItems] = useState<CatalogTool[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const load = async () => {
    setMessage(null);
    try {
      setItems(await adminListPending());
    } catch {
      setMessage("Unable to load pending tools.");
    }
  };

  useEffect(() => {
    if (user?.role === "admin" && mode === "online") void load();
  }, [mode, user]);

  const moderate = async (uuid: string, status: "approved" | "rejected") => {
    setBusy(uuid);
    try {
      await moderateUserTool(uuid, status);
      setItems((current) => current.filter((item) => item.uuid !== uuid));
      setMessage(`Marked as ${status}.`);
    } catch {
      setMessage("Moderation failed.");
    } finally {
      setBusy(null);
    }
  };

  if (user?.role !== "admin") {
    return (
      <Layout>
        <div className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Admin access required</h1>
          <p className="mt-3 text-slate-600">Sign in with an administrator account to review custom tools.</p>
          <a href="/" className="button-primary mt-6">{t("backHome")}</a>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Operations</p>
            <h1 className="mt-1 text-3xl font-extrabold">{t("adminTitle")}</h1>
          </div>
          <div className="flex gap-2">
            <button type="button" className="button-secondary" onClick={() => void load()}>
              <RefreshCw size={16} /> Reload
            </button>
            <button type="button" className="button-primary" onClick={() => void refreshCatalog()}>
              Refresh public catalog
            </button>
          </div>
        </div>
        {message ? <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-700">{message}</p> : null}
        <section className="panel mt-6 overflow-hidden">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="font-bold">{t("pendingTools")}</h2>
          </div>
          {items.length === 0 ? (
            <p className="p-6 text-sm text-slate-600">{t("noPending")}</p>
          ) : (
            <div className="divide-y divide-slate-200">
              {items.map((tool) => {
                const copy = tool.i18n[locale] ?? tool.i18n.en;
                return (
                  <article key={tool.uuid} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-bold">{copy.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{copy.description}</p>
                      <p className="mt-2 font-mono text-xs text-slate-500">{tool.uuid}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        className="button-primary"
                        disabled={busy === tool.uuid}
                        onClick={() => void moderate(tool.uuid!, "approved")}
                      >
                        <Check size={16} /> {t("approve")}
                      </button>
                      <button
                        type="button"
                        className="button-secondary"
                        disabled={busy === tool.uuid}
                        onClick={() => void moderate(tool.uuid!, "rejected")}
                      >
                        <X size={16} /> {t("reject")}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
