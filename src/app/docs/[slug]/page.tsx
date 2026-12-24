import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocArticle } from "@/components/DocArticle";
import { ALL_DOCS, getAdjacentDocs, getDocBySlug } from "@/data/docs";

export function generateStaticParams() {
 return ALL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
 params,
}: {
 params: Promise<{ slug: string }>;
}): Promise<Metadata> {
 const { slug } = await params;
 const doc = getDocBySlug(slug);
 if (!doc) {
 return { title: "Documentation Not Found" };
 }
 return {
 title: `${doc.title}, Docs`,
 description: doc.description,
 };
}

export default async function DocSlugPage({
 params,
}: {
 params: Promise<{ slug: string }>;
}) {
 const { slug } = await params;
 const doc = getDocBySlug(slug);
 if (!doc) {
 notFound();
 }

 const { prev, next } = getAdjacentDocs(slug);
 return <DocArticle doc={doc} prev={prev} next={next} />;
}
