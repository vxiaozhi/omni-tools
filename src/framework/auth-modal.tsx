import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useI18n } from "./i18n";
import { useCatalog } from "./store";
import { ErrorNotice, Field } from "./ui-controls";

export function AuthModal() {
  const { t } = useI18n();
  const { authOpen, authMessage, closeAuth, login, register, localLogin, mode } = useCatalog();
  const [registering, setRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!authOpen) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      if (registering) await register(email, password);
      else await login(email, password);
    } catch {
      setError("Unable to authenticate. Check your email and password.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4">
      <section className="panel relative w-full max-w-md p-6" role="dialog" aria-modal="true" aria-label={t("login")}>
        <button type="button" className="absolute right-3 top-3 rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={closeAuth}>
          <X size={18} />
        </button>
        <h2 className="text-xl font-bold">{registering ? t("register") : t("login")}</h2>
        {authMessage ? <p className="mt-2 text-sm text-slate-600">{authMessage}</p> : null}
        <form className="mt-5 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label={t("email")}>
            <input className="field" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
          </Field>
          <Field label={t("password")}>
            <input
              className="field"
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </Field>
          {error ? <ErrorNotice message={error} /> : null}
          <button type="submit" className="button-primary w-full" disabled={busy}>
            {registering ? t("register") : t("login")}
          </button>
        </form>
        <button type="button" className="mt-3 text-sm font-medium text-brand-600 hover:underline" onClick={() => setRegistering((value) => !value)}>
          {registering ? t("login") : t("register")}
        </button>
        {mode === "local" ? (
          <button type="button" className="mt-3 block text-sm font-medium text-brand-600 hover:underline" onClick={localLogin}>
            {t("localSignIn")}
          </button>
        ) : null}
      </section>
    </div>
  );
}
