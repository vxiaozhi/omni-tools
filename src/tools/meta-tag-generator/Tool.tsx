import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, DownloadButton, Field } from "../../plugin-runtime/ui";
import { generateMetaTags } from "./logic";

export default function MetaTagGeneratorTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    title: "",
    description: "",
    url: "",
    image: "",
    type: "website",
    twitterCard: "summary_large_image",
    twitterSite: "",
    twitterCreator: ""
  });
  const output = generateMetaTags(state);
  const field = (key: keyof typeof state, label: string, placeholder = "") => (
    <Field label={label}>
      <input
        className="field"
        value={state[key]}
        placeholder={placeholder}
        onChange={(event) => setState({ ...state, [key]: event.target.value })}
      />
    </Field>
  );
  return (
    <div className="space-y-5">
      <section className="panel grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
        {field("title", zh ? "标题" : "Title")}
        {field("description", zh ? "描述" : "Description")}
        {field("url", zh ? "页面 URL" : "Page URL")}
        {field("image", zh ? "图片 URL" : "Image URL")}
        {field("type", zh ? "页面类型" : "Page type", "website")}
        {field("twitterCard", zh ? "Twitter Card" : "Twitter card", "summary_large_image")}
        {field("twitterSite", zh ? "Twitter 站点账号" : "Twitter site")}
        {field("twitterCreator", zh ? "Twitter 创作者账号" : "Twitter creator")}
      </section>
      <section className="panel space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold">{copy.output}</h2>
          <div className="flex flex-wrap gap-2">
            <CopyButton value={output} label={copy.copy} />
            <DownloadButton value={output} filename="meta-tags.html" label={copy.download} mimeType="text/html" />
          </div>
        </div>
        <pre className="overflow-auto whitespace-pre-wrap break-all rounded-xl bg-slate-50 p-4 font-mono text-xs">{output}</pre>
      </section>
    </div>
  );
}
