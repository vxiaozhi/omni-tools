import { useEffect, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, ErrorNotice, Field } from "../../plugin-runtime/ui";
import { generateRsaKeyPair, type RsaKeyPair } from "./logic";

export default function RsaKeyPairGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({ bits: 2048 });
  const [pair, setPair] = useState<RsaKeyPair | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const refresh = async (bits = state.bits) => {
    setLoading(true);
    setError("");
    try {
      setPair(await generateRsaKeyPair(bits));
    } catch (failure) {
      setPair(null);
      setError(failure instanceof Error ? failure.message : "Unable to generate key pair");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh(2048);
  }, []);

  return (
    <div className="space-y-5">
      <div className="panel flex flex-wrap items-end gap-3 p-5">
        <Field label={zh ? "位数" : "Bits"}>
          <input
            className="field !w-40"
            type="number"
            min={512}
            max={8192}
            step={8}
            value={state.bits}
            onChange={(event) => setState({ bits: Number(event.target.value) })}
          />
        </Field>
        <button
          type="button"
          className="button-primary"
          disabled={loading}
          onClick={() => void refresh()}
        >
          {loading ? (zh ? "生成中…" : "Generating…") : zh ? "生成密钥对" : "Generate key pair"}
        </button>
      </div>
      {error ? <ErrorNotice message={error} /> : null}
      {pair ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {[
            { title: zh ? "公钥" : "Public key", value: pair.publicKeyPem, name: "public-key.pem" },
            { title: zh ? "私钥" : "Private key", value: pair.privateKeyPem, name: "private-key.pem" }
          ].map((item) => (
            <section key={item.title} className="panel space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-bold">{item.title}</h2>
                <div className="flex flex-wrap gap-2">
                  <CopyButton value={item.value} label={copy.copy} />
                  <DownloadButton value={item.value} filename={item.name} label={copy.download} />
                </div>
              </div>
              <textarea className="field min-h-64 font-mono text-xs" value={item.value} readOnly />
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}
