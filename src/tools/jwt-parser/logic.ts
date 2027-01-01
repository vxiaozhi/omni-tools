import jwtDecode from "jwt-decode";

export function decodeJwt(token: string): { ok: true; value: string } | { ok: false; error: string } {
  try {
    const header = jwtDecode<Record<string, unknown>>(token, { header: true });
    const payload = jwtDecode<Record<string, unknown>>(token);
    return {
      ok: true,
      value: `Header:\n${JSON.stringify(header, null, 2)}\n\nPayload:\n${JSON.stringify(payload, null, 2)}`
    };
  } catch {
    return { ok: false, error: "Invalid JWT" };
  }
}
