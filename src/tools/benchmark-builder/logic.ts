export interface BenchmarkSuite {
  title: string;
  data: number[];
}

export interface BenchmarkResult {
  position: number;
  title: string;
  size: number;
  mean: string;
  variance: string;
}

export function computeAverage(data: number[]): number {
  if (data.length === 0) return 0;
  return data.reduce((sum, value) => sum + value, 0) / data.length;
}

export function computeVariance(data: number[]): number {
  const average = computeAverage(data);
  return computeAverage(data.map((value) => (value - average) ** 2));
}

export function arrayToMarkdownTable(
  data: Record<string, unknown>[],
  headerMap: Record<string, string> = {}
): string {
  if (data.length === 0) return "";
  const headers = Object.keys(data[0]);
  const headerRow = `| ${headers.map((header) => headerMap[header] ?? header).join(" | ")} |`;
  const separator = `| ${headers.map(() => "---").join(" | ")} |`;
  const rows = data.map((row) => `| ${headers.map((header) => String(row[header])).join(" | ")} |`);
  return [headerRow, separator, ...rows].join("\n");
}

export function resultsToBulletList(
  results: BenchmarkResult[],
  header: Record<string, string>
): string {
  return results
    .flatMap(({ title, ...sections }) => [
      ` - ${title}`,
      ...Object.entries(sections).map(
        ([key, value]) => `    - ${header[key] ?? key}: ${value}`
      )
    ])
    .join("\n");
}

export function buildBenchmarkResults(suites: BenchmarkSuite[], rawUnit: string): BenchmarkResult[] {
  const round = (value: number) => Math.round(value * 1000) / 1000;
  const cleanUnit = rawUnit.trim();
  const sorted = suites
    .map((suite) => {
      const data = suite.data.filter((value) => Number.isFinite(value));
      return { title: suite.title, data, size: data.length, mean: computeAverage(data), variance: computeVariance(data) };
    })
    .sort((left, right) => left.mean - right.mean);
  const bestMean = sorted[0]?.mean ?? 0;
  return sorted.map((suite, index) => {
    const delta = suite.mean - bestMean;
    const ratio = bestMean === 0 ? "∞" : String(round(suite.mean / bestMean));
    const comparison =
      index !== 0 && bestMean !== suite.mean
        ? ` (+${round(delta)}${cleanUnit} ; x${ratio})`
        : "";
    return {
      position: index + 1,
      title: suite.title,
      size: suite.size,
      mean: `${round(suite.mean)}${cleanUnit}${comparison}`,
      variance: `${round(suite.variance)}${cleanUnit}${cleanUnit ? "²" : ""}`
    };
  });
}
