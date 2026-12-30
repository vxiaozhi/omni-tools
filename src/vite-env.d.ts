/// <reference types="vite/client" />

declare module "virtual:tools-manifest" {
  import type { CatalogPlugin } from "@omnitools/host-protocol";
  const plugins: CatalogPlugin[];
  export default plugins;
}

declare module "virtual:plugin-catalog" {
  import type { CatalogPlugin } from "@omnitools/host-protocol";
  const plugins: CatalogPlugin[];
  export default plugins;
}
