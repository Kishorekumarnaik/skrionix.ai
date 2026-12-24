import type { Metadata } from "next";
import { DocArticle } from "@/components/DocArticle";
import { getAdjacentDocs, getDocBySlug } from "@/data/docs";

export const metadata: Metadata = {
 title: "Documentation, Guides, REST API & Webhooks",
 description:
 "Complete Skrionix AI developer and user documentation: 5-minute quickstart, voice prompt engineering, mid-call tools, SIP trunking, REST APIs, webhooks & SDKs.",
};

export default function DocsIndexPage() {
 const doc = getDocBySlug("introduction")!;
 const { prev, next } = getAdjacentDocs("introduction");

 return (
 <DocArticle doc={doc} prev={prev} next={next} showDirectoryCards />
 );
}
