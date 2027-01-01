import { format as formatSql, type FormatOptionsWithLanguage, type SqlLanguage } from "sql-formatter";

export type SqlDialect = SqlLanguage;
export type SqlKeywordCase = "upper" | "lower" | "preserve";
export type SqlIndentStyle = "standard" | "tabularLeft" | "tabularRight";

export const SQL_DIALECTS: { label: string; value: SqlDialect }[] = [
  { label: "GCP BigQuery", value: "bigquery" },
  { label: "IBM DB2", value: "db2" },
  { label: "Apache Hive", value: "hive" },
  { label: "MariaDB", value: "mariadb" },
  { label: "MySQL", value: "mysql" },
  { label: "Couchbase N1QL", value: "n1ql" },
  { label: "Oracle PL/SQL", value: "plsql" },
  { label: "PostgreSQL", value: "postgresql" },
  { label: "Amazon Redshift", value: "redshift" },
  { label: "Spark", value: "spark" },
  { label: "Standard SQL", value: "sql" },
  { label: "SQLite", value: "sqlite" },
  { label: "SQL Server T-SQL", value: "tsql" }
];

export type SqlFormatResult = { ok: true; value: string } | { ok: false; error: string };

export function prettifySql(
  sql: string,
  options: { language: SqlDialect; keywordCase: SqlKeywordCase; indentStyle: SqlIndentStyle }
): SqlFormatResult {
  if (!sql.trim()) return { ok: true, value: "" };
  try {
    const config: FormatOptionsWithLanguage = {
      keywordCase: options.keywordCase,
      useTabs: false,
      language: options.language,
      indentStyle: options.indentStyle,
      tabulateAlias: true
    };
    return { ok: true, value: formatSql(sql, config) };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : "Invalid SQL" };
  }
}
