import { createReferenceRunner } from "../_shared/auto/reference";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "query",
    "kind": "text",
    "label": {
      "en": "Search",
      "zh": "搜索"
    },
    "defaultValue": "",
    "placeholder": {
      "en": "Filter the reference table…",
      "zh": "筛选参考表…"
    }
  }
];
const config = {
  "headers": [
    {
      "en": "Atomic number",
      "zh": "原子序数"
    },
    {
      "en": "Symbol",
      "zh": "符号"
    },
    {
      "en": "Element",
      "zh": "元素"
    },
    {
      "en": "Category",
      "zh": "类别"
    }
  ],
  "rows": [
    [
      "1",
      "H",
      "Hydrogen",
      "Nonmetal"
    ],
    [
      "2",
      "He",
      "Helium",
      "Noble gas"
    ],
    [
      "3",
      "Li",
      "Lithium",
      "Alkali metal"
    ],
    [
      "6",
      "C",
      "Carbon",
      "Nonmetal"
    ],
    [
      "7",
      "N",
      "Nitrogen",
      "Nonmetal"
    ],
    [
      "8",
      "O",
      "Oxygen",
      "Nonmetal"
    ],
    [
      "10",
      "Ne",
      "Neon",
      "Noble gas"
    ],
    [
      "11",
      "Na",
      "Sodium",
      "Alkali metal"
    ],
    [
      "12",
      "Mg",
      "Magnesium",
      "Alkaline earth"
    ],
    [
      "13",
      "Al",
      "Aluminium",
      "Post-transition"
    ],
    [
      "14",
      "Si",
      "Silicon",
      "Metalloid"
    ],
    [
      "15",
      "P",
      "Phosphorus",
      "Nonmetal"
    ],
    [
      "16",
      "S",
      "Sulfur",
      "Nonmetal"
    ],
    [
      "17",
      "Cl",
      "Chlorine",
      "Halogen"
    ],
    [
      "18",
      "Ar",
      "Argon",
      "Noble gas"
    ],
    [
      "19",
      "K",
      "Potassium",
      "Alkali metal"
    ],
    [
      "20",
      "Ca",
      "Calcium",
      "Alkaline earth"
    ],
    [
      "26",
      "Fe",
      "Iron",
      "Transition metal"
    ],
    [
      "29",
      "Cu",
      "Copper",
      "Transition metal"
    ],
    [
      "30",
      "Zn",
      "Zinc",
      "Transition metal"
    ],
    [
      "47",
      "Ag",
      "Silver",
      "Transition metal"
    ],
    [
      "79",
      "Au",
      "Gold",
      "Transition metal"
    ],
    [
      "80",
      "Hg",
      "Mercury",
      "Transition metal"
    ],
    [
      "82",
      "Pb",
      "Lead",
      "Post-transition"
    ],
    [
      "92",
      "U",
      "Uranium",
      "Actinide"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-periodic-table-common-elements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
