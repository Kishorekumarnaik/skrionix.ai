"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Zap } from "lucide-react";
import { INDUSTRIES, type IndustryItem } from "@/data/industries";
import { SIGNUP_URL } from "@/lib/constants";
import { Reveal } from "./ui/Reveal";
import {
  IconActivity,
  IconBuilding,
  IconChart,
  IconDatabase,
  IconGlobeOrbit,
  IconLock,
  IconMessageSend,
  IconRadar,
} from "./ui/SkxIcons";

const CATEGORIES = [
  "All",
  "Sales & Lead Gen",
  "Operations & Support",
  "Collections & Finance",
] as const;

const INDUSTRY_ICONS: Record<string, (typeof IconBuilding) | typeof IconActivity | typeof IconChart | typeof IconDatabase | typeof IconGlobeOrbit | typeof IconLock | typeof IconMessageSend | typeof IconRadar> = {
  "real-estate": IconBuilding,
  healthcare: IconActivity,
  edtech: IconChart,
  bfsi: IconLock,
  ecommerce: IconMessageSend,
  automotive: IconRadar,
  hospitality: IconGlobeOrbit,
  logistics: IconDatabase,
};

export function IndustriesExplorer() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [expandedId, setExpandedId] = useState<string>(INDUSTRIES[0].id);

  const filtered =
    category === "All"
      ? INDUSTRIES
      : INDUSTRIES.filter((item) => item.category === category);

  return (
    <div>
      {/* Filter bar */}
      <Reveal>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                category === cat
                  ? "bg-[#06242C] text-[#5CF7F0] shadow-md shadow-[#06242C]/25"
                  : "border border-[#D2E6E7] bg-white text-[#39575F] hover:border-[#008B93]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Industry cards */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {filtered.map((ind: IndustryItem, idx) => {
          const isOpen = expandedId === ind.id;
          const Icon = INDUSTRY_ICONS[ind.id] ?? IconBuilding;
          return (
            <Reveal key={ind.id} delay={(idx % 2) * 100} variant={idx % 2 === 0 ? "left" : "right"}>
              <article className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-white p-6 shadow-xs hover:border-[#008B93] sm:p-7">
                <div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF7F7]">
                        <Icon size={24} />
                      </span>
                      <div>
                        <span className="inline-block rounded-full bg-[#EAF7F7] px-2.5 py-0.5 text-[11px] font-bold text-[#00737A]">
                          {ind.category}
                        </span>
                        <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#06242C]">
                          {ind.name}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-[#007B82]">{ind.tagline}</p>
                      </div>
                    </div>
                    <div className="w-fit shrink-0 self-start rounded-xl border border-[#CBE5E6] bg-[#F3FAFA] px-3.5 py-2.5 text-left sm:text-right">
                      <p className="font-display text-2xl font-extrabold text-[#06242C] tabular-nums">
                        {ind.heroMetric}
                      </p>
                      <p className="max-w-[110px] text-[10px] font-medium leading-tight text-[#527078]">
                        {ind.heroMetricLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#436169]">{ind.description}</p>

                  <ul className="mt-4 space-y-2 text-sm text-[#2C4951]">
                    {ind.useCases.map((u) => (
                      <li key={u} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Expandable sample opener */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? "" : ind.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#007B82] hover:text-[#06242C]"
                    >
                      <IconMessageSend size={15} />
                      {isOpen ? "Hide sample opening script" : "View sample opening script"}
                    </button>

                    {isOpen && (
                      <div className="relative mt-2.5 overflow-hidden rounded-xl border border-[#144B58] bg-[#06242C] p-4 text-xs leading-relaxed text-[#D8EEF0]">
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#00E5DF]/12 to-transparent"
                        />
                        <p className="relative italic">“{ind.sampleOpening}”</p>
                        <div className="relative mt-3 flex flex-wrap gap-1.5">
                          {ind.midCallTools.map((tool) => (
                            <span
                              key={tool}
                              className="inline-flex items-center gap-1 rounded-md bg-[#00E5DF]/14 px-2 py-0.5 text-[10px] font-semibold text-[#5CF7F0]"
                            >
                              <Zap className="h-2.5 w-2.5" />
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6F2F2] pt-4">
                  <div className="text-xs text-[#54727A]">
                    Recommended:{" "}
                    <span className="font-bold text-[#06242C]">{ind.recommendedPlan}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/contact?plan=${ind.recommendedPlan.toLowerCase().includes("enterprise") ? "enterprise" : ind.recommendedPlan.toLowerCase().includes("growth") ? "growth" : "starter"}&industry=${encodeURIComponent(ind.name)}`}
                      className="group inline-flex items-center gap-1 text-xs font-semibold text-[#3C5A62] hover:text-[#06242C]"
                    >
                      Request custom flow
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <a
                      href={SIGNUP_URL}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#EAF7F7] px-3 py-1.5 text-xs font-bold text-[#007078] transition-colors hover:bg-[#008B93] hover:text-white"
                    >
                      Launch template
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
