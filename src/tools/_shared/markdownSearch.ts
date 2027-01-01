export function searchMarkdown(source: string, query: string): string {
  const needle = query.trim().toLowerCase();
  if (!needle) return source;
  const blocks = source.split(/\n{2,}/);
  const output: string[] = [];
  let currentHeading = "";
  for (const block of blocks) {
    const trimmed = block.trimStart();
    if (trimmed.startsWith("#")) {
      currentHeading = block;
      if (block.toLowerCase().includes(needle)) output.push(block);
      continue;
    }
    if (block.toLowerCase().includes(needle)) {
      if (currentHeading && !output.includes(currentHeading)) output.push(currentHeading);
      output.push(block);
    }
  }
  return output.join("\n\n");
}
