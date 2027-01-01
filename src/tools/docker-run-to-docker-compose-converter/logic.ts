export interface DockerConversion {
  ok: boolean;
  yaml: string;
  notImplemented: string[];
  notComposable: string[];
  errors: string[];
}

type Tokenized = { ok: true; tokens: string[] } | { ok: false; error: string };

const VALUE_OPTIONS = new Set([
  "--add-host",
  "--cap-add",
  "--cap-drop",
  "--cpus",
  "--device",
  "--dns",
  "--entrypoint",
  "--env",
  "--env-file",
  "--expose",
  "--health-cmd",
  "--health-interval",
  "--health-retries",
  "--health-start-period",
  "--health-timeout",
  "--hostname",
  "--ipc",
  "--label",
  "--log-driver",
  "--log-opt",
  "--memory",
  "--name",
  "--network",
  "--pid",
  "--platform",
  "--publish",
  "--restart",
  "--runtime",
  "--security-opt",
  "--shm-size",
  "--stop-signal",
  "--stop-timeout",
  "--tmpfs",
  "--user",
  "--volume",
  "--workdir"
]);

const BOOLEAN_OPTIONS = new Set([
  "--detach",
  "--init",
  "--interactive",
  "--privileged",
  "--publish-all",
  "--read-only",
  "--rm",
  "--tty"
]);

const SHORT_VALUE_OPTIONS: Record<string, string> = {
  e: "--env",
  h: "--hostname",
  l: "--label",
  m: "--memory",
  p: "--publish",
  u: "--user",
  v: "--volume",
  w: "--workdir"
};

const SHORT_BOOLEAN_OPTIONS: Record<string, string> = {
  d: "--detach",
  i: "--interactive",
  P: "--publish-all",
  t: "--tty"
};

function emptyConversion(error = ""): DockerConversion {
  return {
    ok: !error,
    yaml: "",
    notImplemented: [],
    notComposable: [],
    errors: error ? [error] : []
  };
}

