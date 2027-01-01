import DOMPurify from "dompurify";
import MarkdownIt from "markdown-it";

const markdown = new MarkdownIt({ html: false, linkify: true, breaks: true });

export function markdownToHtml(input: string): string {
  return DOMPurify.sanitize(markdown.render(input), {
    USE_PROFILES: { html: true }
  });
}
