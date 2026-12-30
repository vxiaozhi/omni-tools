import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "@omnitools/host-protocol";

const messages = {
  en: {
    allTools: "All tools",
    backHome: "Back to home",
    categories: "Categories",
    community: "Community",
    communityX: "X",
    communityTelegram: "Telegram",
    communityDiscord: "Discord",
    copyCanonical: "Copy canonical link",
    copied: "Copied",
    generateStateLink: "Generate state link",
    generatingStateLink: "Generating…",
    stateLinkReady: "State link generated",
    stateLinkHint: "Only this explicit action writes tool input to the URL fragment.",
    help: "How to use",
    home: "Home",
    languageSwitch: "中文",
    loadMore: "Load more",
    localOnly: "Runs entirely in your browser",
    noResults: "No tools match your search.",
    notFound: "This page or tool is not available.",
    open: "Open",
    results: "tools",
    searchPlaceholder: "Search tools, tags, or descriptions…",
    share: "Share",
    shareOnX: "Share on X",
    shareOnTelegram: "Telegram",
    shareOnDiscord: "Discord",
    toolSandboxTitle: "Interactive tool sandbox",
    capabilityTitle: "Host permission required",
    capabilityCopy: "This tool requested clipboard access. Nothing is copied until you approve.",
    capabilityDownload: "This tool requested a file download. Nothing is saved until you approve.",
    capabilityFile: "This tool requested a local file. The file stays in this tab and is not uploaded.",
    allowCopy: "Allow copy",
    allowDownload: "Allow download",
    chooseFile: "Choose file",
    deny: "Deny",
    approveCapability: "Approve",
    capabilityDenied: "Permission denied by the user.",
    copyFailed: "The browser blocked clipboard access.",
    fileTooLarge: "The selected file is larger than 2 MB.",
    downloadFailed: "The browser blocked the download.",
    loading: "Loading OmniTools…",
    progressive: "Progressive rendering active"
  },
  zh: {
    allTools: "全部工具",
    backHome: "返回首页",
    categories: "分类",
    community: "产品交流群",
    communityX: "X",
    communityTelegram: "Telegram",
    communityDiscord: "Discord",
    copyCanonical: "复制规范链接",
    copied: "已复制",
    generateStateLink: "生成状态链接",
    generatingStateLink: "生成中…",
    stateLinkReady: "状态链接已生成",
    stateLinkHint: "只有点击此按钮时，工具输入才会写入 URL fragment。",
    help: "使用说明",
    home: "首页",
    languageSwitch: "EN",
    loadMore: "加载更多",
    localOnly: "所有计算均在当前浏览器完成",
    noResults: "没有匹配的工具。",
    notFound: "页面或工具不存在。",
    open: "打开",
    results: "个工具",
    searchPlaceholder: "搜索工具、标签或描述…",
    share: "分享",
    shareOnX: "分享到 X",
    shareOnTelegram: "Telegram",
    shareOnDiscord: "Discord",
    toolSandboxTitle: "交互式工具沙箱",
    capabilityTitle: "需要宿主授权",
    capabilityCopy: "工具请求写入剪贴板。你同意前不会复制任何内容。",
    capabilityDownload: "工具请求下载文件。你同意前不会保存任何内容。",
    capabilityFile: "工具请求读取本地文件。文件只留在当前标签页，不会上传。",
    allowCopy: "允许复制",
    allowDownload: "允许下载",
    chooseFile: "选择文件",
    deny: "拒绝",
    approveCapability: "同意",
    capabilityDenied: "用户拒绝了授权。",
    copyFailed: "浏览器阻止了剪贴板访问。",
    fileTooLarge: "所选文件超过 2 MB。",
    downloadFailed: "浏览器阻止了下载。",
    loading: "正在加载 OmniTools…",
    progressive: "已启用渐进式加载"
  }
} as const;

export type HostMessageKey = keyof (typeof messages)["en"];

interface I18nValue {
  locale: Locale;
  t: (key: HostMessageKey) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value = useMemo(
    () => ({ locale, t: (key: HostMessageKey) => messages[locale][key] }),
    [locale]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
