import slugify from "@sindresorhus/slugify";

export function slugifyText(value: string): string {
  return slugify(value);
}
