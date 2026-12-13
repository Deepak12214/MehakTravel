export type LegalInline =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; text: string; href: string }
  | { type: "br" };

export type LegalBlock =
  | { type: "h"; level: number; text: string }
  | { type: "p"; content: LegalInline[] }
  | { type: "ul"; items: LegalInline[][] }
  | { type: "ol"; items: LegalInline[][] };

export interface LegalDocument {
  slug: string;
  title: string;
  blocks: LegalBlock[];
}
