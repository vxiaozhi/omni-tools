import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { decryptText, encryptText, type EncryptionAlgorithm } from "./logic";

const algorithms: EncryptionAlgorithm[] = ["AES", "TripleDES", "Rabbit", "RC4"];

export default function EncryptionTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    encryptInput: "Lorem ipsum dolor sit amet",
    encryptSecret: "my secret key",
    encryptAlgorithm: "AES" as EncryptionAlgorithm,
    decryptInput: "",
    decryptSecret: "my secret key",
    decryptAlgorithm: "AES" as EncryptionAlgorithm
  });
  const encrypted = encryptText(state.encryptInput, state.encryptSecret, state.encryptAlgorithm);
  const decrypted = decryptText(state.decryptInput, state.decryptSecret, state.decryptAlgorithm);

  return (
    <div className="space-y-5">
      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? "加密" : "Encrypt"}</h2>
        <Field label={zh ? "明文" : "Text"}>
          <textarea
            className="field min-h-28 font-mono"
            value={state.encryptInput}
            onChange={(event) => setState({ ...state, encryptInput: event.target.value })}
          />
        </Field>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label={zh ? "密钥" : "Secret key"}>
            <input
              className="field"
              value={state.encryptSecret}
              onChange={(event) => setState({ ...state, encryptSecret: event.target.value })}
            />
          </Field>
          <Field label={zh ? "算法" : "Algorithm"}>
            <select
              className="field"
              value={state.encryptAlgorithm}
              onChange={(event) =>
                setState({ ...state, encryptAlgorithm: event.target.value as EncryptionAlgorithm })
              }
            >
              {algorithms.map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{zh ? "加密结果" : "Encrypted output"}</h3>
          {encrypted.ok ? (
            <div className="flex flex-wrap gap-2">
              <CopyButton value={encrypted.value} label={copy.copy} />
              <DownloadButton value={encrypted.value} filename="encrypted.txt" label={copy.download} />
            </div>
          ) : null}
        </div>
        {encrypted.ok ? (
          <pre className="whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-4 font-mono text-xs">{encrypted.value}</pre>
        ) : (
          <ErrorNotice message={encrypted.error} />
        )}
      </section>

      <section className="panel space-y-4 p-5">
        <h2 className="font-bold">{zh ? "解密" : "Decrypt"}</h2>
        <Field label={zh ? "密文" : "Encrypted text"}>
          <textarea
            className="field min-h-28 font-mono"
            value={state.decryptInput}
            onChange={(event) => setState({ ...state, decryptInput: event.target.value })}
          />
        </Field>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label={zh ? "密钥" : "Secret key"}>
            <input
              className="field"
              value={state.decryptSecret}
              onChange={(event) => setState({ ...state, decryptSecret: event.target.value })}
            />
          </Field>
          <Field label={zh ? "算法" : "Algorithm"}>
            <select
              className="field"
              value={state.decryptAlgorithm}
              onChange={(event) =>
                setState({ ...state, decryptAlgorithm: event.target.value as EncryptionAlgorithm })
              }
            >
              {algorithms.map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
        </div>
        {decrypted.ok ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{zh ? "解密结果" : "Decrypted output"}</h3>
              <div className="flex flex-wrap gap-2">
                <CopyButton value={decrypted.value} label={copy.copy} />
                <DownloadButton value={decrypted.value} filename="decrypted.txt" label={copy.download} />
              </div>
            </div>
            <pre className="whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-4 font-mono text-sm">{decrypted.value}</pre>
          </>
        ) : (
          <ErrorNotice message={decrypted.error} />
        )}
      </section>
    </div>
  );
}
