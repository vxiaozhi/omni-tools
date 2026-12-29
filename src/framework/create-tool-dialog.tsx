import { X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { CustomToolConfig } from "./types";
import { useI18n } from "./i18n";
import { useCatalog } from "./store";
import { ErrorNotice, Field } from "./ui-controls";

export function CreateToolDialog() {
  const { t } = useI18n();
  const { createOpen, closeCreate, createUserTool } = useCatalog();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [operation, setOperation] = useState<CustomToolConfig["operation"]>("uppercase");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  if (!createOpen) return null;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setNotice(null);
    setBusy(true);
    try {
      const config: CustomToolConfig = { operation, find, replace, prefix, suffix };
      await createUserTool({ name, description, config });
      closeCreate();
      setName("");
      setDescription("");
    } catch {
      setNotice(t("signInRequired"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/45 p-4">
      <section className="panel relative my-8 w-full max-w-lg p-6" role="dialog" aria-modal="true" aria-label={t("createToolTitle")}>
        <button type="button" className="absolute right-3 top-3 rounded-lg p-2 text-slate-500 hover:bg-slate-100" onClick={closeCreate}>
          <X size={18} />
        </button>
        <h2 className="text-xl font-bold">{t("createToolTitle")}</h2>
        <p className="mt-1 text-sm text-slate-600">Custom tools run a fixed, allowlisted local text operation. No arbitrary scripts.</p>
        <form className="mt-5 space-y-4" onSubmit={(event) => void submit(event)}>
          <Field label={t("toolName")}>
            <input className="field" required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} />
          </Field>
          <Field label={t("toolDescription")}>
            <textarea className="field min-h-20" required maxLength={240} value={description} onChange={(event) => setDescription(event.target.value)} />
          </Field>
          <Field label={t("operation")}>
            <select className="field" value={operation} onChange={(event) => setOperation(event.target.value as CustomToolConfig["operation"])}>
              <option value="uppercase">Uppercase</option>
              <option value="lowercase">Lowercase</option>
              <option value="trim">Trim whitespace</option>
              <option value="reverse">Reverse text</option>
              <option value="replace">Find and replace</option>
              <option value="prefix">Add prefix</option>
              <option value="suffix">Add suffix</option>
            </select>
          </Field>
          {operation === "replace" ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Find"><input className="field" value={find} onChange={(event) => setFind(event.target.value)} /></Field>
              <Field label="Replace"><input className="field" value={replace} onChange={(event) => setReplace(event.target.value)} /></Field>
            </div>
          ) : null}
          {operation === "prefix" ? <Field label="Prefix"><input className="field" value={prefix} onChange={(event) => setPrefix(event.target.value)} /></Field> : null}
          {operation === "suffix" ? <Field label="Suffix"><input className="field" value={suffix} onChange={(event) => setSuffix(event.target.value)} /></Field> : null}
          {notice ? <ErrorNotice message={notice} /> : null}
          <div className="flex justify-end gap-2">
            <button type="button" className="button-secondary" onClick={closeCreate}>{t("cancel")}</button>
            <button type="submit" className="button-primary" disabled={busy}>{t("create")}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
