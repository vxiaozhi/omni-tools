import { Check, Copy, Share2 } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useI18n } from "./i18n";
import { copyText } from "./share";

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    }
  };
  return (
    <button type="button" className="button-secondary" onClick={() => void copy()}>
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? t("copied") : (label ?? t("copyLink"))}
    </button>
  );
}

export function ShareBar({ title }: { title: string }) {
  const { t } = useI18n();
  const [url, setUrl] = useState(() => window.location.href);
  useEffect(() => {
    const update = () => setUrl(window.location.href);
    window.addEventListener("popstate", update);
    window.addEventListener("omnitools:share-state", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("omnitools:share-state", update);
    };
  }, []);
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = useMemo(
    () => ({
      x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
      discord: "https://discord.com/app"
    }),
    [encodedTitle, encodedUrl]
  );

  const shareDiscord = async () => {
    await copyText(url);
    window.open(links.discord, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <CopyButton value={url} />
      <button
        type="button"
        className="button-secondary"
        onClick={() => {
          if (navigator.share) void navigator.share({ title, url });
        }}
      >
        <Share2 size={16} />
        {t("share")}
      </button>
      <a className="button-secondary" href={links.x} target="_blank" rel="noreferrer">
        {t("shareOnX")}
      </a>
      <a className="button-secondary" href={links.telegram} target="_blank" rel="noreferrer">
        {t("shareOnTelegram")}
      </a>
      <button type="button" className="button-secondary" onClick={() => void shareDiscord()}>
        {t("shareOnDiscord")}
      </button>
    </div>
  );
}

export function Field({
  label,
  children,
  hint
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {hint ? <span className="block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function ErrorNotice({ message }: { message: string }) {
  return (
    <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
      {message}
    </p>
  );
}
