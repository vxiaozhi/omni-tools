import { useMemo, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { isValidMacPrefix } from "../_shared/mac";
import { generateMacAddresses } from "./logic";

export default function MacAddressGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    amount: 1,
    prefix: "64:16:7F",
    separator: ":",
    uppercase: true
  });
  const [nonce, setNonce] = useState(0);
  const valid = isValidMacPrefix(state.prefix);
  const addresses = useMemo(
    () =>
      generateMacAddresses({
        amount: Number(state.amount) || 1,
        prefix: state.prefix,
        separator: state.separator,
        uppercase: state.uppercase
      }),
    [state.amount, state.prefix, state.separator, state.uppercase, nonce]
  );
  const output = addresses.join("\n");

  return (
    <div className="panel mx-auto max-w-3xl space-y-4 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label={zh ? "数量" : "Quantity"}>
          <input
            className="field"
            type="number"
            min={1}
            max={100}
            value={state.amount}
            onChange={(event) => setState({ ...state, amount: Number(event.target.value) })}
          />
        </Field>
        <Field label={zh ? "MAC 前缀" : "MAC address prefix"}>
          <input
            className="field font-mono"
            value={state.prefix}
            placeholder="64:16:7F"
            onChange={(event) => setState({ ...state, prefix: event.target.value })}
          />
        </Field>
        <Field label={zh ? "大小写" : "Case"}>
          <select
            className="field"
            value={state.uppercase ? "upper" : "lower"}
            onChange={(event) => setState({ ...state, uppercase: event.target.value === "upper" })}
          >
            <option value="upper">Uppercase</option>
            <option value="lower">Lowercase</option>
          </select>
        </Field>
        <Field label={zh ? "分隔符" : "Separator"}>
          <select
            className="field"
            value={state.separator}
            onChange={(event) => setState({ ...state, separator: event.target.value })}
          >
            <option value=":">:</option>
            <option value="-">-</option>
            <option value=".">.</option>
            <option value="">None</option>
          </select>
        </Field>
      </div>
      {!valid ? <ErrorNotice message={zh ? "前缀必须是完整的十六进制字节。" : "Prefix must contain complete hex bytes."} /> : null}
      <pre className="min-h-28 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-center font-mono text-sm">
        {output}
      </pre>
      <div className="flex justify-center gap-3">
        <button
          type="button"
          className="button-secondary"
          disabled={!valid}
          onClick={() => setNonce((value) => value + 1)}
        >
          {zh ? "重新生成" : "Refresh"}
        </button>
        <CopyButton value={output} label={copy.copy} />
      </div>
    </div>
  );
}
