import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LanguagesExplorer } from "@/components/LanguagesExplorer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, OrbitRings, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconGlobeOrbit, IconSpark } from "@/components/ui/SkxIcons";
import { SIGNUP_URL } from "@/lib/constants";

export const metadata: Metadata = {
 title: "Languages, 14+ Indian & Global Accents",
 description:
 "AI voice agents across Hindi, Hinglish, Indian English, Telugu, Tamil, Marathi, Kannada, Malayalam, Gujarati, Bengali, Punjabi, US/UK English, Arabic & Spanish with automatic code-switching.",
};

export default function LanguagesPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-14 sm:py-22">
 <AuroraBlobs intensity={0.7} />
 <ParticleField count={28} className="opacity-50" />
 <OrbitRings className="-right-40 -top-40 hidden opacity-40 lg:block" size={520} />
 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconGlobeOrbit size={15} />
 14+ Languages · 120+ Neural Voices
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-5xl">
 Speak your customer&apos;s language.{" "}
 <span className="skx-gradient-text">Switch the second they do.</span>
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#426068] sm:text-lg">
 Acoustic models trained for real PSTN phone audio, regional names, Indian rupees, and effortless
 mid-sentence Hinglish, Tanglish, and Tenglish code-switching.
 </p>
 </Reveal>
 </div>
 </section>

 <section className="bg-[#F8FCFC] py-14 sm:py-22">
 <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <LanguagesExplorer />
 </div>
 </section>

 <section className="relative overflow-hidden bg-[#06242C] py-14 text-white sm:py-16">
 <div
 aria-hidden
 className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,229,223,0.18),transparent_70%)] blur-2xl"
 />
 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal>
 <h2 className="font-display text-[22px] font-extrabold leading-tight sm:text-3xl">
 Need a custom cloned brand voice or regional dialect?
 </h2>
 <p className="mt-2.5 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-[#A9C9D0] sm:text-base">
 <IconSpark size={16} />
 Upload 2 minutes of verified studio audio on Growth (₹9/min) or work with our audio engineers on
 Enterprise Custom.
 </p>
 </Reveal>
 <Reveal delay={120}>
 <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
 <a
 href={SIGNUP_URL}
 className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-6 py-3 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0] sm:w-auto"
 >
 Start for free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 <Link
 href="/contact?plan=growth"
 className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#225E6C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00E5DF] sm:w-auto"
 >
 Request voice cloning
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </Reveal>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
