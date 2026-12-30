import { createContext, useContext } from "react";
import type { HostRuntime, Route } from "./types";

export interface HostContextValue {
  route: Route;
  runtime: HostRuntime;
}

export const HostContext = createContext<HostContextValue | null>(null);

export function useHost(): HostContextValue {
  const value = useContext(HostContext);
  if (!value) throw new Error("useHost must be used inside HostContext");
  return value;
}
