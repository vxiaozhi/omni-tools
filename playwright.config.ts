import fs from "node:fs";
import { defineConfig } from "@playwright/test";

const localChromium =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ||
  ["/usr/bin/chromium-browser", "/usr/bin/chromium", "/snap/bin/chromium"].find((candidate) =>
    fs.existsSync(candidate)
  );

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 2 : 0,
  timeout: 30_000,
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "retain-on-failure",
    launchOptions: {
      ...(localChromium ? { executablePath: localChromium } : {}),
      args: [
        "--use-fake-device-for-media-stream",
        "--use-fake-ui-for-media-stream"
      ]
    }
  },
  webServer: {
    command: "node scripts/serve-static.mjs",
    url: "http://127.0.0.1:4173/healthz",
    reuseExistingServer: !process.env.CI,
    timeout: 15_000,
    env: {
      PORT: "4173",
      STATIC_ROOT: "dist"
    }
  }
});
