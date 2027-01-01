import { generateMeta } from "@it-tools/oggen";

export interface MetaTagInput {
  title: string;
  description: string;
  url: string;
  image: string;
  type: string;
  twitterCard: string;
  twitterSite: string;
  twitterCreator: string;
}

export function generateMetaTags(input: Partial<MetaTagInput>): string {
  const values = Object.fromEntries(
    Object.entries({
      title: input.title,
      description: input.description,
      url: input.url,
      image: input.image,
      type: input.type || "website"
    }).filter(([, value]) => Boolean(value))
  );
  const twitter = Object.fromEntries(
    Object.entries({
      card: input.twitterCard || "summary_large_image",
      site: input.twitterSite,
      creator: input.twitterCreator
    }).filter(([, value]) => Boolean(value))
  );
  return generateMeta({ ...values, twitter }, { generateTwitterCompatibleMeta: true });
}
