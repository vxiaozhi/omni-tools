export interface DeviceInformation {
  userAgent: string;
  language: string;
  languages: readonly string[];
  platform: string;
  vendor: string;
  hardwareConcurrency: number;
  deviceMemory: number | null;
  viewport: { width: number; height: number };
  screen: { width: number; height: number; colorDepth: number };
  timezone: string;
  touchPoints: number;
}

export function getDeviceInformation(
  nav: Navigator = navigator,
  screenInfo: Screen = screen,
  viewport = { width: window.innerWidth, height: window.innerHeight }
): DeviceInformation {
  const memory = (nav as Navigator & { deviceMemory?: number }).deviceMemory;
  return {
    userAgent: nav.userAgent,
    language: nav.language,
    languages: [...(nav.languages ?? [])],
    platform: nav.platform,
    vendor: nav.vendor,
    hardwareConcurrency: nav.hardwareConcurrency ?? 0,
    deviceMemory: memory ?? null,
    viewport,
    screen: { width: screenInfo.width, height: screenInfo.height, colorDepth: screenInfo.colorDepth },
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    touchPoints: nav.maxTouchPoints ?? 0
  };
}
