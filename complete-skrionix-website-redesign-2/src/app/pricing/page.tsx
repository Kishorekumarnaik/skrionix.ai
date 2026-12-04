import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, PhoneCall, Smartphone } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ChannelVisualizer } from "@/components/ChannelVisualizer";
import { PricingCalculator, PricingFaq } from "@/components/PricingCalculator";
import { PricingCards } from "@/components/PricingCards";
import {
 AuroraBlobs,
 LightBeams,
 ParticleField,
} from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import {
 IconBolt,
 IconDatabase,
 IconPhoneWave,
 IconServer,
} from "@/components/ui/SkxIcons";
import {
 BUSINESS_NUMBER_MONTHLY,
 CREDIT_VALUE_INR,
 EXTRA_CHANNEL_MONTHLY,
 SIGNUP_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
 title: "Pricing, ₹7/min, ₹9/min & Enterprise Custom",
 description:
 "Simple per-minute voice AI pricing. Pay only for connected talk time: ₹7/min standard voices, ₹9/min ultra-lifelike HD voices, plus a ₹700/month business number and ₹700/month per extra channel.",
};

const BILLING_STEPS = [
 {
 icon: IconDatabase,
 title: `1 credit = ₹${CREDIT_VALUE_INR}`,
 body: "Top up your wallet any time. Credits never expire.",
 },
 {
 icon: IconBolt,
 title: "Billed per connected minute",
 body: "Credits are used only while a call is connected and talking.",
 },
 {
 icon: IconPhoneWave,
 title: `₹${BUSINESS_NUMBER_MONTHLY}/month number`,
 body: `Your dedicated number with 1 channel. Extra channels ₹${EXTRA_CHANNEL_MONTHLY}/month each.`,
 },
];

const ADDONS = [
 {
 icon: Smartphone,
 title: "Business number",
 price: `₹${BUSINESS_NUMBER_MONTHLY}`,
 unit: "/ month · from credits, excl. GST",
 points: [
 "Your own dedicated +91 number",
 "Includes 1 channel (1 call at a time)",
 "DLT-registered, KYC in your name",
 ],
 href: "/docs/phone-numbers",
 cta: "How numbers work",
 },
 {
 icon: PhoneCall,
 title: "Extra channel",
 price: `₹${EXTRA_CHANNEL_MONTHLY}`,
 unit: "/ month · from credits, excl. GST",
 points: [
 "+1 call at a time on your number",
 "Add or remove any month",
 "Works for instant, bulk and inbound",
 ],
 href: "/docs/outbound-campaigns",
 cta: "Channel docs",
 },
];

