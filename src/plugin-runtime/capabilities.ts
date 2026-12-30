import type {
  Capability,
  CapabilityPayloadMap,
  CapabilityResultDataMap
} from "@omnitools/host-protocol";
import { useCallback, useState } from "react";
import { usePluginContext } from "./context";

export function usePluginCapability<K extends Capability>(capability: K) {
  const { client, initialization } = usePluginContext();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(
    async (payload: CapabilityPayloadMap[K]): Promise<CapabilityResultDataMap[K] | null> => {
      if (!initialization.capabilities.includes(capability)) {
        setError(`Capability ${capability} is unavailable`);
        return null;
      }
      setPending(true);
      setError(null);
      try {
        return await client.requestCapability(capability, payload);
      } catch (failure) {
        setError(failure instanceof Error ? failure.message : "The host rejected this action");
        return null;
      } finally {
        setPending(false);
      }
    },
    [capability, client, initialization.capabilities]
  );

  return { request, pending, error };
}
