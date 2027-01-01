import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { buildKeyUri, generateSecret, generateTOTP, verifyTOTP } from "./logic";

export default function OtpCodeTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [secret] = useState(generateSecret);
  const { state, setState } = usePluginShareState({ secret, token: "" });
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  let code = "";
  let error = "";
  try {
    code = generateTOTP(state.secret, now);
  } catch (failure) {
    error = failure instanceof Error ? failure.message : "Invalid secret";
  }
  const valid = state.token ? verifyTOTP(state.secret, state.token, now) : null;
  const uri = buildKeyUri(state.secret);
  return (
    <div className="panel space-y-5 p-5">
      <Field label={zh ? "Base32 密钥" : "Base32 secret"}>
        <div className="flex flex-wrap gap-2">
          <input
            className="field min-w-0 flex-1 font-mono"
            value={state.secret}
            onChange={(event) => setState({ ...state, secret: event.target.value.toUpperCase() })}
          />
          <button type="button" className="button-secondary" onClick={() => setState({ ...state, secret: generateSecret() })}>
            {zh ? "重新生成" : "Refresh"}
          </button>
          <CopyButton value={state.secret} label={copy.copy} />
        </div>
      </Field>
      {error ? <ErrorNotice message={error} /> : null}
      {!error ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-sm text-slate-500">{zh ? "当前 6 位验证码" : "Current 6-digit code"}</p>
          <p className="mt-2 font-mono text-4xl font-extrabold tracking-[0.3em]">{code}</p>
          <div className="mt-4 flex justify-center">
            <CopyButton value={code} label={copy.copy} />
          </div>
        </div>
      ) : null}
      <Field label={zh ? "验证码验证" : "Verify a code"}>
        <input
          className="field font-mono"
          value={state.token}
          maxLength={6}
          placeholder="000000"
          onChange={(event) => setState({ ...state, token: event.target.value.replace(/\D/g, "") })}
        />
      </Field>
      {valid !== null ? (
        <p className={valid ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>
          {valid ? (zh ? "验证通过" : "Valid code") : zh ? "验证码无效" : "Invalid code"}
        </p>
      ) : null}
      <div className="rounded-xl bg-slate-50 p-3">
        <p className="text-xs font-bold text-slate-500">{zh ? "Key URI" : "Key URI"}</p>
        <p className="mt-1 break-all font-mono text-xs">{uri}</p>
      </div>
    </div>
  );
}