export default function PricingPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 {/* Hero + per-minute tiers */}
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-14 sm:py-20">
 <AuroraBlobs intensity={0.8} />
 <LightBeams className="opacity-45" />
 <ParticleField count={30} className="opacity-55" />

 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconBolt size={15} />
 Per-Minute Billing Only
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-[34px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-5xl">
 Pay for talk time.{" "}
 <span className="skx-gradient-text">Nothing else.</span>
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#426068] sm:text-lg">
 No monthly subscription and no setup fee. One rate per connected minute:{" "}
 <strong>₹7</strong> for standard voices, <strong>₹9</strong> for ultra-lifelike HD voices, or a
 custom Enterprise rate on volume.
 </p>
 </Reveal>
 </div>

 <div className="relative mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal variant="scale" delay={100}>
 <PricingCards />
 </Reveal>

 <Reveal delay={160}>
 <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#54727A]">
 {[
 "Unanswered calls are ₹0",
 "No setup or platform fee",
 "Top up any time, credits never expire",
 "All INR prices exclude 18% GST",
 ].map((t) => (
 <li key={t} className="inline-flex items-center gap-1.5">
 <CheckCircle2 className="h-3.5 w-3.5 text-[#008B93]" />
 {t}
 </li>
 ))}
 </ul>
 </Reveal>
 </div>
 </section>

 {/* How billing works, 3 steps */}
 <section className="border-b border-[#E5F2F2] bg-white py-14 sm:py-16">
 <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
 <div className="grid gap-4 sm:grid-cols-3">
 {BILLING_STEPS.map((step, idx) => {
 const Icon = step.icon;
 return (
 <Reveal key={step.title} delay={idx * 90}>
 <div className="skx-card-lift flex h-full gap-4 rounded-2xl border border-[#DCEBEB] bg-[#F9FDFD] p-5">
 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#06242C]">
 <Icon size={24} />
 </span>
 <div className="min-w-0">
 <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#008B93]">
 {String(idx + 1).padStart(2, "0")}
 </p>
 <h3 className="font-display text-base font-bold text-[#06242C]">{step.title}</h3>
 <p className="mt-1 text-sm leading-relaxed text-[#4B6870]">{step.body}</p>
 </div>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* Numbers & channels */}
 <section className="border-b border-[#DCEBEB] bg-[#F4FAFA] py-16 sm:py-20">
 <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="max-w-2xl">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
 Numbers &amp; channels
 </p>
 <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
 Your number, and how many calls it takes at once.
 </h2>
 </div>
 </Reveal>

 <div className="mt-8 grid gap-5 md:grid-cols-2">
 {ADDONS.map((addon, idx) => {
 const Icon = addon.icon;
 return (
 <Reveal key={addon.title} delay={idx * 90} variant={idx === 0 ? "left" : "right"}>
 <div className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#CFE3E4] bg-white p-6 sm:p-7">
 <div>
 <div className="flex items-start justify-between gap-4">
 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F7] text-[#00838B]">
 <Icon className="h-5 w-5" />
 </span>
 <div className="text-right">
 <p className="font-display text-3xl font-extrabold tracking-tight text-[#06242C] tabular-nums">
 {addon.price}
 <span className="text-base font-bold text-[#54727A]"> / mo</span>
 </p>
 </div>
 </div>
 <h3 className="mt-4 font-display text-xl font-bold text-[#06242C]">{addon.title}</h3>
 <p className="mt-0.5 text-xs font-medium text-[#5B7A82]">{addon.unit}</p>
 <ul className="mt-4 space-y-2 text-sm text-[#2F4D55]">
 {addon.points.map((p) => (
 <li key={p} className="flex items-start gap-2">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
 {p}
 </li>
 ))}
 </ul>
 </div>
 <Link
 href={addon.href}
 className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00757C] hover:text-[#06242C]"
 >
 {addon.cta}
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </Reveal>
 );
 })}
 </div>

 <div className="mt-8">
 <ChannelVisualizer />
 </div>
 </div>
 </section>

 {/* Calculator */}
 <section className="border-b border-[#DCEBEB] bg-white py-16 sm:py-20">
 <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
 <PricingCalculator />
 </div>
 </section>

 {/* Edge / enterprise band */}
 <section className="relative overflow-hidden bg-[#06242C] py-14 text-white sm:py-16">
 <div
 aria-hidden
 className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,229,223,0.18),transparent_70%)] blur-2xl"
 />
 <div className="relative mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
 <Reveal variant="left">
 <div className="flex items-start gap-4">
 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00E5DF]/15">
 <IconServer size={24} />
 </span>
 <div>
 <h2 className="font-display text-xl font-extrabold sm:text-2xl">
 Already have your own carrier or SIP trunk?
 </h2>
 <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#A9C9D0]">
 Enterprise plans can skip the number fee entirely, connect Exotel, Tata Tele, Twilio or Plivo
 over encrypted SIP and pay only a custom per-minute rate on your volume.
 </p>
 </div>
 </div>
 </Reveal>
 <Reveal variant="right" delay={90}>
 <div className="flex w-full flex-wrap gap-3 lg:w-auto">
 <Link
 href="/contact?plan=enterprise"
 className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-5 py-3 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0] lg:flex-none"
 >
 Talk to us
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <a
 href={SIGNUP_URL}
 className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#225E6C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00E5DF] lg:flex-none"
 >
 Start free
 </a>
 </div>
 </Reveal>
 </div>
 </section>

 {/* Billing FAQs */}
 <section className="bg-[#F8FCFC] py-16 sm:py-20">
 <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <h2 className="mb-8 text-center font-display text-2xl font-extrabold text-[#06242C] sm:text-3xl">
 Billing, minutes &amp; channels, FAQs
 </h2>
 </Reveal>
 <PricingFaq />
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
