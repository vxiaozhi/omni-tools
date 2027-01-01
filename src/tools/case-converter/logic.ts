import {
  camelCase,
  capitalCase,
  constantCase,
  dotCase,
  headerCase,
  noCase,
  paramCase,
  pascalCase,
  pathCase,
  sentenceCase,
  snakeCase
} from "change-case";

const config = { stripRegexp: /[^A-Za-zÀ-ÖØ-öø-ÿ]+/gi };

export function convertCases(input: string): string {
  const formats: Array<[string, string]> = [
    ["lowercase", input.toLocaleLowerCase()],
    ["UPPERCASE", input.toLocaleUpperCase()],
    ["camelCase", camelCase(input, config)],
    ["Capital Case", capitalCase(input, config)],
    ["CONSTANT_CASE", constantCase(input, config)],
    ["dot.case", dotCase(input, config)],
    ["Header-Case", headerCase(input, config)],
    ["no case", noCase(input, config)],
    ["param-case", paramCase(input, config)],
    ["PascalCase", pascalCase(input, config)],
    ["path/case", pathCase(input, config)],
    ["Sentence case", sentenceCase(input, config)],
    ["snake_case", snakeCase(input, config)],
    [
      "mockingCase",
      input.split("").map((char, index) => (index % 2 === 0 ? char.toUpperCase() : char.toLowerCase())).join("")
    ]
  ];
  return formats.map(([label, value]) => `${label}: ${value}`).join("\n");
}
