import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "./types";

const messages = {
  en: {
    home: "Home",
    searchPlaceholder: "Search tools, tags, or descriptions…",
    allCategories: "All tools",
    favorites: "Favorites",
    stars: "Stars",
    featured: "Featured",
    results: "tools",
    loadMore: "Load more",
    noResults: "No tools match your search.",
    backHome: "Back to home",
    help: "How to use",
    copyLink: "Copy link",
    copied: "Copied",
    share: "Share result",
    shareOnX: "Share on X",
    shareOnTelegram: "Telegram",
    shareOnDiscord: "Discord",
    login: "Sign in",
    logout: "Sign out",
    register: "Create account",
    email: "Email",
    password: "Password",
    localMode: "Local mode",
    onlineMode: "Connected",
    localHint: "Backend unavailable — data and activity stay in this browser.",
    createTool: "Create tool",
    createToolTitle: "Create a private template tool",
    toolName: "Tool name",
    toolDescription: "Description",
    operation: "Local operation",
    create: "Create",
    cancel: "Cancel",
    localSignIn: "Continue in local mode",
    signInRequired: "Sign in to star, favorite, or create tools.",
    admin: "Admin",
    adminTitle: "Tool moderation",
    approve: "Approve",
    reject: "Reject",
    pendingTools: "Pending user tools",
    noPending: "No pending tools.",
    loading: "Loading OmniTools…",
    error: "Unable to load the tool catalog.",
    community: "Community",
    builtLocally: "All tool calculations run in your browser."
  },
  zh: {
    home: "首页",
    searchPlaceholder: "搜索工具、标签或描述…",
    allCategories: "全部工具",
    favorites: "收藏",
    stars: "点赞",
    featured: "推荐",
    results: "个工具",
    loadMore: "加载更多",
    noResults: "没有匹配的工具。",
    backHome: "返回首页",
    help: "使用说明",
    copyLink: "复制链接",
    copied: "已复制",
    share: "分享结果",
    shareOnX: "分享到 X",
    shareOnTelegram: "Telegram",
    shareOnDiscord: "Discord",
    login: "登录",
    logout: "退出登录",
    register: "创建账号",
    email: "邮箱",
    password: "密码",
    localMode: "本地模式",
    onlineMode: "已连接服务",
    localHint: "后端不可用，数据和操作暂存在当前浏览器。",
    createTool: "创建工具",
    createToolTitle: "创建本地模板工具",
    toolName: "工具名称",
    toolDescription: "工具描述",
    operation: "本地操作",
    create: "创建",
    cancel: "取消",
    localSignIn: "使用本地模拟账号",
    signInRequired: "登录后才能点赞、收藏或创建工具。",
    admin: "管理",
    adminTitle: "工具审核",
    approve: "通过",
    reject: "拒绝",
    pendingTools: "待审核的用户工具",
    noPending: "暂无待审核工具。",
    loading: "正在加载 OmniTools…",
    error: "无法加载工具目录。",
    community: "产品交流群",
    builtLocally: "所有工具计算均在浏览器本地完成。"
  }
} as const;

export type MessageKey = keyof (typeof messages)["en"];

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function initialLocale(): Locale {
  const query = new URLSearchParams(window.location.search).get("lang");
  const stored = window.localStorage.getItem("omnitools.locale");
  if (query === "zh" || query === "en") return query;
  if (stored === "zh" || stored === "en") return stored;
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem("omnitools.locale", next);
    document.documentElement.lang = next;
  };
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const value = useMemo(
    () => ({ locale, setLocale, t: (key: MessageKey) => messages[locale][key] }),
    [locale]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
