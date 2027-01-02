import { asNumber, asText, fail, formatNumber, ok } from "./helpers";
import type { FieldValue, Locale, ToolResult } from "./types";

export type DateOperation =
  | "timestamp"
  | "date-diff"
  | "date-add"
  | "age"
  | "business-days"
  | "timezone"
  | "week-info"
  | "work-hours"
  | "duration"
  | "countdown"
  | "date-formats"
  | "day-of-year"
  | "leap-year"
  | "era-date";

const DAY_MS = 86_400_000;

function parseDate(value: string): Date {
  if (!value.trim()) throw new Error("Date is required");
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00Z`)
    : new Date(value);
  if (Number.isNaN(date.getTime())) throw new Error("Invalid date");
  return date;
}

function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC"
  }).format(date);
}

function formatDateTime(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "UTC"
  }).format(date);
}

function addMonths(date: Date, months: number): Date {
  const result = new Date(date.getTime());
  const day = result.getUTCDate();
  result.setUTCDate(1);
  result.setUTCMonth(result.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
  result.setUTCDate(Math.min(day, lastDay));
  return result;
}

function addUnit(date: Date, amount: number, unit: string): Date {
  const result = new Date(date.getTime());
  switch (unit) {
    case "minutes": result.setUTCMinutes(result.getUTCMinutes() + amount); break;
    case "hours": result.setUTCHours(result.getUTCHours() + amount); break;
    case "days": result.setUTCDate(result.getUTCDate() + amount); break;
    case "weeks": result.setUTCDate(result.getUTCDate() + amount * 7); break;
    case "months": return addMonths(result, amount);
    case "years": return addMonths(result, amount * 12);
    default: throw new Error("Unsupported date unit");
  }
  return result;
}

function zonedParts(date: Date, timeZone: string): Record<string, number> {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(date).filter((part) => part.type !== "literal").map((part) => [part.type, Number(part.value)])
  );
  return parts;
}

function offsetMs(date: Date, timeZone: string): number {
  const parts = zonedParts(date, timeZone);
  const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second);
  return asUtc - Math.floor(date.getTime() / 1000) * 1000;
}

function zonedDateTimeToUtc(value: string, timeZone: string): Date {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!match) throw new Error("Use YYYY-MM-DD HH:mm");
  const naive = Date.UTC(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5]),
    Number(match[6] ?? 0)
  );
  let utc = naive;
  for (let index = 0; index < 3; index++) {
    utc = naive - offsetMs(new Date(utc), timeZone);
  }
  return new Date(utc);
}

function formatInZone(date: Date, timeZone: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

function isoWeek(date: Date): { year: number; week: number } {
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  return {
    year: target.getUTCFullYear(),
    week: Math.ceil(((target.getTime() - yearStart.getTime()) / DAY_MS + 1) / 7)
  };
}

function businessDays(start: Date, end: Date): number {
  const from = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate()));
  const to = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()));
  const direction = to >= from ? 1 : -1;
  let count = 0;
  for (let cursor = from; cursor.getTime() !== to.getTime(); cursor.setUTCDate(cursor.getUTCDate() + direction)) {
    if (direction > 0) {
      const next = new Date(cursor.getTime());
      next.setUTCDate(next.getUTCDate() + 1);
      if (next.getUTCDay() !== 0 && next.getUTCDay() !== 6) count++;
    } else {
      if (cursor.getUTCDay() !== 0 && cursor.getUTCDay() !== 6) count--;
    }
  }
  return count;
}

export function createDateRunner(operation: DateOperation) {
  return (values: Record<string, FieldValue>, locale: Locale = "en"): ToolResult => {
    try {
      let rows: { label: { en: string; zh: string }; value: string; mono?: boolean }[] = [];
      let text = "";
      if (operation === "timestamp") {
        const source = asText(values.input).trim();
        const numeric = Number(source);
        const unit = asText(values.unit) || "seconds";
        const date =
          source && Number.isFinite(numeric)
            ? new Date(unit === "milliseconds" ? numeric : numeric * 1000)
            : parseDate(source);
        if (Number.isNaN(date.getTime())) throw new Error("Invalid timestamp");
        rows = [
          { label: { en: "Date (UTC)", zh: "日期（UTC）" }, value: formatDateTime(date, locale), mono: true },
          { label: { en: "ISO 8601", zh: "ISO 8601" }, value: date.toISOString(), mono: true },
          { label: { en: "Unix seconds", zh: "Unix 秒" }, value: String(Math.floor(date.getTime() / 1000)), mono: true },
          { label: { en: "Unix milliseconds", zh: "Unix 毫秒" }, value: String(date.getTime()), mono: true }
        ];
        text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
      } else if (operation === "date-diff") {
        const start = parseDate(asText(values.start));
        const end = parseDate(asText(values.end));
        const diff = end.getTime() - start.getTime();
        const days = diff / DAY_MS;
        rows = [
          { label: { en: "Days", zh: "天数" }, value: formatNumber(days, locale, 4), mono: true },
          { label: { en: "Weeks", zh: "周数" }, value: formatNumber(days / 7, locale, 4), mono: true },
          { label: { en: "Hours", zh: "小时" }, value: formatNumber(diff / 3_600_000, locale, 2), mono: true },
          { label: { en: "Calendar days", zh: "日历日" }, value: String(Math.trunc(days)), mono: true }
        ];
        text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
      } else if (operation === "date-add" || operation === "era-date") {
        const start = parseDate(asText(values.start ?? values.date));
        const amount = asNumber(values.amount ?? 0);
        if (!Number.isFinite(amount)) throw new Error("Amount must be a number");
        const result = addUnit(start, amount, asText(values.unit) || "days");
        rows = [
          { label: { en: "Result date", zh: "结果日期" }, value: result.toISOString().slice(0, 10), mono: true },
          { label: { en: "Weekday", zh: "星期" }, value: new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", { weekday: "long", timeZone: "UTC" }).format(result) }
        ];
        text = result.toISOString().slice(0, 10);
      } else if (operation === "age" || operation === "day-of-year" || operation === "leap-year" || operation === "week-info" || operation === "date-formats") {
        const date = parseDate(asText(values.date ?? values.start));
        const now = values.asOf ? parseDate(asText(values.asOf)) : new Date();
        const year = date.getUTCFullYear();
        const dayOfYear = Math.floor((Date.UTC(year, date.getUTCMonth(), date.getUTCDate()) - Date.UTC(year, 0, 0)) / DAY_MS);
        const week = isoWeek(date);
        if (operation === "age") {
          let years = now.getUTCFullYear() - date.getUTCFullYear();
          let months = now.getUTCMonth() - date.getUTCMonth();
          let days = now.getUTCDate() - date.getUTCDate();
          if (days < 0) {
            months--;
            const previous = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
            days += previous.getUTCDate();
          }
          if (months < 0) { years--; months += 12; }
          rows = [
            { label: { en: "Age", zh: "年龄" }, value: `${years} y ${months} m ${days} d`, mono: true },
            { label: { en: "Total days", zh: "总天数" }, value: String(Math.floor((now.getTime() - date.getTime()) / DAY_MS)), mono: true }
          ];
          text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
        } else if (operation === "leap-year") {
          const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
          rows = [
            { label: { en: "Leap year", zh: "是否闰年" }, value: leap ? (locale === "zh" ? "是" : "Yes") : (locale === "zh" ? "否" : "No") },
            { label: { en: "Days in year", zh: "全年天数" }, value: leap ? "366" : "365", mono: true }
          ];
          text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
        } else {
          rows = [
            { label: { en: "ISO week", zh: "ISO 周" }, value: `${week.year}-W${String(week.week).padStart(2, "0")}`, mono: true },
            { label: { en: "Day of year", zh: "年内第几天" }, value: String(dayOfYear), mono: true },
            { label: { en: "Weekday", zh: "星期" }, value: new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-US", { weekday: "long", timeZone: "UTC" }).format(date) },
            { label: { en: "ISO date", zh: "ISO 日期" }, value: date.toISOString().slice(0, 10), mono: true },
            { label: { en: "Localized date", zh: "本地化日期" }, value: formatDate(date, locale) }
          ];
          text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
        }
      } else if (operation === "business-days") {
        const count = businessDays(parseDate(asText(values.start)), parseDate(asText(values.end)));
        rows = [{ label: { en: "Business days", zh: "工作日数" }, value: String(count), mono: true }];
        text = String(count);
      } else if (operation === "timezone") {
        const input = asText(values.datetime);
        const fromZone = asText(values.fromZone) || "UTC";
        const toZone = asText(values.toZone) || "Asia/Shanghai";
        const date = zonedDateTimeToUtc(input, fromZone);
        const formatted = formatInZone(date, toZone, locale);
        rows = [
          { label: { en: "Converted time", zh: "转换时间" }, value: formatted, mono: true },
          { label: { en: "ISO 8601 (UTC)", zh: "ISO 8601（UTC）" }, value: date.toISOString(), mono: true }
        ];
        text = formatted;
      } else if (operation === "work-hours") {
        const start = asText(values.start), end = asText(values.end);
        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);
        if (![sh, sm, eh, em].every(Number.isFinite)) throw new Error("Enter both times as HH:mm");
        let minutes = eh * 60 + em - (sh * 60 + sm);
        if (minutes < 0) minutes += 1440;
        minutes -= Math.max(0, asNumber(values.breakMinutes ?? 0) || 0);
        const rate = asNumber(values.hourlyRate ?? 0);
        rows = [
          { label: { en: "Duration", zh: "时长" }, value: `${Math.floor(minutes / 60)}h ${minutes % 60}m`, mono: true },
          { label: { en: "Decimal hours", zh: "十进制小时" }, value: formatNumber(minutes / 60, locale, 4), mono: true },
          { label: { en: "Gross pay", zh: "税前报酬" }, value: formatNumber((minutes / 60) * (Number.isFinite(rate) ? rate : 0), locale, 2), mono: true }
        ];
        text = rows.map((row) => `${row.label[locale]}: ${row.value}`).join("\n");
      } else if (operation === "duration" || operation === "countdown") {
        let seconds =
          operation === "countdown"
            ? (parseDate(asText(values.target)).getTime() - Date.now()) / 1000
            : asNumber(values.seconds);
        if (!Number.isFinite(seconds)) return fail("Enter a valid duration", "请输入有效时长");
        const sign = seconds < 0 ? "-" : "";
        seconds = Math.abs(seconds);
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remaining = Math.floor(seconds % 60);
        text = `${sign}${days}d ${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(remaining).padStart(2, "0")}s`;
        rows = [{ label: { en: "Duration", zh: "时长" }, value: text, mono: true }];
      } else {
        return fail("Unsupported date operation", "不支持的日期操作");
      }
      const primary = text || rows[0]?.value || "";
      return ok(rows, { text: primary });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      return fail(message || "Unable to work with this date", message ? `日期无效：${message}` : "无法处理该日期");
    }
  };
}
