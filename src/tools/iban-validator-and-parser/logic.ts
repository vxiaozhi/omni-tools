import {
  extractIBAN,
  friendlyFormatIBAN,
  isQRIBAN,
  validateIBAN,
  ValidationErrorsIBAN
} from "ibantools";

const errorMessages: Record<ValidationErrorsIBAN, string> = {
  [ValidationErrorsIBAN.NoIBANProvided]: "No IBAN provided",
  [ValidationErrorsIBAN.NoIBANCountry]: "No IBAN country",
  [ValidationErrorsIBAN.WrongBBANLength]: "Wrong BBAN length",
  [ValidationErrorsIBAN.WrongBBANFormat]: "Wrong BBAN format",
  [ValidationErrorsIBAN.ChecksumNotNumber]: "Checksum is not a number",
  [ValidationErrorsIBAN.WrongIBANChecksum]: "Wrong IBAN checksum",
  [ValidationErrorsIBAN.WrongAccountBankBranchChecksum]: "Wrong account bank branch checksum",
  [ValidationErrorsIBAN.QRIBANNotAllowed]: "QR-IBAN not allowed"
};

export interface IbanInfo {
  valid: boolean;
  errors: string[];
  qrIban: boolean;
  countryCode: string | undefined;
  bban: string | undefined;
  friendly: string | null;
}

export function normalizeIban(value: string): string {
  return value.toUpperCase().replace(/[\s-]/g, "");
}

export function getFriendlyIbanErrors(errorCodes: ValidationErrorsIBAN[]): string[] {
  return errorCodes.map((code) => errorMessages[code]).filter(Boolean);
}

export function inspectIban(rawIban: string): IbanInfo | null {
  const iban = normalizeIban(rawIban);
  if (!iban) return null;
  const validation = validateIBAN(iban);
  const extracted = extractIBAN(iban);
  let qrIban = false;
  try {
    qrIban = isQRIBAN(iban);
  } catch {
    qrIban = false;
  }
  return {
    valid: validation.valid,
    errors: getFriendlyIbanErrors(validation.errorCodes),
    qrIban,
    countryCode: extracted.countryCode,
    bban: extracted.bban,
    friendly: friendlyFormatIBAN(iban)
  };
}

export const IBAN_EXAMPLES = [
  "FR7630006000011234567890189",
  "DE89370400440532013000",
  "GB29NWBK60161331926819"
];
