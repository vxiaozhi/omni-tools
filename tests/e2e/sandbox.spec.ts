import fs from "node:fs";
import { expect, test } from "@playwright/test";

test.describe("static OmniTools site", () => {
  test("serves real localized routes without rewrites", async ({ page }) => {
    const backendRequests: string[] = [];
    page.on("request", (request) => {
      if (new URL(request.url()).pathname.startsWith("/api/")) {
        backendRequests.push(request.url());
      }
    });

    await page.goto("/");
    await expect(page.locator("h1")).toContainText("Fast, private tools");
    await expect(page.locator("[data-tool-grid] article").first()).toBeVisible();

    const catalogResponse = await page.request.get("/tools.json");
    expect(catalogResponse.ok()).toBe(true);
    const catalog = await catalogResponse.json();
    expect(catalog.hostProtocol).toBe("1.1.0");
    expect(catalog.plugins).toHaveLength(586);

    await page.goto("/zh/");
    await expect(page.locator("h1")).toContainText("快速、私密");
    await expect(page.locator("html")).toHaveAttribute("lang", "zh");

    await page.goto("/tools/json-viewer");
    await expect(page.locator("h1")).toContainText("JSON Viewer & Formatter");
    await expect(page.locator("[data-omnitools-plugin-frame]")).toHaveAttribute(
      "src",
      "/plugins/json-viewer/index.html"
    );

    await page.goto("/zh/tools/json-viewer");
    await expect(page.locator("h1")).toContainText("JSON 查看与格式化");

    const missing = await page.goto("/does-not-exist");
    expect(missing?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("not available");
    expect(backendRequests).toEqual([]);
  });

  test("isolates the plugin in an opaque sandbox with no network or host access", async ({
    page
  }) => {
    await page.goto("/tools/json-viewer");
    const frameElement = page.locator('[data-omnitools-plugin-frame="json-viewer"]');
    await expect(frameElement).toHaveAttribute("sandbox", "allow-scripts");
    await expect(frameElement).toHaveAttribute("referrerpolicy", "no-referrer");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="json-viewer"]');
    await expect(frame.locator("textarea")).toBeVisible();

    const pluginFrame = page.frame({ url: /\/plugins\/json-viewer\/index\.html/ });
    expect(pluginFrame).not.toBeNull();
    const result = await pluginFrame!.evaluate(async () => {
      let storage = "allowed";
      try {
        window.localStorage.getItem("probe");
      } catch {
        storage = "blocked";
      }
      let parentDom = "allowed";
      try {
        void window.parent.document.body;
      } catch {
        parentDom = "blocked";
      }
      let cookie = "allowed";
      try {
        cookie = document.cookie ? "value" : "empty";
      } catch {
        cookie = "blocked";
      }
      let fetchBlocked = false;
      try {
        await fetch("/api/v1/probe");
      } catch {
        fetchBlocked = true;
      }
      let socketBlocked = true;
      try {
        socketBlocked = await new Promise<boolean>((resolve) => {
          const socket = new WebSocket(
            `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}/probe`
          );
          socket.addEventListener("open", () => {
            socket.close();
            resolve(false);
          });
          socket.addEventListener("error", () => resolve(true));
          window.setTimeout(() => resolve(true), 1000);
        });
      } catch {
        socketBlocked = true;
      }
      const externalScriptBlocked = await new Promise<boolean>((resolve) => {
        const script = document.createElement("script");
        script.src = "https://example.com/external.js";
        script.onload = () => resolve(false);
        script.onerror = () => resolve(true);
        document.head.appendChild(script);
        window.setTimeout(() => resolve(true), 1000);
      });
      let eventSourceBlocked = true;
      try {
        eventSourceBlocked = await new Promise<boolean>((resolve) => {
          const source = new EventSource("/api/v1/events");
          source.addEventListener("open", () => {
            source.close();
            resolve(false);
          });
          source.addEventListener("error", () => {
            source.close();
            resolve(true);
          });
          window.setTimeout(() => {
            source.close();
            resolve(true);
          }, 1000);
        });
      } catch {
        eventSourceBlocked = true;
      }
      const popup = window.open("https://example.com");
      let cameraBlocked = false;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch {
        cameraBlocked = true;
      }
      let topBlocked = false;
      try {
        window.top.location.href = "https://example.com";
      } catch {
        // Sandboxes without allow-top-navigation reject this access.
        topBlocked = true;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
      return {
        origin: window.origin,
        storage,
        parentDom,
        cookie,
        fetchBlocked,
        socketBlocked,
        externalScriptBlocked,
        eventSourceBlocked,
        cameraBlocked,
        popup,
        topBlocked
      };
    });
    expect(page.url()).toBe("http://127.0.0.1:4173/tools/json-viewer");
    expect(result.origin).toBe("null");
    expect(result.storage).toBe("blocked");
    expect(result.parentDom).toBe("blocked");
    expect(result.cookie).toBe("blocked");
    expect(result.fetchBlocked).toBe(true);
    expect(result.socketBlocked).toBe(true);
    expect(result.externalScriptBlocked).toBe(true);
    expect(result.eventSourceBlocked).toBe(true);
    expect(result.cameraBlocked).toBe(true);
    expect(result.popup).toBeNull();
    expect(result.topBlocked).toBe(true);
  });

  test("mediates file, clipboard and download capabilities through explicit host actions", async ({
    page,
    context
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"], {
      origin: "http://127.0.0.1:4173"
    });
    await page.goto("/tools/json-viewer");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="json-viewer"]');
    await expect(frame.locator("textarea")).toBeVisible();

    await frame.getByRole("button", { name: "Load JSON file" }).click();
    const fileTray = page.locator('[data-capability-tray="file.read"]');
    await expect(fileTray).toBeVisible();
    const chooserPromise = page.waitForEvent("filechooser");
    await fileTray.locator("label").click();
    const chooser = await chooserPromise;
    await chooser.setFiles({
      name: "sample.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"b":2,"a":1}')
    });
    await expect(frame.locator("textarea")).toHaveValue('{"b":2,"a":1}');
    await expect(frame.locator("pre").first()).toContainText('"b": 2');

    await frame.getByRole("button", { name: "Copy output" }).click();
    const copyTray = page.locator('[data-capability-tray="clipboard.write"]');
    await expect(copyTray).toBeVisible();
    await copyTray.getByRole("button", { name: "Allow copy" }).click();
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toContain('"b": 2');

    await frame.getByRole("button", { name: "Download JSON" }).click();
    const downloadTray = page.locator('[data-capability-tray="download.create"]');
    await expect(downloadTray).toBeVisible();
    const downloadPromise = page.waitForEvent("download");
    await downloadTray.getByRole("button", { name: "Allow download" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("omnitools-format.json");
    const saved = await download.path();
    expect(fs.readFileSync(saved!, "utf8")).toContain('"b": 2');
  });

  test("supports binary file reads and downloads with safe media MIME types", async ({ page }) => {
    const bytes = Buffer.from("iVBORw0KGgo=", "base64");
    await page.goto("/tools/base64-file-converter");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="base64-file-converter"]');
    await expect(frame.getByRole("button", { name: "Choose any file" })).toBeVisible();
    await frame.getByRole("button", { name: "Choose any file" }).click();
    const fileTray = page.locator('[data-capability-tray="file.read"]');
    await expect(fileTray).toBeVisible();
    const chooserPromise = page.waitForEvent("filechooser");
    await fileTray.locator("label").click();
    const chooser = await chooserPromise;
    await chooser.setFiles({
      name: "pixel.png",
      mimeType: "image/png",
      buffer: bytes
    });

    await expect(frame.getByText("MIME: image/png")).toBeVisible();
    await expect(frame.locator("img[alt=preview]")).toBeVisible();
    await frame.getByRole("button", { name: "Download" }).first().click();
    const downloadTray = page.locator('[data-capability-tray="download.create"]');
    await expect(downloadTray).toBeVisible();
    const downloadPromise = page.waitForEvent("download");
    await downloadTray.getByRole("button", { name: "Allow download" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("pixel.png");
    const saved = await download.path();
    expect(fs.readFileSync(saved!)).toEqual(bytes);
  });

  test("keeps reference tools searchable and routes downloads through the host", async ({ page }) => {
    await page.goto("/tools/git-memo");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="git-memo"]');
    await expect(frame.locator("article")).toBeVisible();
    await frame.locator("input").fill("rebase");
    await expect(frame.locator("article")).toContainText("Rewrite safely");
    await expect(frame.locator("article")).not.toContainText("git blame");
    await frame.getByRole("button", { name: "Download" }).click();
    const downloadTray = page.locator('[data-capability-tray="download.create"]');
    await expect(downloadTray).toBeVisible();
    const downloadPromise = page.waitForEvent("download");
    await downloadTray.getByRole("button", { name: "Allow download" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("git-memo.md");
    expect(fs.readFileSync((await download.path())!, "utf8")).toContain("git rebase -i");
  });

  test("keeps camera capture in the host panel and out of the plugin iframe", async ({
    page,
    context
  }) => {
    await context.grantPermissions(["camera", "microphone"], {
      origin: "http://127.0.0.1:4173"
    });
    await page.goto("/tools/camera-recorder");
    const frameElement = page.locator('[data-omnitools-plugin-frame="camera-recorder"]');
    await expect(frameElement).toHaveAttribute("allow", "");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="camera-recorder"]');
    await frame.getByRole("button", { name: "Open camera panel" }).click();

    const tray = page.locator('[data-capability-tray="camera.record"]');
    await expect(tray).toBeVisible();
    await tray.getByRole("button", { name: "Allow camera & microphone" }).click();
    await expect(tray.getByRole("button", { name: "Take screenshot" })).toBeVisible({
      timeout: 10_000
    });
    await tray.getByRole("button", { name: "Take screenshot" }).click();
    await expect(tray.locator('img[alt^="screenshot-"]')).toBeVisible();

    await tray.getByRole("button", { name: "Start recording" }).click();
    await page.waitForTimeout(300);
    await tray.getByRole("button", { name: "Pause" }).click();
    await expect(tray.getByRole("button", { name: "Resume" })).toBeVisible();
    await page.waitForTimeout(150);
    await tray.getByRole("button", { name: "Resume" }).click();
    await page.waitForTimeout(150);
    await tray.getByRole("button", { name: "Stop" }).click();
    const videoCard = tray.locator("div.rounded-xl.bg-white:has(video)").first();
    await expect(videoCard.locator("video")).toHaveAttribute("src", /^blob:/, {
      timeout: 10_000
    });
    const clipDownloadPromise = page.waitForEvent("download");
    await videoCard.getByRole("button", { name: "Download" }).click();
    const clipDownload = await clipDownloadPromise;
    expect(clipDownload.suggestedFilename()).toMatch(/^camera-.*\.webm$/);
    await videoCard.getByRole("button", { name: "Remove" }).click();
    await expect(tray.locator("div.rounded-xl.bg-white:has(video)")).toHaveCount(0);

    const pluginFrame = page.frame({ url: /\/plugins\/camera-recorder\/index\.html/ });
    expect(pluginFrame).not.toBeNull();
    const cameraBlocked = await pluginFrame!.evaluate(async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach((track) => track.stop());
        return false;
      } catch {
        return true;
      }
    });
    expect(cameraBlocked).toBe(true);
    await tray.getByRole("button", { name: "Close" }).click();
  });

  test("writes share state only after explicit generation and keeps social links canonical", async ({
    page
  }) => {
    await page.goto("/tools/json-viewer");
    const frame = page.frameLocator('[data-omnitools-plugin-frame="json-viewer"]');
    const input = frame.locator("textarea");
    await expect(input).toBeVisible();
    await input.fill('{"secret":"not-in-url"}');
    expect(new URL(page.url()).hash).toBe("");

    await page.getByRole("button", { name: "Generate state link" }).click();
    const generatedInput = page.getByLabel("State link generated");
    await expect(generatedInput).toHaveValue(/#state=/);
    const generatedUrl = await generatedInput.inputValue();
    expect(new URL(generatedUrl).hash).toContain("#state=");
    expect(new URL(page.url()).hash).toContain("#state=");

    const xHref = await page.getByRole("link", { name: "Share on X" }).getAttribute("href");
    expect(xHref).not.toContain("#state=");
    expect(xHref).toContain(encodeURIComponent("http://127.0.0.1:4173/tools/json-viewer"));

    await page.goto(generatedUrl);
    const restored = page.frameLocator('[data-omnitools-plugin-frame="json-viewer"]').locator("textarea");
    await expect(restored).toHaveValue('{"secret":"not-in-url"}');
    await restored.fill('{"changed":true}');
    expect(new URL(page.url()).hash).toBe(new URL(generatedUrl).hash);
  });

  test("exposes framework-agnostic extension slots", async ({ page }) => {
    await page.goto("/tools/hash-text");
    await expect(page.locator('[data-omnitools-slot="header-actions"]')).toHaveCount(1);
    await expect(page.locator('[data-omnitools-slot="tool-actions"]')).toHaveAttribute(
      "data-plugin-id",
      "hash-text"
    );
    await expect(page.locator('[data-omnitools-slot="footer-community"]')).toHaveCount(1);
  });
});
