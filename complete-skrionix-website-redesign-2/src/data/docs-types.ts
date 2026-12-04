export interface DocCodeTab {
  label: string;
  language: string;
  code: string;
}

export interface DocTable {
  headers: string[];
  rows: string[][];
}

export interface DocCallout {
  type: "info" | "tip" | "warning";
  title: string;
  body: string;
}

export interface DocSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: Array<{ title: string; detail: string }>;
  callout?: DocCallout;
  table?: DocTable;
  codeTabs?: DocCodeTab[];
}

export interface DocPage {
  slug: string;
  title: string;
  category: string;
  description: string;
  readTime: string;
  badge?: string;
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  endpoint?: string;
  sections: DocSection[];
}

export interface DocCategory {
  id: string;
  label: string;
  slugs: string[];
}