export function tokenizeCommand(command: string): Tokenized {
  const tokens: string[] = [];
  let current = "";
  let quote: "'" | '"' | null = null;
  let escaping = false;

  for (let index = 0; index < command.length; index++) {
    const character = command[index];
    if (escaping) {
      if (character !== "\n" && character !== "\r") current += character;
      escaping = false;
      continue;
    }
    if (character === "\\" && quote !== "'") {
      escaping = true;
      continue;
    }
    if (quote) {
      if (character === quote) {
        quote = null;
      } else {
        current += character;
      }
      continue;
    }
    if (character === "'" || character === '"') {
      quote = character;
      continue;
    }
    if (/\s/.test(character)) {
      if (current) {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += character;
  }

  if (escaping) current += "\\";
  if (quote) return { ok: false, error: `Unclosed ${quote} quote` };
  if (current) tokens.push(current);
  return { ok: true, tokens };
}

function safeServiceName(value: string): string {
  const name = value
    .replace(/^\/+/, "")
    .replace(/[^A-Za-z0-9_.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  return name || "app";
}

function defaultServiceName(image: string): string {
  const withoutDigest = image.split("@")[0];
  const lastSegment = withoutDigest.split("/").pop() ?? withoutDigest;
  return safeServiceName(lastSegment.split(":")[0] ?? lastSegment);
}

function addArrayValue(service: Record<string, unknown>, key: string, value: string) {
  const existing = service[key];
  if (Array.isArray(existing)) {
    existing.push(value);
  } else {
    service[key] = [value];
  }
}

function addNestedValue(
  service: Record<string, unknown>,
  section: string,
  key: string,
  value: unknown
) {
  const existing = service[section];
  const target =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? (existing as Record<string, unknown>)
      : {};
  target[key] = value;
  service[section] = target;
}

function parseLongOption(token: string): { name: string; inlineValue?: string } {
  const equals = token.indexOf("=");
  return equals >= 0
    ? { name: token.slice(0, equals), inlineValue: token.slice(equals + 1) }
    : { name: token };
}

const safeYamlScalar = /^[A-Za-z_][A-Za-z0-9_./-]*$/;
const reservedYaml = /^(?:true|false|null|yes|no|on|off|~)$/i;

function yamlScalar(value: unknown): string {
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  const text = String(value ?? "");
  if (text === "") return "''";
  if (safeYamlScalar.test(text) && !reservedYaml.test(text)) return text;
  return `'${text.replace(/'/g, "''")}'`;
}

function yamlKey(value: string): string {
  return safeYamlScalar.test(value) ? value : yamlScalar(value);
}

function renderYamlValue(value: unknown, indent: number): string[] {
  const padding = " ".repeat(indent);
  if (Array.isArray(value)) {
    return value.map((item) => {
      if (item && typeof item === "object") {
        const nested = renderYamlMapping(item as Record<string, unknown>, indent + 2);
        return `${padding}-\n${nested.join("\n")}`;
      }
      return `${padding}- ${yamlScalar(item)}`;
    });
  }
  if (value && typeof value === "object") {
    return renderYamlMapping(value as Record<string, unknown>, indent);
  }
  return [`${padding}${yamlScalar(value)}`];
}

function renderYamlMapping(value: Record<string, unknown>, indent: number): string[] {
  const padding = " ".repeat(indent);
  const lines: string[] = [];
  for (const [key, item] of Object.entries(value)) {
    if (Array.isArray(item)) {
      lines.push(`${padding}${yamlKey(key)}:`);
      lines.push(...renderYamlValue(item, indent + 2));
    } else if (item && typeof item === "object") {
      lines.push(`${padding}${yamlKey(key)}:`);
      lines.push(...renderYamlValue(item, indent + 2));
    } else {
      lines.push(`${padding}${yamlKey(key)}: ${yamlScalar(item)}`);
    }
  }
  return lines;
}

export function convertDockerRun(command: string): DockerConversion {
  const trimmed = command.trim();
  if (!trimmed) return emptyConversion();
  const tokenized = tokenizeCommand(trimmed);
  if (!tokenized.ok) return emptyConversion(tokenized.error);
  const tokens = tokenized.tokens;
  const prefixLength =
    tokens[0] === "docker"
      ? tokens[1] === "container" && tokens[2] === "run"
        ? 3
        : tokens[1] === "run"
          ? 2
          : 0
      : 0;
  if (!prefixLength) {
    return emptyConversion("Command must start with 'docker run'");
  }

  const service: Record<string, unknown> = {};
  const notImplemented: string[] = [];
  const notComposable: string[] = [];
  const commandParts: string[] = [];
  let serviceName = "";
  let index = prefixLength;

  const consumeValue = (inlineValue?: string): string | null => {
    if (inlineValue !== undefined) return inlineValue;
    const next = tokens[index + 1];
    if (next === undefined || next.startsWith("-")) return null;
    index++;
    return next;
  };

  for (; index < tokens.length; index++) {
    const token = tokens[index];
    if (token === "--") {
      index++;
      break;
    }
    if (!token.startsWith("-") || token === "-") break;

    if (!token.startsWith("--") && token.length > 2) {
      const chars = token.slice(1);
      if ([...chars].every((character) => character in SHORT_BOOLEAN_OPTIONS)) {
        for (const character of chars) {
          const name = SHORT_BOOLEAN_OPTIONS[character];
          if (name === "--interactive") service.stdin_open = true;
          else if (name === "--tty") service.tty = true;
          else if (name === "--publish-all") notComposable.push("-P / --publish-all");
        }
        continue;
      }
    }

    let name: string;
    let inlineValue: string | undefined;
    if (token.startsWith("--")) {
      ({ name, inlineValue } = parseLongOption(token));
    } else {
      const short = token.slice(1);
      name = SHORT_VALUE_OPTIONS[short] ?? SHORT_BOOLEAN_OPTIONS[short] ?? `-${short}`;
    }

    if (name === "--detach") continue;
    if (name === "--interactive") {
      service.stdin_open = true;
      continue;
    }
    if (name === "--tty") {
      service.tty = true;
      continue;
    }
    if (name === "--privileged") {
      service.privileged = true;
      continue;
    }
    if (name === "--read-only") {
      service.read_only = true;
      continue;
    }
    if (name === "--rm") {
      notComposable.push("--rm");
      continue;
    }
    if (name === "--publish-all") {
      notComposable.push("--publish-all");
      continue;
    }
    if (name === "--init") {
      service.init = true;
      continue;
    }

    if (!VALUE_OPTIONS.has(name) && !BOOLEAN_OPTIONS.has(name)) {
      const value = consumeValue(inlineValue);
      notImplemented.push(value ? `${name} ${value}` : name);
      continue;
    }

    const value = consumeValue(inlineValue);
    if (value === null) {
      return emptyConversion(`${name} requires a value`);
    }

    switch (name) {
      case "--name":
        serviceName = safeServiceName(value);
        break;
      case "--publish":
        addArrayValue(service, "ports", value);
        break;
      case "--expose":
        addArrayValue(service, "expose", value);
        break;
      case "--volume":
        addArrayValue(service, "volumes", value);
        break;
      case "--env":
        addArrayValue(service, "environment", value);
        break;
      case "--env-file":
        addArrayValue(service, "env_file", value);
        break;
      case "--restart":
        service.restart = value;
        break;
      case "--network":
        service.network_mode = value;
        break;
      case "--hostname":
        service.hostname = value;
        break;
      case "--user":
        service.user = value;
        break;
      case "--workdir":
        service.working_dir = value;
        break;
      case "--entrypoint":
        service.entrypoint = value.includes(" ") ? value.split(/\s+/) : value;
        break;
      case "--label":
        addArrayValue(service, "labels", value);
        break;
      case "--add-host":
        addArrayValue(service, "extra_hosts", value);
        break;
      case "--dns":
        addArrayValue(service, "dns", value);
        break;
      case "--device":
        addArrayValue(service, "devices", value);
        break;
      case "--cap-add":
        addArrayValue(service, "cap_add", value);
        break;
      case "--cap-drop":
        addArrayValue(service, "cap_drop", value);
        break;
      case "--security-opt":
        addArrayValue(service, "security_opt", value);
        break;
      case "--tmpfs":
        addArrayValue(service, "tmpfs", value);
        break;
      case "--platform":
        service.platform = value;
        break;
      case "--memory":
        service.mem_limit = value;
        break;
      case "--cpus":
        service.cpus = Number.isFinite(Number(value)) ? Number(value) : value;
        break;
      case "--shm-size":
        service.shm_size = value;
        break;
      case "--pid":
        service.pid = value;
        break;
      case "--ipc":
        service.ipc = value;
        break;
      case "--runtime":
        service.runtime = value;
        break;
      case "--stop-signal":
        service.stop_signal = value;
        break;
      case "--stop-timeout":
        service.stop_grace_period = value;
        break;
      case "--log-driver":
        addNestedValue(service, "logging", "driver", value);
        break;
      case "--log-opt": {
        const equals = value.indexOf("=");
        const key = equals >= 0 ? value.slice(0, equals) : value;
        const setting = equals >= 0 ? value.slice(equals + 1) : "";
        const logging = (service.logging as { options?: Record<string, unknown> } | undefined) ?? {};
        const options = logging.options ?? {};
        options[key] = setting;
        service.logging = { ...logging, options };
        break;
      }
      case "--health-cmd":
        addNestedValue(service, "healthcheck", "test", ["CMD-SHELL", value]);
        break;
      case "--health-interval":
        addNestedValue(service, "healthcheck", "interval", value);
        break;
      case "--health-timeout":
        addNestedValue(service, "healthcheck", "timeout", value);
        break;
      case "--health-retries":
        addNestedValue(service, "healthcheck", "retries", Number(value));
        break;
      case "--health-start-period":
        addNestedValue(service, "healthcheck", "start_period", value);
        break;
    }
  }

  if (index >= tokens.length) {
    return emptyConversion("docker run requires an image");
  }
  const image = tokens[index];
  index++;
  for (; index < tokens.length; index++) commandParts.push(tokens[index]);
  if (!serviceName) serviceName = defaultServiceName(image);

  const orderedService: Record<string, unknown> = { image };
  for (const [key, value] of Object.entries(service)) {
    if (key !== "image") orderedService[key] = value;
  }
  if (commandParts.length) orderedService.command = commandParts;

  const lines = [
    "version: '3.9'",
    "services:",
    `  ${yamlKey(serviceName)}:`,
    ...renderYamlMapping(orderedService, 4)
  ];
  return {
    ok: true,
    yaml: `${lines.join("\n")}\n`,
    notImplemented,
    notComposable,
    errors: []
  };
}
