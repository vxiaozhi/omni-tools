import DOMPurify from "dompurify";
import MarkdownIt from "markdown-it";
import { useMemo } from "react";

const markdown = new MarkdownIt({ html: false, linkify: false, breaks: true });

export function MarkdownMemo({
  source,
  className = ""
}: {
  source: string;
  className?: string;
}) {
  const html = useMemo(() => DOMPurify.sanitize(markdown.render(source)), [source]);
  return (
    <article
      className={`memo-panel max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
