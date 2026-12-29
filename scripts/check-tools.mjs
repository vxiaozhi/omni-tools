import { discoverTools } from "./tools.mjs";

const tools = discoverTools();
for (const tool of tools) {
  if (!tool.i18n.en || !tool.i18n.zh) {
    throw new Error(`Missing locales for ${tool.slug}`);
  }
}
console.log(`Validated ${tools.length} isolated tools`);
