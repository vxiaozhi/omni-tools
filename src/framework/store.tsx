import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode
} from "react";
import type {
  CatalogMode,
  CatalogSnapshot,
  CatalogTool,
  CustomToolConfig,
  UserSession
} from "./types";

const LOCAL_KEY = "omnitools.local-state.v1";
const USER_KEY = "omnitools.session-cache.v1";

interface PendingMutation {
  id: string;
  method: "PUT" | "DELETE";
  url: string;
}

interface LocalState {
  starCounts: Record<string, number>;
  starred: string[];
  favorited: string[];
  user: UserSession | null;
  userTools: CatalogTool[];
  pending: PendingMutation[];
}

const EMPTY_LOCAL: LocalState = {
  starCounts: {},
  starred: [],
  favorited: [],
  user: null,
  userTools: [],
  pending: []
};

const EMPTY_TOOLS: CatalogTool[] = [];

function readLocalState(): LocalState {
  try {
    return { ...EMPTY_LOCAL, ...JSON.parse(window.localStorage.getItem(LOCAL_KEY) ?? "{}") };
  } catch {
    return EMPTY_LOCAL;
  }
}

function persistLocalState(next: LocalState) {
  window.localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
  if (next.user) window.localStorage.setItem(USER_KEY, JSON.stringify(next.user));
  else window.localStorage.removeItem(USER_KEY);
}

function isCatalog(value: unknown): value is CatalogSnapshot {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<CatalogSnapshot>;
  return (
    typeof candidate.version === "string" &&
    Array.isArray(candidate.systemTools) &&
    Array.isArray(candidate.userTools) &&
    Boolean(candidate.site)
  );
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: "include",
    headers: { Accept: "application/json", ...(init?.body ? { "Content-Type": "application/json" } : {}) },
    ...init
  });
  if (!response.ok) {
    const error = new Error(`Request failed: ${response.status}`) as Error & { status?: number };
    error.status = response.status;
    throw error;
  }
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) throw new Error("Expected JSON response");
  return (await response.json()) as T;
}

function toolKey(tool: CatalogTool): string {
  return tool.kind === "system" ? `s:${tool.slug}` : `u:${tool.uuid}`;
}

function withUnique(list: string[], id: string, present: boolean): string[] {
  const set = new Set(list);
  if (present) set.add(id);
  else set.delete(id);
  return [...set];
}

interface StoreContextValue {
  snapshot: CatalogSnapshot | null;
  mode: CatalogMode;
  user: UserSession | null;
  error: string | null;
  authOpen: boolean;
  authMessage: string | null;
  createOpen: boolean;
  allTools: CatalogTool[];
  isStarred: (tool: CatalogTool) => boolean;
  isFavorited: (tool: CatalogTool) => boolean;
  starCount: (tool: CatalogTool) => number;
  openAuth: (message?: string) => void;
  closeAuth: () => void;
  openCreate: () => void;
  closeCreate: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  localLogin: () => void;
  logout: () => Promise<void>;
  toggleStar: (tool: CatalogTool) => Promise<void>;
  toggleFavorite: (tool: CatalogTool) => Promise<void>;
  createUserTool: (input: {
    name: string;
    description: string;
    config: CustomToolConfig;
  }) => Promise<CatalogTool>;
  findUserTool: (uuid: string) => CatalogTool | undefined;
  adminListPending: () => Promise<CatalogTool[]>;
  moderateUserTool: (uuid: string, status: "approved" | "rejected") => Promise<void>;
  refreshCatalog: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const EMBEDDED_SITE: CatalogSnapshot["site"] = {
  seo: {
    en: {
      title: "OmniTools — Private browser tools",
      description: "Fast, private utilities that run in your browser.",
      keywords: ["online tools", "developer tools"]
    },
    zh: {
      title: "OmniTools — 浏览器本地工具集",
      description: "在浏览器本地运行的快速、隐私友好工具。",
      keywords: ["在线工具", "开发者工具"]
    }
  },
  community: {
    x: "https://x.com/omnitools",
    telegram: "https://t.me/omnitools",
    discord: "https://discord.gg/omnitools"
  },
  umami: { scriptUrl: "", websiteId: "" }
};

export function CatalogProvider({
  children,
  fallbackTools = EMPTY_TOOLS
}: {
  children: ReactNode;
  fallbackTools?: CatalogTool[];
}) {
  const [snapshot, setSnapshot] = useState<CatalogSnapshot | null>(null);
  const [mode, setMode] = useState<CatalogMode>("loading");
  const [user, setUser] = useState<UserSession | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMessage, setAuthMessage] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [starOverrides, setStarOverrides] = useState<Record<string, number>>({});
  const [localState, setLocalState] = useState<LocalState>(readLocalState);
  const localRef = useRef(localState);

