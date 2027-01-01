import ouiDatabase from "oui-data";
import { isValidMac, normalizeMac } from "../_shared/mac";

export function lookupMacVendor(macAddress: string): string | undefined {
  if (!isValidMac(macAddress)) return undefined;
  return (ouiDatabase as Record<string, string>)[normalizeMac(macAddress).slice(0, 6)];
}
