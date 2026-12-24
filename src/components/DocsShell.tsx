"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { ALL_DOCS, DOC_CATEGORIES } from "@/data/docs";
import { CONTACT_EMAIL, SIGNUP_URL } from "@/lib/constants";
import { IconMailSignal, IconRocket, IconWaveform } from "./ui/SkxIcons";

/** Thin gradient progress bar tracking article scroll depth. */
export function ScrollProgress() {
 const [progress, setProgress] = useState(0);
 const raf = useRef(0);

 useEffect(() => {
 function update() {
 cancelAnimationFrame(raf.current);
 raf.current = requestAnimationFrame(() => {
 const doc = document.documentElement;
 const max = doc.scrollHeight - doc.clientHeight;
 setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
 });
 }
 update();
 window.addEventListener("scroll", update, { passive: true });
 window.addEventListener("resize", update);
 return () => {
 cancelAnimationFrame(raf.current);
 window.removeEventListener("scroll", update);
 window.removeEventListener("resize", update);
 };
 }, []);

 return (
 <div className="pointer-events-none fixed inset-x-0 top-[68px] z-40 h-[2px] bg-transparent">
 <div
 className="h-full bg-gradient-to-r from-[#00E5DF] via-[#008B93] to-[#074F5B] shadow-[0_0_12px_rgba(0,229,223,0.65)] transition-[width] duration-150 ease-out"
 style={{ width: `${progress * 100}%` }}
 />
 </div>
 );
}

interface DocsShellProps {
 children: ReactNode;
}

