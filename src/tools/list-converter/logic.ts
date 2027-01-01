export interface ListOptions {
  separator: string;
  itemPrefix: string;
  itemSuffix: string;
  listPrefix: string;
  listSuffix: string;
  trimItems: boolean;
  removeDuplicates: boolean;
  reverseList: boolean;
  lowercase: boolean;
  sort: "none" | "asc" | "desc";
}

export function convertList(input: string, options: ListOptions): string {
  let items = input.split(/\r?\n/).map((item) => (options.trimItems ? item.trim() : item));
  if (options.lowercase) items = items.map((item) => item.toLowerCase());
  if (options.removeDuplicates) items = [...new Set(items)];
  if (options.reverseList) items = [...items].reverse();
  if (options.sort !== "none") items = [...items].sort((a, b) => a.localeCompare(b));
  if (options.sort === "desc") items = [...items].reverse();
  items = items.filter((item) => item !== "").map((item) => `${options.itemPrefix}${item}${options.itemSuffix}`);
  return `${options.listPrefix}${items.join(options.separator)}${options.listSuffix}`;
}
