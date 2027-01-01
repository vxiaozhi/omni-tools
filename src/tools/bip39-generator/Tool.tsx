import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import {
  entropyToMnemonicSafe,
  mnemonicToEntropySafe,
  randomEntropyHex,
  WORD_LISTS,
  type Bip39Language
} from "./logic";

export default function Bip39GeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const initialEntropy = randomEntropyHex();
  const initialMnemonic = entropyToMnemonicSafe(initialEntropy, "English");
  const { state, setState } = usePluginShareState({
    language: "English" as Bip39Language,
    entropy: initialEntropy,
    mnemonic: initialMnemonic.ok ? initialMnemonic.value : ""
  });
  const entropyResult = entropyToMnemonicSafe(state.entropy, state.language);
  const mnemonicResult = mnemonicToEntropySafe(state.mnemonic, state.language);

  const setEntropy = (value: string) => {
    const next = entropyToMnemonicSafe(value, state.language);
    setState({ ...state, entropy: value, mnemonic: next.ok ? next.value : "" });
  };
  const setMnemonic = (value: string) => {
    const next = mnemonicToEntropySafe(value, state.language);
    setState({ ...state, mnemonic: value, entropy: next.ok ? next.value : "" });
  };
  const setLanguage = (language: Bip39Language) => {
    const next = entropyToMnemonicSafe(state.entropy, language);
    setState({ ...state, language, mnemonic: next.ok ? next.value : state.mnemonic });
  };

  return (
    <div className="panel space-y-5 p-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[220px_1fr]">
        <Field label={zh ? "语言" : "Language"}>
          <select
            className="field"
            value={state.language}
            onChange={(event) => setLanguage(event.target.value as Bip39Language)}
          >
            {Object.keys(WORD_LISTS).map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </Field>
        <Field label={zh ? "熵（十六进制）" : "Entropy (hex)"}>
          <div className="flex gap-2">
            <input
              className="field min-w-0 flex-1 font-mono"
              value={state.entropy}
              onChange={(event) => setEntropy(event.target.value)}
            />
            <button
              type="button"
              className="button-secondary"
              onClick={() => setEntropy(randomEntropyHex())}
            >
              {zh ? "重新生成" : "Refresh"}
            </button>
            <CopyButton value={state.entropy} label={copy.copy} />
          </div>
        </Field>
      </div>
      {!entropyResult.ok && state.entropy ? <ErrorNotice message={entropyResult.error} /> : null}

      <Field label={zh ? "助记词" : "Mnemonic"}>
        <textarea
          className="field min-h-36 font-mono"
          value={state.mnemonic}
          onChange={(event) => setMnemonic(event.target.value)}
        />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-600">
          {mnemonicResult.ok
            ? zh ? "助记词有效" : "Valid mnemonic"
            : zh ? "助记词无效" : "Invalid mnemonic"}
        </p>
        <div className="flex flex-wrap gap-2">
          <CopyButton value={state.mnemonic} label={copy.copy} />
          <DownloadButton value={state.mnemonic} filename="bip39-mnemonic.txt" label={copy.download} />
        </div>
      </div>
    </div>
  );
}
