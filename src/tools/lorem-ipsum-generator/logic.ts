const vocabulary = [
  "a", "ac", "accumsan", "ad", "adipiscing", "aenean", "aliquam", "aliquet", "amet",
  "ante", "aptent", "arcu", "at", "auctor", "bibendum", "blandit", "class", "commodo",
  "condimentum", "congue", "consectetur", "consequat", "conubia", "convallis", "cras",
  "cubilia", "cum", "curabitur", "curae", "dapibus", "diam", "dictum", "dictumst",
  "dignissim", "dolor", "donec", "dui", "duis", "egestas", "eget", "eleifend",
  "elementum", "elit", "enim", "erat", "eros", "est", "et", "etiam", "eu", "euismod",
  "facilisi", "faucibus", "felis", "fermentum", "feugiat", "fringilla", "fusce",
  "gravida", "habitant", "habitasse", "hac", "hendrerit", "himenaeos", "iaculis", "id",
  "imperdiet", "in", "inceptos", "integer", "interdum", "ipsum", "justo", "lacinia",
  "lacus", "laoreet", "lectus", "leo", "ligula", "litora", "lobortis", "lorem", "luctus",
  "maecenas", "magna", "magnis", "malesuada", "massa", "mattis", "mauris", "metus", "mi",
  "molestie", "mollis", "montes", "morbi", "mus", "nam", "nascetur", "natoque", "nec",
  "neque", "netus", "nisi", "nisl", "non", "nostra", "nulla", "nullam", "nunc", "odio",
  "orci", "ornare", "parturient", "pellentesque", "penatibus", "per", "pharetra",
  "phasellus", "placerat", "platea", "porta", "porttitor", "posuere", "potenti", "praesent",
  "pretium", "primis", "proin", "pulvinar", "purus", "quam", "quis", "quisque", "rhoncus",
  "ridiculus", "risus", "rutrum", "sagittis", "sapien", "scelerisque", "sed", "sem",
  "semper", "senectus", "sit", "sociis", "sociosqu", "sodales", "sollicitudin", "suscipit",
  "suspendisse", "taciti", "tellus", "tempor", "tempus", "tincidunt", "torquent", "tortor",
  "turpis", "ullamcorper", "ultrices", "ultricies", "urna", "varius", "vehicula", "vel",
  "velit", "venenatis", "vestibulum", "vitae", "vivamus", "viverra", "volutpat", "vulputate"
];

const firstSentence = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

export function randomInt(min: number, max: number, random: () => number = Math.random): number {
  const low = Math.ceil(Math.min(min, max));
  const high = Math.floor(Math.max(min, max));
  return low + Math.floor(Math.min(0.999999999, Math.max(0, random())) * (high - low + 1));
}

export function generateSentence(
  length: number,
  random: () => number = Math.random
): string {
  const sentence = Array.from({ length }, () =>
    vocabulary[randomInt(0, vocabulary.length - 1, random)]
  ).join(" ");
  return `${sentence.charAt(0).toUpperCase()}${sentence.slice(1)}.`;
}

export interface LoremOptions {
  paragraphCount?: number;
  sentencePerParagraph?: number;
  wordCount?: number;
  startWithLoremIpsum?: boolean;
  asHtml?: boolean;
  random?: () => number;
}

export function generateLoremIpsum({
  paragraphCount = 1,
  sentencePerParagraph = 3,
  wordCount = 10,
  startWithLoremIpsum = true,
  asHtml = false,
  random = Math.random
}: LoremOptions = {}): string {
  const paragraphs = Array.from({ length: Math.max(0, paragraphCount) }, () =>
    Array.from({ length: Math.max(0, sentencePerParagraph) }, () =>
      generateSentence(Math.max(1, wordCount), random)
    )
  );
  if (startWithLoremIpsum && paragraphs.length > 0 && paragraphs[0].length > 0) {
    paragraphs[0][0] = firstSentence;
  }
  if (asHtml) return `<p>${paragraphs.map((paragraph) => paragraph.join(" ")).join("</p>\n\n<p>")}</p>`;
  return paragraphs.map((paragraph) => paragraph.join(" ")).join("\n\n");
}
