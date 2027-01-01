import { useMemo } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import {
  getCountryOptions,
  getDefaultCountryCode,
  parsePhone
} from "./logic";

export default function PhoneParserAndFormatterTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const countryOptions = useMemo(() => getCountryOptions(), []);
  const defaultCountry = useMemo(
    () =>
      getDefaultCountryCode(
        typeof navigator === "undefined" ? "en-US" : navigator.language,
        "FR"
      ),
    []
  );
  const { state, setState } = usePluginShareState({
    phone: "",
    country: defaultCountry
  });
  const result = parsePhone(state.phone, state.country);

  return (
    <div className="space-y-5">
      <div className="panel grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
        <Field label={zh ? "默认国家/地区" : "Default country code"}>
          <select
            className="field"
            value={state.country}
            onChange={(event) =>
              setState({ ...state, country: event.target.value as typeof state.country })
            }
          >
            {countryOptions.map((country) => (
              <option key={country.value} value={country.value}>
                {country.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label={zh ? "电话号码" : "Phone number"}>
          <input
            className="field font-mono"
            value={state.phone}
            placeholder={zh ? "输入电话号码…" : "Enter a phone number"}
            onChange={(event) => setState({ ...state, phone: event.target.value })}
          />
        </Field>
      </div>
      {!result.ok && state.phone ? <ErrorNotice message={result.error} /> : null}
      {result.ok ? (
        <div className="panel divide-y divide-slate-100">
          {result.details.map((entry, index) => (
            <div key={`${entry.key}-${index}`} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="text-sm font-semibold text-slate-700">{entry.label}</span>
              {entry.value ? (
                <span className="inline-flex items-center gap-2">
                  <code className="font-mono text-sm">{entry.value}</code>
                  <CopyButton value={entry.value} label={copy.copy} />
                </span>
              ) : (
                <span className="text-sm italic text-slate-400">{zh ? "未知" : "Unknown"}</span>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
