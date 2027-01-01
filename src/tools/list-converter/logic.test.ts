import { describe, expect, it } from "vitest";
import { convertList, type ListOptions } from "./logic";

const defaults: ListOptions = {
  separator: ", ",
  itemPrefix: "",
  itemSuffix: "",
  listPrefix: "",
  listSuffix: "",
  trimItems: true,
  removeDuplicates: true,
  reverseList: false,
  lowercase: false,
  sort: "none"
};

describe("list converter", () => {
  it("trims, deduplicates, sorts and wraps items", () => {
    expect(
      convertList(" b \na\nb\n", { ...defaults, sort: "asc", itemPrefix: '"', itemSuffix: '"' })
    ).toBe('"a", "b"');
  });
});
