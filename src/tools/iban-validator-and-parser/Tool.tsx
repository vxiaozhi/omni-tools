import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, Field } from "../../plugin-runtime/ui";
import { IBAN_EXAMPLES, inspectIban } from "./logic";

export default function IbanValidatorAndParserTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ input: "" });
  const info = inspectIban(state.input);
  const rows = info
    ? [
        [zh ? "IBAN 是否有效" : "Is IBAN valid?", info.valid ? "Yes" : "No", true],
        [zh ? "错误" : "IBAN errors", info.errors.join(", "), Boolean(info.errors.length)],
        [zh ? "是否为 QR-IBAN" : "Is IBAN a QR-IBAN?", info.qrIban ? "Yes" : "No", true],
        [zh ? "国家代码" : "Country code", info.countryCode ?? "", Boolean(info.countryCode)],
        ["BBAN", info.bban ?? "", Boolean(info.bban)],
        [zh ? "易读格式" : "IBAN friendly format", info.friendly ?? "", Boolean(info.friendly)]
      ]
    : [];

  return (
    <div className="space-y-5">
      <div className="panel space-y-3 p-5">
        <Field label="IBAN">
          <input
            className="field font-mono text-lg"
            value={state.input}
            placeholder={zh ? "输入要校验的 IBAN…" : "Enter an IBAN to check for validity…"}
            onChange={(event) => setState({ input: event.target.value })}
          />
        </Field>
      </div>
      {info ? (
        <div className="panel divide-y divide-slate-100">
          {rows
            .filter(([, value]) => value !== "")
            .map(([label, value]) => (
              <div key={String(label)} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <span className="text-sm font-semibold text-slate-700">{label}</span>
                <span className="inline-flex items-center gap-2">
                  <code className="break-all font-mono text-sm">{String(value)}</code>
                  <CopyButton value={String(value)} label={copy.copy} />
                </span>
              </div>
            ))}
        </div>
      ) : null}
      <section className="panel space-y-3 p-5">
        <h2 className="font-bold">{zh ? "有效 IBAN 示例" : "Valid IBAN examples"}</h2>
        <div className="space-y-2">
          {IBAN_EXAMPLES.map((example) => (
            <div key={example} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
              <code className="font-mono text-sm">{example}</code>
              <div className="flex gap-2">
                <button type="button" className="button-secondary" onClick={() => setState({ input: example })}>
                  {zh ? "载入" : "Use"}
                </button>
                <CopyButton value={example} label={copy.copy} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
