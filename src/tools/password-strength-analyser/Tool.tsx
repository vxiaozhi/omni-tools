import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { Field } from "../../plugin-runtime/ui";
import { getPasswordCrackTimeEstimation } from "./logic";

export default function PasswordStrengthAnalyserTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ password: "" });
  const result = getPasswordCrackTimeEstimation(state.password);
  return (
    <div className="panel space-y-5 p-5">
      <Field label={zh ? "密码" : "Password"} hint={zh ? "仅在当前浏览器内计算，不会上传。" : "Calculated only in this browser; nothing is uploaded."}>
        <input
          className="field font-mono"
          type="password"
          value={state.password}
          placeholder={copy.input}
          onChange={(event) => setState({ password: event.target.value })}
        />
      </Field>
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center">
        <p className="text-sm text-slate-500">
          {zh ? "暴力破解预估时间" : "Estimated brute-force duration"}
        </p>
        <p className="mt-2 text-2xl font-extrabold text-ink">{result.crackDurationFormatted}</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          [zh ? "密码长度" : "Password length", result.passwordLength],
          [zh ? "熵" : "Entropy", Math.round(result.entropy * 100) / 100],
          [zh ? "字符集大小" : "Character set size", result.charsetLength],
          [zh ? "评分" : "Score", `${Math.round(result.score * 100)} / 100`]
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{label}</p>
            <p className="mt-1 font-mono text-lg font-bold">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
