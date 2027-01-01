import mimeDb from "mime-db";

type MimeEntry = {
  source?: "iana" | "apache" | "nginx";
  extensions?: string[];
};

const database = mimeDb as Record<string, MimeEntry>;
const preference: Array<MimeEntry["source"]> = ["nginx", "apache", undefined, "iana"];
const extensionToMime: Record<string, string> = {};

for (const [mimeType, entry] of Object.entries(database)) {
  for (const extension of entry.extensions ?? []) {
    const previous = extensionToMime[extension];
    if (previous) {
      const from = preference.indexOf(database[previous]?.source);
      const to = preference.indexOf(entry.source);
      if (
        previous !== "application/octet-stream" &&
        (from > to || (from === to && previous.startsWith("application/")))
      ) {
        continue;
      }
    }
    extensionToMime[extension] = mimeType;
  }
}

export function lookupMimeType(extension: string): string {
  const normalized = extension.trim().replace(/^\./, "").toLowerCase();
  return normalized ? String(extensionToMime[normalized] ?? "") : "";
}

export function lookupExtensions(mimeType: string): string[] {
  return [...(database[mimeType.trim().toLowerCase()]?.extensions ?? [])];
}