  const updateLocal = useCallback((updater: (current: LocalState) => LocalState) => {
    const next = updater(localRef.current);
    localRef.current = next;
    persistLocalState(next);
    setLocalState(next);
  }, []);

  const applyLocalSnapshot = useCallback((catalog: CatalogSnapshot, local: LocalState) => {
    setSnapshot({ ...catalog, userTools: [...catalog.userTools, ...local.userTools] });
    setStarOverrides(local.starCounts);
    setUser(local.user);
    setMode("local");
    setError(null);
  }, []);

  const flushPending = useCallback(async () => {
    const pending = localRef.current.pending;
    if (!pending.length) return;
    const remaining: PendingMutation[] = [];
    for (const mutation of pending) {
      try {
        await fetchJson(mutation.url, { method: mutation.method });
      } catch {
        remaining.push(mutation);
      }
    }
    updateLocal((current) => ({ ...current, pending: remaining }));
  }, [updateLocal]);

  const fetchOnline = useCallback(
    async (flush = true) => {
      const catalog = await fetchJson<CatalogSnapshot>("/api/v1/bootstrap");
      if (!isCatalog(catalog)) throw new Error("Invalid catalog response");
      setSnapshot(catalog);
      setStarOverrides({});
      setMode("online");
      setError(null);
      try {
        const session = await fetchJson<UserSession>("/api/v1/me");
        setUser(session);
      } catch {
        setUser(null);
      }
      if (flush) await flushPending();
    },
    [flushPending]
  );

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        await fetchOnline();
      } catch {
        if (!active) return;
        try {
          const catalog = await fetchJson<CatalogSnapshot>("/tools.json");
          if (!isCatalog(catalog)) throw new Error("Invalid local catalog");
          if (active) applyLocalSnapshot(catalog, localRef.current);
        } catch {
          if (!active) return;
          if (fallbackTools.length) {
            const catalog: CatalogSnapshot = {
              version: "embedded",
              generatedAt: new Date().toISOString(),
              site: EMBEDDED_SITE,
              systemTools: fallbackTools,
              userTools: []
            };
            applyLocalSnapshot(catalog, localRef.current);
          } else {
            setError("Unable to load the tool catalog.");
            setMode("local");
          }
        }
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [applyLocalSnapshot, fallbackTools, fetchOnline]);

  const fallBackToLocal = useCallback(
    (mutation?: PendingMutation) => {
      const currentUser = user ? { ...user, local: true } : null;
      const inheritedStarred = user
        ? [
            ...user.starredSystemSlugs.map((slug) => `s:${slug}`),
            ...user.starredUserToolIDs.map((id) => `u:${id}`)
          ]
        : [];
      const inheritedFavorited = user
        ? [
            ...user.favoritedSystemSlugs.map((slug) => `s:${slug}`),
            ...user.favoritedUserToolIDs.map((id) => `u:${id}`)
          ]
        : [];
      updateLocal((current) => ({
        ...current,
        user: currentUser,
        starred: [...new Set([...current.starred, ...inheritedStarred])],
        favorited: [...new Set([...current.favorited, ...inheritedFavorited])],
        pending: mutation ? [...current.pending, mutation] : current.pending
      }));
      setUser(currentUser);
      setMode("local");
    },
    [updateLocal, user]
  );

  const openAuth = useCallback((message?: string) => {
    setAuthMessage(message ?? null);
    setAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setAuthOpen(false);
    setAuthMessage(null);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      if (mode === "local") {
        const localUser: UserSession = {
          id: "local-demo",
          email: email || "demo@local",
          role: "admin",
          starredSystemSlugs: localRef.current.starred.filter((id) => id.startsWith("s:")).map((id) => id.slice(2)),
          favoritedSystemSlugs: localRef.current.favorited
            .filter((id) => id.startsWith("s:"))
            .map((id) => id.slice(2)),
          starredUserToolIDs: [],
          favoritedUserToolIDs: [],
          local: true
        };
        updateLocal((current) => ({ ...current, user: localUser }));
        setUser(localUser);
        closeAuth();
        return;
      }
      try {
        const session = await fetchJson<UserSession>("/api/v1/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password })
        });
        setUser(session);
        closeAuth();
      } catch (failure) {
        if ((failure as { status?: number }).status === 401) throw failure;
        localLogin();
      }
    },
    [closeAuth, mode, updateLocal]
  );

  const register = useCallback(
    async (email: string, password: string) => {
      if (mode === "local") {
        login(email, password);
        return;
      }
      const session = await fetchJson<UserSession>("/api/v1/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      setUser(session);
      closeAuth();
    },
    [closeAuth, login, mode]
  );

  const localLogin = useCallback(() => {
    const localUser: UserSession = {
      id: "local-demo",
      email: "demo@local",
      role: "admin",
      starredSystemSlugs: localRef.current.starred
        .filter((id) => id.startsWith("s:"))
        .map((id) => id.slice(2)),
      favoritedSystemSlugs: localRef.current.favorited
        .filter((id) => id.startsWith("s:"))
        .map((id) => id.slice(2)),
      starredUserToolIDs: localRef.current.starred
        .filter((id) => id.startsWith("u:"))
        .map((id) => id.slice(2)),
      favoritedUserToolIDs: localRef.current.favorited
        .filter((id) => id.startsWith("u:"))
        .map((id) => id.slice(2)),
      local: true
    };
    updateLocal((current) => ({ ...current, user: localUser }));
    setUser(localUser);
    closeAuth();
  }, [closeAuth, updateLocal]);

  const logout = useCallback(async () => {
    if (mode === "online") {
      try {
        await fetchJson("/api/v1/auth/logout", { method: "POST" });
      } catch {
        // Local fallback still clears the browser-side user.
      }
    }
    updateLocal((current) => ({ ...current, user: null }));
    setUser(null);
  }, [mode, updateLocal]);

  const isStarred = useCallback(
    (tool: CatalogTool) => {
      if (mode === "online" && user && !user.local) {
        return tool.kind === "system"
          ? user.starredSystemSlugs.includes(tool.slug ?? "")
          : user.starredUserToolIDs.includes(tool.uuid ?? "");
      }
      return localState.starred.includes(toolKey(tool));
    },
    [localState.starred, mode, user]
  );

  const isFavorited = useCallback(
    (tool: CatalogTool) => {
      if (mode === "online" && user && !user.local) {
        return tool.kind === "system"
          ? user.favoritedSystemSlugs.includes(tool.slug ?? "")
          : user.favoritedUserToolIDs.includes(tool.uuid ?? "");
      }
      return localState.favorited.includes(toolKey(tool));
    },
    [localState.favorited, mode, user]
  );

  const starCount = useCallback(
    (tool: CatalogTool) => starOverrides[toolKey(tool)] ?? tool.starCount,
    [starOverrides]
  );

  const toggleStar = useCallback(
    async (tool: CatalogTool) => {
      if (!user) {
        openAuth("Sign in to star this tool.");
        return;
      }
      const currentlyStarred = isStarred(tool);
      const next = !currentlyStarred;
      const key = toolKey(tool);
      const route =
        tool.kind === "system"
          ? `/api/v1/system-tools/${tool.slug}/star`
          : `/api/v1/user-tools/${tool.uuid}/star`;
      if (mode === "online" && !user.local) {
        try {
          const result = await fetchJson<{ starCount: number }>(route, { method: next ? "PUT" : "DELETE" });
          setStarOverrides((current) => ({ ...current, [key]: result.starCount }));
          setUser((current) => {
            if (!current) return current;
            return tool.kind === "system"
              ? {
                  ...current,
                  starredSystemSlugs: withUnique(current.starredSystemSlugs, tool.slug ?? "", next)
                }
              : {
                  ...current,
                  starredUserToolIDs: withUnique(current.starredUserToolIDs, tool.uuid ?? "", next)
                };
          });
          return;
        } catch {
          fallBackToLocal({ id: crypto.randomUUID(), method: next ? "PUT" : "DELETE", url: route });
        }
      }
      updateLocal((current) => {
        const count = current.starCounts[key] ?? tool.starCount;
        return {
          ...current,
          starred: withUnique(current.starred, key, next),
          starCounts: { ...current.starCounts, [key]: Math.max(0, count + (next ? 1 : -1)) }
        };
      });
    },
    [fallBackToLocal, isStarred, mode, openAuth, updateLocal, user]
  );

  const toggleFavorite = useCallback(
    async (tool: CatalogTool) => {
      if (!user) {
        openAuth("Sign in to save this tool.");
        return;
      }
      const next = !isFavorited(tool);
      const key = toolKey(tool);
      const route =
        tool.kind === "system"
          ? `/api/v1/system-tools/${tool.slug}/favorite`
          : `/api/v1/user-tools/${tool.uuid}/favorite`;
      if (mode === "online" && !user.local) {
        try {
          await fetchJson(route, { method: next ? "PUT" : "DELETE" });
          setUser((current) => {
            if (!current) return current;
            return tool.kind === "system"
              ? {
                  ...current,
                  favoritedSystemSlugs: withUnique(current.favoritedSystemSlugs, tool.slug ?? "", next)
                }
              : {
                  ...current,
                  favoritedUserToolIDs: withUnique(current.favoritedUserToolIDs, tool.uuid ?? "", next)
                };
          });
          return;
        } catch {
          fallBackToLocal({ id: crypto.randomUUID(), method: next ? "PUT" : "DELETE", url: route });
        }
      }
      updateLocal((current) => ({
        ...current,
        favorited: withUnique(current.favorited, key, next)
      }));
    },
    [fallBackToLocal, isFavorited, mode, openAuth, updateLocal, user]
  );

  const createUserTool = useCallback(
    async (input: { name: string; description: string; config: CustomToolConfig }) => {
      if (!user) {
        openAuth("Sign in to create a tool.");
        throw new Error("AUTH_REQUIRED");
      }
      if (mode === "online" && !user.local) {
        const created = await fetchJson<CatalogTool>("/api/v1/user-tools", {
          method: "POST",
          body: JSON.stringify(input)
        });
        return created;
      }
      const now = new Date().toISOString();
      const uuid = crypto.randomUUID();
      const created: CatalogTool = {
        kind: "user",
        uuid,
        path: `/u/tools/${uuid}`,
        category: "custom",
        tags: ["custom", input.config.operation],
        icon: "WandSparkles",
        featured: false,
        starCount: 0,
        i18n: {
          en: { name: input.name, description: input.description, help: "Runs locally with the selected text operation." },
          zh: { name: input.name, description: input.description, help: "使用所选文本操作在浏览器本地执行。" }
        },
        config: input.config
      };
      updateLocal((current) => ({
        ...current,
        userTools: [...current.userTools, { ...created, localCreatedAt: now } as CatalogTool]
      }));
      setSnapshot((current) =>
        current ? { ...current, userTools: [...current.userTools, created] } : current
      );
      return created;
    },
    [mode, openAuth, updateLocal, user]
  );

  const findUserTool = useCallback(
    (uuid: string) => {
      const merged = [...(snapshot?.userTools ?? []), ...localState.userTools];
      return merged.find((tool) => tool.kind === "user" && tool.uuid === uuid);
    },
    [localState.userTools, snapshot]
  );

  const adminListPending = useCallback(async () => {
    if (mode !== "online" || user?.role !== "admin") return [];
    const result = await fetchJson<{ userTools: CatalogTool[] }>(
      "/api/v1/admin/user-tools?status=pending"
    );
    return result.userTools;
  }, [mode, user]);

  const moderateUserTool = useCallback(
    async (uuid: string, status: "approved" | "rejected") => {
      if (mode !== "online" || user?.role !== "admin") throw new Error("Admin access required");
      await fetchJson(`/api/v1/admin/user-tools/${uuid}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });
      await fetchJson("/api/v1/admin/refresh-catalog", { method: "POST" });
      await fetchOnline(false);
    },
    [fetchOnline, mode, user]
  );

  const allTools = useMemo(
    () => [...(snapshot?.systemTools ?? []), ...(snapshot?.userTools ?? []), ...localState.userTools].filter(
      (tool, index, list) => {
        const key = toolKey(tool);
        return list.findIndex((candidate) => toolKey(candidate) === key) === index;
      }
    ),
    [localState.userTools, snapshot]
  );

  const value: StoreContextValue = {
    snapshot,
    mode,
    user,
    error,
    authOpen,
    authMessage,
    createOpen,
    allTools,
    isStarred,
    isFavorited,
    starCount,
    openAuth,
    closeAuth,
    openCreate: () => (user ? setCreateOpen(true) : openAuth("Sign in to create a tool.")),
    closeCreate: () => setCreateOpen(false),
    login,
    register,
    localLogin,
    logout,
    toggleStar,
    toggleFavorite,
    createUserTool,
    findUserTool,
    adminListPending,
    moderateUserTool,
    refreshCatalog: () => fetchOnline(false)
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useCatalog() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useCatalog must be used inside CatalogProvider");
  return context;
}
