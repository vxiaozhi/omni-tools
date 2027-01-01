import formatXml from "xml-formatter";

export type XmlFormatResult = { ok: true; value: string } | { ok: false; error: string };

export function formatXmlInput(input: string, indentation = "  ", collapseContent = false): XmlFormatResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: true, value: "" };
  try {
    return {
      ok: true,
      value: formatXml(trimmed, {
        indentation,
        collapseContent,
        lineSeparator: "\n",
        throwOnFailure: true,
        strictMode: true
      })
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid XML" };
  }
}

export function isValidXml(input: string): boolean {
  return formatXmlInput(input).ok;
}
