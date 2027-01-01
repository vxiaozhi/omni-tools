import messages from "./messages.json";
import { usePluginLocale } from "../../plugin-runtime/context";
import { usePluginShareState } from "../../plugin-runtime/share";
import { CopyButton, Field } from "../../plugin-runtime/ui";
import { arrayToMarkdownTable, buildBenchmarkResults, resultsToBulletList, type BenchmarkSuite } from "./logic";

const HEADER = {
  position: "Position",
  title: "Suite",
  size: "Samples",
  mean: "Mean",
  variance: "Variance"
};

export default function BenchmarkBuilderTool() {
  const locale = usePluginLocale();
  const copy = messages[locale];
  const zh = locale === "zh";
  const { state, setState } = usePluginShareState({
    unit: "",
    suites: [
      { title: "Suite 1", data: [5, 10] },
      { title: "Suite 2", data: [8, 12] }
    ] as BenchmarkSuite[]
  });
  const results = buildBenchmarkResults(state.suites, state.unit);
  const markdown = arrayToMarkdownTable(
    results as unknown as Record<string, unknown>[],
    HEADER
  );
  const bullets = resultsToBulletList(results, HEADER);

  const updateSuite = (suiteIndex: number, updater: (suite: BenchmarkSuite) => BenchmarkSuite) => {
    setState({
      ...state,
      suites: state.suites.map((suite, index) => (index === suiteIndex ? updater(suite) : suite))
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3 overflow-x-auto pb-2">
        {state.suites.map((suite, suiteIndex) => (
          <section key={suiteIndex} className="panel w-full min-w-72 max-w-sm shrink-0 space-y-4 p-4">
            <Field label={zh ? "套件名称" : "Suite name"}>
              <input
                className="field"
                value={suite.title}
                onChange={(event) =>
                  updateSuite(suiteIndex, (current) => ({ ...current, title: event.target.value }))
                }
              />
            </Field>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-700">{zh ? "样本值" : "Suite values"}</p>
              {suite.data.map((value, valueIndex) => (
                <div key={valueIndex} className="flex gap-2">
                  <input
                    className="field font-mono"
                    type="number"
                    value={Number.isFinite(value) ? value : ""}
                    onChange={(event) =>
                      updateSuite(suiteIndex, (current) => ({
                        ...current,
                        data: current.data.map((item, index) =>
                          index === valueIndex
                            ? event.target.value === "" ? Number.NaN : Number(event.target.value)
                            : item
                        )
                      }))
                    }
                  />
                  <button
                    type="button"
                    className="button-secondary !px-3"
                    aria-label="Remove value"
                    onClick={() =>
                      updateSuite(suiteIndex, (current) => ({
                        ...current,
                        data: current.data.filter((_, index) => index !== valueIndex)
                      }))
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="button-secondary"
                onClick={() => updateSuite(suiteIndex, (current) => ({ ...current, data: [...current.data, 0] }))}
              >
                + {zh ? "添加样本" : "Add value"}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="button-secondary"
                onClick={() =>
                  setState({
                    ...state,
                    suites: [
                      ...state.suites.slice(0, suiteIndex + 1),
                      { title: `Suite ${state.suites.length + 1}`, data: [0] },
                      ...state.suites.slice(suiteIndex + 1)
                    ]
                  })
                }
              >
                + {zh ? "添加套件" : "Add suite"}
              </button>
              {state.suites.length > 1 ? (
                <button
                  type="button"
                  className="button-secondary !text-rose-600"
                  onClick={() =>
                    setState({
                      ...state,
                      suites: state.suites.filter((_, index) => index !== suiteIndex)
                    })
                  }
                >
                  {zh ? "删除套件" : "Delete suite"}
                </button>
              ) : null}
            </div>
          </section>
        ))}
      </div>
      <div className="panel flex flex-wrap items-end gap-4 p-5">
        <Field label={zh ? "单位" : "Unit"}>
          <input
            className="field !w-40"
            value={state.unit}
            placeholder="ms"
            onChange={(event) => setState({ ...state, unit: event.target.value })}
          />
        </Field>
        <button
          type="button"
          className="button-secondary"
          onClick={() =>
            setState({
              ...state,
              suites: [
                { title: "Suite 1", data: [] },
                { title: "Suite 2", data: [] }
              ]
            })
          }
        >
          {zh ? "重置套件" : "Reset suites"}
        </button>
      </div>
      <div className="panel overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              {Object.values(HEADER).map((label) => (
                <th key={label} className="p-3">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr key={result.title} className="border-t border-slate-100">
                <td className="p-3">{result.position}</td>
                <td className="p-3 font-medium">{result.title}</td>
                <td className="p-3">{result.size}</td>
                <td className="p-3 font-mono">{result.mean}</td>
                <td className="p-3 font-mono">{result.variance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <CopyButton value={markdown} label={zh ? "复制 Markdown 表格" : "Copy as markdown table"} />
        <CopyButton value={bullets} label={zh ? "复制项目列表" : "Copy as bullet list"} />
        <span className="sr-only">{copy.copy}</span>
      </div>
    </div>
  );
}
