import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { computeHmac, HMAC_ALGORITHMS, type HmacAlgorithm, type OutputEncoding } from "./logic";

export default function HmacGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{ text: "", secret: "", algorithm: "SHA256" as HmacAlgorithm, encoding: "Hex" as OutputEncoding }}
      inputKey="text"
      transform={(state) =>
        state.secret
          ? { ok: true, value: computeHmac(state.text, state.secret, state.algorithm, state.encoding) }
          : { ok: false, error: zh ? "请输入密钥。" : "Secret key is required." }
      }
      inputLabel={zh ? "待计算文本" : "Plain text"}
      outputLabel={zh ? "HMAC 结果" : "HMAC output"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "hmac.txt"}
      placeholder={zh ? "输入文本…" : "Text to compute HMAC…"}
      renderOptions={({ state, setState }) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">
              {zh ? "密钥" : "Secret key"}
            </span>
            <input
              className="field"
              value={state.secret}
              onChange={(event) => setState({ ...state, secret: event.target.value })}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">
              {zh ? "算法" : "Algorithm"}
            </span>
            <select
              className="field"
              value={state.algorithm}
              onChange={(event) => setState({ ...state, algorithm: event.target.value as HmacAlgorithm })}
            >
              {Object.keys(HMAC_ALGORITHMS).map((algorithm) => (
                <option key={algorithm}>{algorithm}</option>
              ))}
            </select>
          </label>
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-sm font-semibold text-slate-700">
              {zh ? "输出编码" : "Output encoding"}
            </span>
            <select
              className="field"
              value={state.encoding}
              onChange={(event) => setState({ ...state, encoding: event.target.value as OutputEncoding })}
            >
              {(["Hex", "Base64", "Base64url", "Bin"] as OutputEncoding[]).map((encoding) => (
                <option key={encoding}>{encoding}</option>
              ))}
            </select>
          </label>
        </div>
      )}
    />
  );
}
