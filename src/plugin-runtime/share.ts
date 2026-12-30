import { useCallback, useEffect, useRef, useState } from "react";
import { usePluginContext } from "./context";

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function usePluginShareState<T extends Record<string, unknown>>(fallback: T) {
  const { client, initialization } = usePluginContext();
  const [state, setState] = useState<T>(() => {
    const initial = initialization.initialState;
    return isObject(initial) ? ({ ...fallback, ...initial } as T) : fallback;
  });
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(
    () =>
      client.setShareProvider(() => {
        const current = stateRef.current;
        return isObject(current) ? current : {};
      }),
    [client]
  );

  const update = useCallback((next: T) => setState(next), []);
  return { state, setState: update };
}
