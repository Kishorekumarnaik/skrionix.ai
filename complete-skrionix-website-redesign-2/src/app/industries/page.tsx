import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { IndustriesExplorer } from "@/components/IndustriesExplorer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconBuilding } from "@/components/ui/SkxIcons";
import { SIGNUP_URL } from "@/lib/constants";

export const metadata: Metadata = {
 title: "Industries, AI Voice Agents by Vertical",
 description:
 "Deploy industry-tuned AI voice agents for Real Estate, Healthcare, EdTech, BFSI, E-Commerce COD verification, Automotive, Hospitality, and Logistics.",
};

export default function IndustriesPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-16 sm:py-22">
 <AuroraBlobs intensity={0.7} />
 <ParticleField count={26} className="opacity-50" />
 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconBuilding size={15} />
 8 Production Verticals
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#06242C] sm:text-5xl">
 Voice AI playbooks built for{" "}
 <span className="skx-gradient-text">your exact industry.</span>
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mt-4 text-base text-[#426068] sm:text-lg">
 Every vertical comes with pre-tested scripts, objection trees, bilingual code-switching, and CRM tool templates, ready to launch in minutes.
 </p>
 </Reveal>
 </div>
 </section>

 <section className="bg-[#F8FCFC] py-16 sm:py-22">
 <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <IndustriesExplorer />
 </div>
 </section>

 <section className="border-t border-[#DCEBEB] bg-white py-16">
 <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal>
 <h2 className="font-display text-2xl font-extrabold text-[#06242C] sm:text-3xl">
 Don&apos;t see your niche listed?
 </h2>
 <p className="mt-2.5 text-sm text-[#4B6870] sm:text-base">
 Skrionix is prompt-driven: if a human telecaller can do it over the phone, our forward-deployed engineers can help you build and test it in under a day.
 </p>
 </Reveal>
 <Reveal delay={120}>
 <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
 <Link
 href="/contact"
 className="group inline-flex items-center gap-2 rounded-xl bg-[#06242C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B3945]"
 >
 Describe your workflow
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
 >
 Build it free now
 <ArrowUpRight className="h-4 w-4" />
 </a>
 </div>
 </Reveal>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
