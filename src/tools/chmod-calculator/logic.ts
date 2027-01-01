export type ChmodScope = "read" | "write" | "execute";
export type ChmodGroup = "owner" | "group" | "public";

export interface ChmodPermissions {
  owner: Record<ChmodScope, boolean>;
  group: Record<ChmodScope, boolean>;
  public: Record<ChmodScope, boolean>;
}

const weights: Record<ChmodScope, number> = { read: 4, write: 2, execute: 1 };
const symbols: Record<ChmodScope, string> = { read: "r", write: "w", execute: "x" };
const scopes: ChmodScope[] = ["read", "write", "execute"];
const groups: ChmodGroup[] = ["owner", "group", "public"];

export function computeChmodOctal(permissions: ChmodPermissions): string {
  return groups
    .map((group) =>
      scopes.reduce((total, scope) => total + (permissions[group][scope] ? weights[scope] : 0), 0)
    )
    .join("");
}

export function computeChmodSymbolic(permissions: ChmodPermissions): string {
  return groups
    .map((group) => scopes.map((scope) => (permissions[group][scope] ? symbols[scope] : "-")).join(""))
    .join("");
}
