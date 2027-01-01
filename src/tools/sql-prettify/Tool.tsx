import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { SimpleTextTool } from "../_shared/SimpleTextTool";
import { prettifySql, SQL_DIALECTS, type SqlDialect, type SqlIndentStyle, type SqlKeywordCase } from "./logic";

export default function SqlPrettifyTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  return (
    <SimpleTextTool
      initial={{
        input: "select field1, field2, field3 from my_table where my_condition = 1;",
        language: "sql" as SqlDialect,
        keywordCase: "upper" as SqlKeywordCase,
        indentStyle: "standard" as SqlIndentStyle
      }}
      inputKey="input"
      transform={(state) =>
        prettifySql(state.input, {
          language: state.language,
          keywordCase: state.keywordCase,
          indentStyle: state.indentStyle
        })
      }
      inputLabel={zh ? "SQL 查询" : "Your SQL query"}
      outputLabel={zh ? "格式化 SQL" : "Prettified SQL"}
      copyLabel={copy.copy}
      downloadLabel={copy.download}
      filename={() => "query.sql"}
      downloadMimeType="application/sql"
      rows={14}
      renderOptions={({ state, setState }) => (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "方言" : "Dialect"}</span>
            <select
              className="field"
              value={state.language}
              onChange={(event) => setState({ ...state, language: event.target.value as SqlDialect })}
            >
              {SQL_DIALECTS.map((dialect) => (
                <option key={dialect.value} value={dialect.value}>
                  {dialect.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "关键字大小写" : "Keyword case"}</span>
            <select
              className="field"
              value={state.keywordCase}
              onChange={(event) =>
                setState({ ...state, keywordCase: event.target.value as SqlKeywordCase })
              }
            >
              <option value="upper">UPPERCASE</option>
              <option value="lower">lowercase</option>
              <option value="preserve">Preserve</option>
            </select>
          </label>
          <label className="block space-y-1 text-sm">
            <span className="font-semibold text-slate-700">{zh ? "缩进样式" : "Indent style"}</span>
            <select
              className="field"
              value={state.indentStyle}
              onChange={(event) =>
                setState({ ...state, indentStyle: event.target.value as SqlIndentStyle })
              }
            >
              <option value="standard">Standard</option>
              <option value="tabularLeft">Tabular left</option>
              <option value="tabularRight">Tabular right</option>
            </select>
          </label>
        </div>
      )}
    />
  );
}
