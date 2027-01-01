import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { CRON_HELPERS, describeCron } from "./logic";

export default function CrontabGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    cron: "40 * * * *",
    verbose: true,
    use24HourTimeFormat: true,
    dayOfWeekStartIndexZero: true
  });
  const result = describeCron(state.cron, {
    verbose: state.verbose,
    use24HourTimeFormat: state.use24HourTimeFormat,
    dayOfWeekStartIndexZero: state.dayOfWeekStartIndexZero
  });

  return (
    <div className="space-y-5">
      <div className="panel space-y-5 p-5">
        <Field label={zh ? "Cron 表达式" : "Cron expression"}>
          <input
            className="field text-center font-mono text-2xl"
            value={state.cron}
            placeholder="* * * * *"
            onChange={(event) => setState({ ...state, cron: event.target.value })}
          />
        </Field>
        {result.ok ? (
          <div className="flex flex-wrap items-center justify-center gap-3 text-center">
            <p className="text-xl font-semibold text-slate-800">{result.value}</p>
            <CopyButton value={result.value} label={copy.copy} />
          </div>
        ) : (
          <ErrorNotice message={result.error} />
        )}
        <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={state.verbose}
              onChange={(event) => setState({ ...state, verbose: event.target.checked })}
            />
            {zh ? "详细描述" : "Verbose"}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={state.use24HourTimeFormat}
              onChange={(event) => setState({ ...state, use24HourTimeFormat: event.target.checked })}
            />
            {zh ? "24 小时制" : "24-hour time"}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={state.dayOfWeekStartIndexZero}
              onChange={(event) =>
                setState({ ...state, dayOfWeekStartIndexZero: event.target.checked })
              }
            />
            {zh ? "星期从 0 开始" : "Days start at 0"}
          </label>
        </div>
      </div>
      <div className="panel space-y-4 p-5">
        <pre className="overflow-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100">
          {"┌──────────── [optional] seconds (0 - 59)\n| ┌────────── minute (0 - 59)\n| | ┌──────── hour (0 - 23)\n| | | ┌────── day of month (1 - 31)\n| | | | ┌──── month (1 - 12) or jan,feb,mar...\n| | | | | ┌── day of week (0 - 6, Sunday=0)\n| | | | | |\n* * * * * * command"}
        </pre>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-2">Symbol</th>
                <th className="p-2">Meaning</th>
                <th className="p-2">Example</th>
                <th className="p-2">Equivalent</th>
              </tr>
            </thead>
            <tbody>
              {CRON_HELPERS.map(([symbol, meaning, example, equivalent]) => (
                <tr key={symbol} className="border-b border-slate-100">
                  <td className="p-2 font-mono font-semibold">{symbol}</td>
                  <td className="p-2">{meaning}</td>
                  <td className="p-2 font-mono">{example}</td>
                  <td className="p-2 font-mono">{equivalent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
