import { createPluginClient } from "@omnitools/host-protocol/sdk";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { PluginContext } from "./context";

export function PluginRoot({ pluginId, children }: { pluginId: string; children: ReactNode }) {
  const client = useMemo(() => createPluginClient(pluginId), [pluginId]);
  const [initialization, setInitialization] = useState<
    Awaited<typeof client.ready> | null
  >(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    client.ready
      .then((value) => {
        if (active) setInitialization(value);
      })
      .catch((failure: unknown) => {
        if (active) setError(failure instanceof Error ? failure.message : "Unable to initialize plugin");
      });
    return () => {
      active = false;
    };
  }, [client]);

  if (error) {
    return (
      <div role="alert" className="m-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
        {error}
      </div>
    );
  }

  if (!initialization) {
    return (
      <div className="m-4 animate-pulse rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
        Loading sandbox…
      </div>
    );
  }

  return (
    <PluginContext.Provider value={{ client, initialization }}>
      {children}
    </PluginContext.Provider>
  );
}
