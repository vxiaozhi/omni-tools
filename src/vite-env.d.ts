/// <reference types="vite/client" />

declare module "virtual:tools-manifest" {
  import type { CatalogTool } from "./framework/types";
  const tools: CatalogTool[];
  export default tools;
}
