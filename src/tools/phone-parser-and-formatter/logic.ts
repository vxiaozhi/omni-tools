import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumber,
  type CountryCode,
  type PhoneNumberType
} from "libphonenumber-js/max";
import { byIso } from "country-code-lookup";

const typeLabels: Record<PhoneNumberType, string> = {
  MOBILE: "Mobile",
  FIXED_LINE: "Fixed line",
  FIXED_LINE_OR_MOBILE: "Fixed line or mobile",
  PERSONAL_NUMBER: "Personal number",
  PREMIUM_RATE: "Premium rate",
  SHARED_COST: "Shared cost",
  TOLL_FREE: "Toll free",
  UAN: "Universal access number",
  VOICEMAIL: "Voicemail",
  VOIP: "VoIP",
  PAGER: "Pager"
};

export interface PhoneDetails {
  key: string;
  label: string;
  value: string | undefined;
}

export type PhoneResult = { ok: true; details: PhoneDetails[] } | { ok: false; error: string };

export function getFullCountryName(countryCode: string | undefined): string | undefined {
  if (!countryCode) return undefined;
  return byIso(countryCode)?.country;
}

export function getDefaultCountryCode(locale = "en-US", fallback: CountryCode = "FR"): CountryCode {
  const region = locale.split("-")[1]?.toUpperCase();
  if (!region) return fallback;
  const match = getCountries().find((country) => country === region);
  return match ?? fallback;
}

export function getCountryOptions(): { label: string; value: CountryCode }[] {
  return getCountries().map((code) => ({
    value: code,
    label: `${getFullCountryName(code) ?? code} (+${getCountryCallingCode(code)})`
  }));
}

export function parsePhone(rawPhone: string, defaultCountry: CountryCode = "FR"): PhoneResult {
  const trimmed = rawPhone.trim();
  if (!trimmed) return { ok: false, error: "Enter a phone number" };
  if (/[^0-9 +\-()]/.test(trimmed)) return { ok: false, error: "Invalid phone number" };
  try {
    const parsed = parsePhoneNumber(trimmed, defaultCountry);
    const type = parsed.getType();
    const details: PhoneDetails[] = [
      { key: "countryCode", label: "Country", value: parsed.country },
      { key: "country", label: "Country", value: getFullCountryName(parsed.country) },
      { key: "callingCode", label: "Country calling code", value: parsed.countryCallingCode },
      { key: "valid", label: "Is valid?", value: parsed.isValid() ? "Yes" : "No" },
      { key: "possible", label: "Is possible?", value: parsed.isPossible() ? "Yes" : "No" },
      { key: "type", label: "Type", value: type ? typeLabels[type] : undefined },
      { key: "international", label: "International format", value: parsed.formatInternational() },
      { key: "national", label: "National format", value: parsed.formatNational() },
      { key: "e164", label: "E.164 format", value: parsed.format("E.164") },
      { key: "rfc3966", label: "RFC3966 format", value: parsed.format("RFC3966") }
    ];
    return { ok: true, details };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid phone number" };
  }
}
