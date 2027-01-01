export interface HtmlDocumentState {
  html: string;
}

export function normalizeEditorHtml(html: string): string {
  return html.trim() || "<p></p>";
}

export function formatHtmlSource(html: string): Promise<string> {
  const source = normalizeEditorHtml(html);
  return import("prettier")
    .then(async ({ format }) => {
      const parser = await import("prettier/plugins/html");
      return format(source, { parser: "html", plugins: [parser] });
    })
    .catch(() => source);
}
