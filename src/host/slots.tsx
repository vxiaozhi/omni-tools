import {
  HOST_PROTOCOL_VERSION,
  SLOT_CLEARED_EVENT,
  SLOT_READY_EVENT,
  type HostSlot as HostSlotName
} from "@omnitools/host-protocol";
import { useEffect, useRef, type ReactNode } from "react";

export function HostSlot({
  name,
  pluginId,
  children
}: {
  name: HostSlotName;
  pluginId?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.dataset.omnitoolsSlot = name;
    if (pluginId) element.dataset.pluginId = pluginId;
    const detail = {
      protocolVersion: HOST_PROTOCOL_VERSION,
      name,
      pluginId,
      element
    };
    window.dispatchEvent(new CustomEvent(SLOT_READY_EVENT, { detail }));
    return () => {
      window.dispatchEvent(new CustomEvent(SLOT_CLEARED_EVENT, { detail }));
    };
  }, [name, pluginId]);

  return (
    <div
      ref={ref}
      data-omnitools-slot={name}
      data-plugin-id={pluginId}
      className="contents"
    >
      {children}
    </div>
  );
}
