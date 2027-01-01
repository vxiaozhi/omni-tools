import { describe, expect, it } from "vitest";
import {
  HOST_PROTOCOL_CHANNEL,
  HOST_PROTOCOL_VERSION,
  isHostHelloMessage,
  isPluginReadyMessage,
  PLUGIN_MANIFEST_SCHEMA_VERSION,
  validatePluginManifest
} from "./index";

describe("hostProtocol 1.x", () => {
  it("advertises the 1.1 capability revision", () => {
    expect(HOST_PROTOCOL_VERSION).toBe("1.1.0");
  });

  it("validates plugin manifests", () => {
    const manifest = {
      schemaVersion: PLUGIN_MANIFEST_SCHEMA_VERSION,
      hostProtocol: HOST_PROTOCOL_VERSION,
      pluginId: "fixture-plugin",
      version: "1.0.0",
      entry: "/plugins/fixture-plugin/index.html",
      category: "data",
      tags: ["fixture"],
      icon: "Wrench",
      featured: false,
      sortOrder: 1,
      capabilities: ["clipboard.write"],
      i18n: {
        en: { name: "Fixture", description: "Fixture", help: "Fixture" },
        zh: { name: "测试", description: "测试", help: "测试" }
      }
    };
    expect(validatePluginManifest(manifest)).toEqual([]);
    expect(validatePluginManifest({ ...manifest, capabilities: ["camera.record"] })).toEqual([]);
    expect(validatePluginManifest({ ...manifest, hostProtocol: "2.0.0" })).not.toEqual([]);
    expect(validatePluginManifest({ ...manifest, capabilities: ["network.any"] })).not.toEqual([]);
  });

  it("validates handshake messages", () => {
    expect(
      isPluginReadyMessage({
        protocol: HOST_PROTOCOL_CHANNEL,
        version: HOST_PROTOCOL_VERSION,
        pluginId: "fixture-plugin",
        type: "plugin.ready"
      })
    ).toBe(true);
    expect(
      isHostHelloMessage({
        protocol: HOST_PROTOCOL_CHANNEL,
        version: HOST_PROTOCOL_VERSION,
        pluginId: "fixture-plugin",
        type: "host.hello",
        channel: "a".repeat(48),
        locale: "en",
        initialState: {},
        capabilities: ["file.read"]
      })
    ).toBe(true);
    expect(
      isHostHelloMessage({
        protocol: HOST_PROTOCOL_CHANNEL,
        version: "2.0.0",
        pluginId: "fixture-plugin",
        type: "host.hello",
        channel: "short",
        locale: "en",
        initialState: {},
        capabilities: []
      })
    ).toBe(false);
  });
});
