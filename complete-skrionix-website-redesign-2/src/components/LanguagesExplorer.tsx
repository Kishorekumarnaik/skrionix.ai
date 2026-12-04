"use client";

import { useState } from "react";
import { CheckCircle2, Search } from "lucide-react";
import { LANGUAGE_COVERAGE } from "@/data/voices";
import { Reveal } from "./ui/Reveal";
import { IconBolt, IconGlobeOrbit, IconLanguages, IconSpark, IconWaveform } from "./ui/SkxIcons";

export function LanguagesExplorer() {
 const [search, setSearch] = useState("");
 const [region, setRegion] = useState<"All" | "Bilingual Code-Switch" | "Indian Regional" | "Global">("All");

 const q = search.trim().toLowerCase();
 const filtered = LANGUAGE_COVERAGE.filter((l) => {
 const matchRegion = region === "All" || l.region === region;
 const matchQuery =
 !q || l.name.toLowerCase().includes(q) || l.native.toLowerCase().includes(q);
 return matchRegion && matchQuery;
 });

 return (
 <div className="space-y-14">
 {/* Controls */}
 <Reveal>
 <div className="flex flex-col gap-3 rounded-2xl border border-[#D4E7E8] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
 <div className="relative w-full lg:max-w-md lg:flex-1">
 <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64828A]" />
 <input
 type="text"
 value={search}
 onChange={(e) => setSearch(e.target.value)}
 placeholder="Search language or native script..."
 className="w-full rounded-xl border border-[#D5E7E8] bg-[#F7FBFB] py-2.5 pl-9 pr-3 text-sm text-[#06242C] placeholder-[#6B8890] transition-colors focus:border-[#008B93] focus:bg-white focus:outline-none"
 />
 </div>
 <div className="skx-scroll -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0">
 {(["All", "Bilingual Code-Switch", "Indian Regional", "Global"] as const).map((r) => (
 <button
 key={r}
 type="button"
 onClick={() => setRegion(r)}
 className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
 region === r
 ? "bg-[#06242C] text-[#5CF7F0]"
 : "bg-[#F0F8F8] text-[#39575F] hover:bg-[#E1F1F1]"
 }`}
 >
 {r}
 </button>
 ))}
 </div>
 </div>
 </Reveal>

 {/* Code-switch explainer */}
 <Reveal>
 <div className="grid gap-4 rounded-2xl border border-[#144B58] bg-[#06242C] p-5 text-white sm:p-6 lg:grid-cols-12 lg:items-center">
 <div className="lg:col-span-8">
 <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5CF7F0]">
 <IconWaveform size={15} />
 Automatic code-switching
 </span>
 <h2 className="mt-2 font-display text-xl font-extrabold sm:text-2xl">
 The caller switches language. The agent switches in the same breath.
 </h2>
 <p className="mt-2 text-sm leading-relaxed text-[#A7C8CF]">
 Acoustic models are trained on real Indian PSTN audio, so Hinglish, Tanglish, Tenglish and
 Marathi-English mid-sentence switches are transcribed and spoken natively, without restarting
 the call or changing persona.
 </p>
 </div>
 <div className="grid gap-2.5 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
 {[
 { icon: IconBolt, label: "Detected in 400ms frames" },
 { icon: IconSpark, label: "Same voice persona retained" },
 { icon: IconLanguages, label: "14+ languages, 120+ voices" },
 ].map((item) => {
 const Icon = item.icon;
 return (
 <span
 key={item.label}
 className="inline-flex items-center gap-2 rounded-xl border border-[#185664] bg-[#0A323C] px-3 py-2 text-xs text-[#C7E4E8]"
 >
 <Icon size={17} />
 {item.label}
 </span>
 );
 })}
 </div>
 </div>
 </Reveal>

 {/* Language cards */}
 <div>
 <Reveal>
 <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
 <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-[#06242C]">
 <IconGlobeOrbit size={24} />
 Supported languages ({filtered.length})
 </h2>
 <span className="text-xs text-[#54727A]">Voice demos coming soon</span>
 </div>
 </Reveal>

 {filtered.length === 0 ? (
 <div className="rounded-2xl border border-dashed border-[#C7DFE0] bg-white p-10 text-center text-sm text-[#58767E]">
 No languages match &ldquo;{search}&rdquo;. Clear the search to see all 14 languages.
 </div>
 ) : (
 <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
 {filtered.map((lang, idx) => (
 <Reveal key={lang.name} delay={(idx % 4) * 70}>
 <div className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-white p-5 hover:border-[#8FD0D2]">
 <div>
 <div className="flex items-start justify-between gap-2">
 <div className="min-w-0">
 <h3 className="truncate font-display text-base font-extrabold text-[#06242C]">
 {lang.name}
 </h3>
 <p className="mt-0.5 text-sm font-semibold text-[#00757C]">{lang.native}</p>
 </div>
 <span className="shrink-0 rounded-md border border-[#DCEBEB] bg-[#F6FBFB] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#516F77]">
 {lang.voices} voices
 </span>
 </div>
 <p className="mt-3 text-xs text-[#4F6D75]">
 {lang.region} · {lang.speakers} speakers
 </p>
 </div>
 <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6F2F2] pt-3">
 {lang.codeSwitch ? (
 <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#00737A]">
 <CheckCircle2 className="h-3 w-3" /> Auto code-switch
 </span>
 ) : (
 <span className="text-[11px] text-[#64828A]">Optional switching</span>
 )}
 <span className="rounded-full bg-[#06242C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5CF7F0]">
 {lang.status}
 </span>
 </div>
 </div>
 </Reveal>
 ))}
 </div>
 )}
 </div>

 {/* Coverage matrix */}
 <div>
 <Reveal>
 <h2 className="mb-5 font-display text-2xl font-extrabold text-[#06242C]">
 Full coverage matrix
 </h2>
 </Reveal>
 <Reveal delay={80}>
 <div className="overflow-x-auto rounded-2xl border border-[#D4E7E8] bg-white skx-scroll">
 <table className="w-full min-w-[640px] text-left text-sm">
 <thead className="border-b border-[#DCEBEB] bg-[#F3FAFA] text-[11px] font-bold uppercase tracking-wider text-[#3F5D65]">
 <tr>
 <th className="px-4 py-3.5 sm:px-5">Language</th>
 <th className="px-4 py-3.5 sm:px-5">Native Script</th>
 <th className="px-4 py-3.5 sm:px-5">Region</th>
 <th className="px-4 py-3.5 sm:px-5">Reach</th>
 <th className="px-4 py-3.5 sm:px-5">Voices</th>
 <th className="px-4 py-3.5 sm:px-5">Auto Code-Switch</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-[#E9F3F3]">
 {filtered.map((lang) => (
 <tr key={lang.name} className="transition-colors hover:bg-[#F9FDFD]">
 <td className="px-4 py-3 font-semibold text-[#06242C] sm:px-5 sm:py-3.5">
 {lang.name}
 </td>
 <td className="px-4 py-3 font-medium text-[#00757C] sm:px-5 sm:py-3.5">
 {lang.native}
 </td>
 <td className="px-4 py-3 text-[#49676F] sm:px-5 sm:py-3.5">{lang.region}</td>
 <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#49676F] sm:px-5 sm:py-3.5">
 {lang.speakers}
 </td>
 <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#06242C] sm:px-5 sm:py-3.5">
 {lang.voices}
 </td>
 <td className="px-4 py-3 sm:px-5 sm:py-3.5">
 {lang.codeSwitch ? (
 <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-xs font-semibold text-[#00737A]">
 <CheckCircle2 className="h-3 w-3" /> Automatic
 </span>
 ) : (
 <span className="text-xs text-[#64828A]">Optional</span>
 )}
 </td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </Reveal>
 </div>
 </div>
 );
}
