export interface ParsedUrl {
  protocol: string;
  username: string;
  password: string;
  hostname: string;
  port: string;
  pathname: string;
  search: string;
  hash: string;
  params: Array<[string, string]>;
}

export function parseUrl(value: string): { ok: true; value: ParsedUrl } | { ok: false; error: string } {
  try {
    const url = new URL(value);
    return {
      ok: true,
      value: {
        protocol: url.protocol,
        username: url.username,
        password: url.password,
        hostname: url.hostname,
        port: url.port,
        pathname: url.pathname,
        search: url.search,
        hash: url.hash,
        params: [...url.searchParams.entries()]
      }
    };
  } catch {
    return { ok: false, error: "Invalid URL" };
  }
}
