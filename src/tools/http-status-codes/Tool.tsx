import { useDeferredValue, useState } from "react";
import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { CopyButton, DownloadButton } from "../../plugin-runtime/ui";
import { searchHttpStatusCodes } from "./logic";

export default function HttpStatusCodesTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const categories = searchHttpStatusCodes(deferredQuery);
  const downloadText = categories
    .flatMap(({ category, codes }) => [
      `## ${category}`,
      ...codes.map(
        (entry) =>
          `${entry.code} ${entry.name}: ${entry.description}${entry.type !== "HTTP" ? ` For ${entry.type}.` : ""}`
      ),
      ""
    ])
    .join("\n");

  return (
    <div className="space-y-6">
      <div className="panel space-y-3 p-5">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-slate-700">{zh ? "搜索状态码" : "Search status codes"}</span>
          <input
            className="field"
            value={query}
            placeholder={zh ? "输入状态码、名称或描述…" : "Search by code, name or description…"}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <p className="text-sm text-slate-500">
          {zh ? "支持 HTTP 与 WebDAV 状态码。" : "Includes HTTP and WebDAV status codes."}
        </p>
        <div className="flex justify-end">
          <DownloadButton
            value={downloadText}
            filename="http-status-codes.txt"
            label={copy.download}
          />
        </div>
      </div>
      {categories.length === 0 ? (
        <div className="panel p-8 text-center text-slate-500">{zh ? "没有匹配的状态码。" : "No matching status codes."}</div>
      ) : null}
      {categories.map(({ category, codes }) => (
        <section key={category} className="space-y-3">
          <h2 className="text-lg font-bold capitalize">
            {category.startsWith("Search") && zh ? "搜索结果" : category}
          </h2>
          <div className="space-y-2">
            {codes.map((entry) => (
              <article key={entry.code} className="panel flex items-start justify-between gap-4 p-4">
                <div className="space-y-1">
                  <h3 className="font-bold">
                    {entry.code} {entry.name}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    {entry.description} {entry.type !== "HTTP" ? `For ${entry.type}.` : ""}
                  </p>
                </div>
                <CopyButton value={`${entry.code} ${entry.name}`} label={copy.copy} />
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
