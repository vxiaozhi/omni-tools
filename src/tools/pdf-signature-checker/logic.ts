import verifyPDF from "pdf-signature-reader";

export interface PdfSignatureInfo {
  verified?: boolean;
  authenticity?: boolean;
  integrity?: boolean;
  expired?: boolean;
  meta?: {
    certs?: Array<Record<string, any>>;
    signatureMeta?: Record<string, any>;
  };
}

export function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let index = 0; index < binary.length; index++) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

export function verifyPdfBase64(
  base64: string
): { ok: true; signatures: PdfSignatureInfo[] } | { ok: false; error: string } {
  try {
    const result = verifyPDF(base64ToArrayBuffer(base64));
    const signatures = (result.signatures ?? []) as PdfSignatureInfo[];
    if (!signatures.length) return { ok: false, error: "No signatures found in the PDF" };
    return { ok: true, signatures };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unable to parse the PDF signature"
    };
  }
}
