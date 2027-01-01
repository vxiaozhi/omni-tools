import { useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton, ErrorNotice, LoadFileButton } from "../../plugin-runtime/ui";
import { verifyPdfBase64, type PdfSignatureInfo } from "./logic";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function PdfSignatureCheckerTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const [signatures, setSignatures] = useState<PdfSignatureInfo[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFile = (result: { name: string; size: number; base64?: string }) => {
    setFile({ name: result.name, size: result.size });
    setError("");
    setLoading(true);
    const parsed = verifyPdfBase64(result.base64 ?? "");
    if (parsed.ok) {
      setSignatures(parsed.signatures);
    } else {
      setSignatures([]);
      setError(parsed.error);
    }
    setLoading(false);
  };

  return (
    <div className="panel space-y-5 p-5">
      <div className="flex flex-wrap items-center gap-3">
        <LoadFileButton
          label={zh ? "选择 PDF 文件" : "Choose PDF file"}
          accept=".pdf,application/pdf"
          mode="base64"
          onFile={handleFile}
        />
        {file ? (
          <p className="text-sm text-slate-600">
            {file.name} · {formatBytes(file.size)}
          </p>
        ) : null}
        {loading ? <p className="text-sm text-slate-500">{zh ? "解析中…" : "Parsing…"}</p> : null}
      </div>
      {error ? <ErrorNotice message={error} /> : null}
      {signatures.map((signature, index) => (
        <section key={index} className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="font-bold">{zh ? `签名 ${index + 1}` : `Signature ${index + 1}`}</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <span>{zh ? "已验证" : "Verified"}: {String(signature.verified)}</span>
            <span>{zh ? "真实性" : "Authenticity"}: {String(signature.authenticity)}</span>
            <span>{zh ? "完整性" : "Integrity"}: {String(signature.integrity)}</span>
            <span>{zh ? "已过期" : "Expired"}: {String(signature.expired)}</span>
          </div>
          {signature.meta?.certs?.map((certificate, certIndex) => (
            <details key={certIndex} className="rounded-xl bg-white p-3">
              <summary className="cursor-pointer font-semibold">
                {zh ? `证书 ${certIndex + 1}` : `Certificate ${certIndex + 1}`}
              </summary>
              <div className="mt-3 space-y-2 text-xs">
                <p>{zh ? "签发对象" : "Issued to"}: {String(certificate.issuedTo?.commonName ?? "")}</p>
                <p>{zh ? "签发者" : "Issued by"}: {String(certificate.issuedBy?.commonName ?? "")}</p>
                <p>{zh ? "有效期" : "Validity"}: {String(certificate.validityPeriod?.notBefore ?? "")} → {String(certificate.validityPeriod?.notAfter ?? "")}</p>
                {certificate.pemCertificate ? (
                  <>
                    <CopyButton value={String(certificate.pemCertificate)} label={copy.copy} />
                    <pre className="max-h-48 overflow-auto whitespace-pre-wrap break-all rounded-lg bg-slate-50 p-2 font-mono">{String(certificate.pemCertificate)}</pre>
                  </>
                ) : null}
              </div>
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}