export function DocsShell({ children }: DocsShellProps) {
 const pathname = usePathname();
 const [query, setQuery] = useState("");
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
 const inputRef = useRef<HTMLInputElement | null>(null);

 const activeSlug =
 pathname === "/docs" || pathname === "/docs/"
 ? "introduction"
 : pathname.replace(/^\/docs\//, "").split("/")[0];

 useEffect(() => {
 function onKeyDown(e: KeyboardEvent) {
 if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
 e.preventDefault();
 inputRef.current?.focus();
 }
 }
 window.addEventListener("keydown", onKeyDown);
 return () => window.removeEventListener("keydown", onKeyDown);
 }, []);

 const q = query.trim().toLowerCase();
 const searchMatches = q
 ? ALL_DOCS.filter(
 (doc) =>
 doc.title.toLowerCase().includes(q) ||
 doc.description.toLowerCase().includes(q) ||
 doc.category.toLowerCase().includes(q) ||
 doc.sections.some((s) => s.heading.toLowerCase().includes(q))
 )
 : [];

 const sidebarContent = (
 <div className="space-y-6">
 {/* Live search */}
 <div className="relative">
 <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#5E7C84]" />
 <input
 ref={inputRef}
 type="text"
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 placeholder="Search 22 docs..."
 aria-label="Search documentation pages"
 className="w-full rounded-xl border border-[#CFE3E4] bg-[#F7FBFB] py-2 pl-8 pr-12 text-xs text-[#06242C] placeholder-[#6B8890] transition-colors focus:border-[#008B93] focus:bg-white focus:outline-none"
 />
 {query ? (
 <button
 type="button"
 onClick={() => setQuery("")}
 aria-label="Clear search"
 className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5E7C84] hover:text-[#06242C]"
 >
 <X className="h-3.5 w-3.5" />
 </button>
 ) : (
 <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-[#CFE3E4] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#5E7C84]">
 ⌘K
 </kbd>
 )}
 </div>

 {q ? (
 <div className="space-y-1.5">
 <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[#54727A]">
 {searchMatches.length} result{searchMatches.length === 1 ? "" : "s"}
 </p>
 {searchMatches.length === 0 ? (
 <p className="px-2 py-3 text-xs text-[#64828A]">
 No documentation matches &ldquo;{query}&rdquo;.
 </p>
 ) : (
 searchMatches.map((doc) => (
 <Link
 key={doc.slug}
 href={`/docs/${doc.slug}`}
 onClick={() => {
 setQuery("");
 setMobileMenuOpen(false);
 }}
 className="block rounded-lg border border-transparent px-2.5 py-2 text-xs transition-colors hover:border-[#CFE3E4] hover:bg-[#F2FAFA]"
 >
 <p className="font-semibold text-[#06242C]">{doc.title}</p>
 <p className="text-[10px] text-[#007B82]">{doc.category}</p>
 </Link>
 ))
 )}
 </div>
 ) : (
 <nav aria-label="Documentation sections" className="space-y-5">
 {DOC_CATEGORIES.map((cat) => (
 <div key={cat.id}>
 <h3 className="px-2.5 text-[11px] font-extrabold uppercase tracking-wider text-[#00737A]">
 {cat.label}
 </h3>
 <ul className="mt-1.5 space-y-0.5">
 {cat.slugs.map((slug) => {
 const doc = ALL_DOCS.find((d) => d.slug === slug);
 if (!doc) return null;
 const active = activeSlug === doc.slug;
 return (
 <li key={slug}>
 <Link
 href={slug === "introduction" ? "/docs" : `/docs/${slug}`}
 onClick={() => setMobileMenuOpen(false)}
 className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-all duration-300 ${
 active
 ? "border-l-2 border-[#008B93] bg-[#E6F7F7] font-semibold text-[#006A71]"
 : "border-l-2 border-transparent text-[#38565E] hover:bg-[#F2FAFA] hover:text-[#06242C]"
 }`}
 >
 <span className="truncate">{doc.title}</span>
 {doc.method && (
 <span className="shrink-0 rounded bg-[#06242C] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#5CF7F0]">
 {doc.method}
 </span>
 )}
 </Link>
 </li>
 );
 })}
 </ul>
 </div>
 ))}
 </nav>
 )}

 {/* Quick Studio CTA */}
 <div className="relative overflow-hidden rounded-xl border border-[#D4E7E8] bg-[#F3FAFA] p-3.5">
 <span
 aria-hidden
 className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.28),transparent_70%)] blur-xl skx-pulse-glow"
 />
 <div className="relative space-y-2.5">
 <p className="flex items-center gap-1.5 text-xs font-bold text-[#06242C]">
 <IconRocket size={15} />
 Ready to run a live call?
 </p>
 <p className="text-[11px] leading-relaxed text-[#4C6A72]">
 Create a free account on app.skrionix.in. Standard voices ₹7/min, HD voices ₹9/min.
 </p>
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg group flex items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
 >
 Get API Key Free
 <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="flex items-center justify-center gap-1 text-[11px] font-medium text-[#00737A] hover:text-[#06242C]"
 >
 <IconMailSignal size={13} />
 {CONTACT_EMAIL}
 </a>
 </div>
 </div>
 </div>
 );

 return (
 <div className="relative">
 <ScrollProgress />

 {/* Mobile docs drawer trigger */}
 <div className="sticky top-[68px] z-30 -mx-4 flex items-center justify-between border-b border-[#DCEBEB] bg-[#F7FBFB]/95 px-4 py-2.5 backdrop-blur-md sm:-mx-6 lg:hidden">
 <button
 type="button"
 onClick={() => setMobileMenuOpen((v) => !v)}
 className="inline-flex items-center gap-2 text-xs font-bold text-[#06242C]"
 >
 {mobileMenuOpen ? (
 <X className="h-4 w-4 text-[#008B93]" />
 ) : (
 <Menu className="h-4 w-4 text-[#008B93]" />
 )}
 <IconWaveform size={15} />
 Docs Navigation (22 pages)
 </button>
 <span className="max-w-[150px] truncate font-mono text-[10px] text-[#5B7A82]">
 /{activeSlug}
 </span>
 </div>

 <div
 className={`overflow-hidden border-b border-[#DCEBEB] bg-white transition-[max-height] duration-500 lg:hidden ${
 mobileMenuOpen ? "max-h-[720px]" : "max-h-0"
 }`}
 >
 <div className="py-5">{sidebarContent}</div>
 </div>

 <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
 <div
 aria-hidden
 className="skx-dot-grid pointer-events-none absolute inset-0 opacity-40"
 />
 <div className="relative lg:grid lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-10">
 <aside className="hidden border-r border-[#E4F1F1] py-8 pr-6 lg:block">
 <div className="skx-scroll sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-1">
 {sidebarContent}
 </div>
 </aside>

 <div className="min-w-0 py-8 lg:py-10">{children}</div>
 </div>
 </div>
 </div>
 );
}
