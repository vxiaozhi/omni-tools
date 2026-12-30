import { discoverTools, ensureToolArtifacts } from "./tools.mjs";

ensureToolArtifacts();
console.log(`Synced ${discoverTools().length} manifest-driven plugins`);
