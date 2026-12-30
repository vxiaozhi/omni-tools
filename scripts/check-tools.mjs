import { discoverTools } from "./tools.mjs";

const tools = discoverTools();
for (const tool of tools) {
  if (!tool.manifest.i18n.en || !tool.manifest.i18n.zh) {
    throw new Error(`Missing locales for ${tool.manifest.pluginId}`);
  }
}
console.log(`Validated ${tools.length} manifest-driven plugins`);
