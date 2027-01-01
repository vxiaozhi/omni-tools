import { normalizeEmail } from "email-normalizer";

export function normalizeEmailLine(rawEmail: string): string {
  const email = rawEmail.trim();
  if (!email) return "";
  try {
    return normalizeEmail({ email });
  } catch {
    return `Unable to parse email: ${email}`;
  }
}

export function normalizeEmailList(input: string): string {
  if (!input) return "";
  return input.split(/\r?\n/).map(normalizeEmailLine).join("\n");
}
