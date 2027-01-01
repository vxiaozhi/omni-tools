declare module "iarna-toml-esm" {
  export const parse: (value: string) => any;
  export const stringify: (value: unknown) => string;
}

declare module "emojilib" {
  const library: Record<string, string[]>;
  export default library;
}

declare module "unicode-emoji-json" {
  const emoji: Record<
    string,
    {
      name: string;
      slug: string;
      group: string;
      emoji_version: string;
      unicode_version: string;
      skin_tone_support: boolean;
      skin_tone_support_unicode_version?: string;
    }
  >;
  export default emoji;
}

declare module "oui-data" {
  const database: Record<string, string>;
  export default database;
}

declare module "pdf-signature-reader" {
  const verifyPDF: (pdf: ArrayBuffer) => {
    signatures: Array<Record<string, any>>;
  };
  export default verifyPDF;
}

declare module "@it-tools/oggen" {
  interface GenerateMetaOptions {
    generateTwitterCompatibleMeta?: boolean;
  }
  export function generateMeta(
    input: Record<string, unknown>,
    options?: GenerateMetaOptions
  ): string;
}

declare module "mime-db" {
  const database: Record<
    string,
    {
      source?: "iana" | "apache" | "nginx";
      extensions?: string[];
    }
  >;
  export default database;
}
