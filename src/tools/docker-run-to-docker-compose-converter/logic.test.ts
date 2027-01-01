import { describe, expect, it } from "vitest";
import { convertDockerRun, tokenizeCommand } from "./logic";

describe("docker run to docker compose converter", () => {
  it("converts ports, volumes and restart policy", () => {
    const result = convertDockerRun(
      "docker run -p 80:80 -v /var/run/docker.sock:/tmp/docker.sock:ro --restart always nginx"
    );
    expect(result.ok).toBe(true);
    expect(result.yaml).toContain("ports:");
    expect(result.yaml).toContain("volumes:");
    expect(result.yaml).toContain("restart: always");
    expect(result.yaml).toContain("version: '3.9'");
  });

  it("handles names, environment, log options, command arguments and quoted values", () => {
    const result = convertDockerRun(
      "docker run --name web -e 'NODE_ENV=production' --log-opt max-size=1g -p 8080:80 nginx:alpine --port 80"
    );
    expect(result.yaml).toContain("web:");
    expect(result.yaml).toContain("environment:");
    expect(result.yaml).toContain("'NODE_ENV=production'");
    expect(result.yaml).toContain("max-size: '1g'");
    expect(result.yaml).toContain("command:");
    expect(result.yaml).toContain("- '--port'");
    expect(result.yaml).toContain("- '80'");
  });

  it("reports unsupported options and malformed commands", () => {
    expect(convertDockerRun("docker run --rm --gpus all nginx").notComposable).toContain("--rm");
    expect(convertDockerRun("docker run --gpus all nginx").notImplemented).toContain("--gpus all");
    expect(convertDockerRun("podman run nginx").ok).toBe(false);
    expect(tokenizeCommand("docker run --name 'my app' nginx")).toEqual({
      ok: true,
      tokens: ["docker", "run", "--name", "my app", "nginx"]
    });
  });

  it("returns an empty result for blank input", () => {
    expect(convertDockerRun("   ").yaml).toBe("");
  });
});
