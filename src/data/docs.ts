import { DOCS_PART_1 } from "./docs-part1";
import { DOCS_PART_2 } from "./docs-part2";
import type { DocCategory, DocPage } from "./docs-types";

export type {
  DocCallout,
  DocCategory,
  DocCodeTab,
  DocPage,
  DocSection,
  DocTable,
} from "./docs-types";

export const ALL_DOCS: DocPage[] = [...DOCS_PART_1, ...DOCS_PART_2];

export const DOC_CATEGORIES: DocCategory[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    slugs: ["introduction", "quickstart", "authentication", "plans-billing"],
  },
  {
    id: "voice-agents",
    label: "Voice Agents",
    slugs: [
      "creating-agents",
      "prompt-engineering",
      "voices-languages",
      "knowledge-base",
    ],
  },
  {
    id: "telephony-calls",
    label: "Telephony & Calls",
    slugs: [
      "phone-numbers",
      "inbound-calls",
      "outbound-campaigns",
      "sip-trunking",
    ],
  },
  {
    id: "tools-workflows",
    label: "Tools & Workflows",
    slugs: ["mid-call-tools", "call-transfers", "crm-integrations"],
  },
  {
    id: "api-reference",
    label: "API Reference",
    slugs: ["api-calls", "api-agents", "webhooks", "sdks"],
  },
  {
    id: "trust-monitoring",
    label: "Trust & Monitoring",
    slugs: [
      "analytics-observability",
      "compliance-security",
      "troubleshooting-faq",
    ],
  },
];

export function getDocBySlug(slug: string): DocPage | undefined {
  return ALL_DOCS.find((doc) => doc.slug === slug);
}

export function getAdjacentDocs(slug: string): {
  prev: DocPage | null;
  next: DocPage | null;
} {
  const index = ALL_DOCS.findIndex((doc) => doc.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_DOCS[index - 1] : null,
    next: index < ALL_DOCS.length - 1 ? ALL_DOCS[index + 1] : null,
  };
}
