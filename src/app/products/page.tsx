import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
 AuroraBlobs,
 GridFloor,
 ParticleField,
 RisingBubbles,
} from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import {
 IconActivity,
 IconBolt,
 IconDatabase,
 IconGlobeOrbit,
 IconLock,
 IconLayers,
 IconMessageSend,
 IconNeural,
 IconPhoneWave,
 IconRadar,
 IconServer,
 IconSpark,
 IconTransfer,
} from "@/components/ui/SkxIcons";
import { SIGNUP_URL } from "@/lib/constants";

export const metadata: Metadata = {
 title: "Products, Full-Stack AI Voice Platform",
 description:
 "Explore Skrionix AI's voice agent studio, instant outbound lead calling, bulk campaigns, 24/7 inbound reception, mid-call tools, observability, and SIP trunking.",
};

const PRODUCT_MODULES = [
 {
 id: "studio",
 badge: "Core Studio",
 icon: IconNeural,
 title: "Prompt-to-Agent Visual Studio",
 subtitle: "Think it. Refine it. Ship in minutes.",
 description:
 "Describe the AI voice assistant you need in plain text, Skrionix generates the persona, conversation stages, interruption settings, and post-call JSON extraction schema automatically. Refine any behavior by chatting.",
 bullets: [
 "Natural-language editing: 'switch to English if caller asks' or 'add warm transfer'",
 "Version snapshots (v1, v2, v3…) with instant rollback & canary testing",
 "Dynamic caller variables ({{customer_name}}, {{order_id}}, {{city}})",
 "Pre-built templates for sales, support, bookings, and COD verification",
 ],
 docHref: "/docs/creating-agents",
 docLabel: "Agent creation docs",
 },
 {
 id: "outbound",
 badge: "Speed-to-Lead",
 icon: IconBolt,
 title: "Instant Outbound Lead Calling",
 subtitle: "Call every new enquiry in under 15 seconds.",
 description:
 "Connect Meta Lead Ads, Google Ads forms, website landing pages, or portals via webhook, Zapier, or Make. Skrionix dials leads the moment they submit, multiplying answer rates and booked demos.",
 bullets: [
 "Median 11.4-second trigger-to-ring latency across India",
 "Automatic duplicate call guard for repeat form submissions",
 "Books directly into Google Calendar / Cal.com during the call",
 "Writes recording, transcript & disposition tags back to your CRM",
 ],
 docHref: "/docs/outbound-campaigns",
 docLabel: "Outbound calling docs",
 },
 {
 id: "campaigns",
 badge: "High-Throughput",
 icon: IconDatabase,
 title: "Bulk Voice Campaigns",
 subtitle: "Two-way AI conversations across entire CSV lists.",
 description:
 "Not a robotic one-way voice blast: every contact gets an intelligent, responsive conversation. Upload thousands of leads, define calling windows, pacing, and retry schedules, and collect only qualified buyers.",
 bullets: [
 "Run up to 100+ simultaneous channels (unlimited on Enterprise)",
 "Strict IST calling hours & NDNC / DND registry scrubbing",
 "Auto-retries for busy/no-answer + honors 'call me back at 5 PM'",
 "Edit pacing or pause live campaigns without dropping active calls",
 ],
 docHref: "/docs/outbound-campaigns",
 docLabel: "Bulk campaigns guide",
 },
 {
 id: "inbound",
 badge: "24/7 Reception",
 icon: IconPhoneWave,
 title: "Inbound AI Receptionist",
 subtitle: "Replace 'Press 1 for Sales' IVR menus forever.",
 description:
 "Answer every incoming customer call on ring one with zero hold music. Resolve routine queries using your PDF/URL Knowledge Base, recognize returning customers via pre-call webhook, and warm-transfer VIPs.",
 bullets: [
 "Handles traffic spikes without missed or abandoned calls",
 "Sub-60ms voice RAG lookup across brochures, FAQs & policies",
 "Warm whisper transfers give human reps a 1-sentence brief first",
 "Distinct business-hours vs after-hours greeting personas",
 ],
 docHref: "/docs/inbound-calls",
 docLabel: "Inbound setup docs",
 },
 {
 id: "tools",
 badge: "Agentic Workflows",
 icon: IconLayers,
 title: "Mid-Call Tools & CRM Sync",
 subtitle: "Your AI works while it talks.",
 description:
 "Attach custom JSON-schema REST endpoints or toggle one-click integrations so your agent verifies inventory, fires WhatsApp brochures, texts UPI links, and updates HubSpot, Zoho, Salesforce, or LeadSquared live.",
 bullets: [
 "Natural spoken filler phrases during API lookups (>500ms)",
 "Signed HMAC-SHA256 webhooks with 5× exponential retry",
 "WhatsApp templates via Meta Cloud, Interakt, Wati & AiSensy",
 "Official typed Node.js & Python SDKs for engineering teams",
 ],
 docHref: "/docs/mid-call-tools",
 docLabel: "Function calling docs",
 },
 {
 id: "observability",
 badge: "QA & Testing",
 icon: IconActivity,
 title: "Simulated Testing & Observability",
 subtitle: "Total visibility on every single spoken turn.",
 description:
 "Ship voice agents with software-grade discipline. Run adversarial simulated caller suites before launch, inspect P50/P95 turn latency histograms, and auto-score 100% of production recordings against custom QA rubrics.",
 bullets: [
 "Turn-by-turn ASR / LLM / Tool / TTS latency breakdown",
 "Stereo call recordings + timestamped transcripts & AI summaries",
 "Automated sentiment, objection detection & conversion tracking",
 "PII redaction for sensitive Aadhaar, PAN & card digits",
 ],
 docHref: "/docs/analytics-observability",
 docLabel: "Observability docs",
 },
];

const INFRA_POINTS = [
 { icon: IconServer, label: "PCMU, PCMA & Opus 16kHz codecs" },
 { icon: IconTransfer, label: "RFC 2833 DTMF signaling" },
 { icon: IconLock, label: "TLS 1.3 + SRTP encryption" },
 { icon: IconGlobeOrbit, label: "India data residency (Mumbai)" },
 { icon: IconRadar, label: "TRAI DLT & DND guardrails" },
 { icon: IconMessageSend, label: "Static HA IP whitelisting" },
];

export default function ProductsPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 {/* Hero */}
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-16 sm:py-22">
 <AuroraBlobs intensity={0.7} />
 <ParticleField count={30} className="opacity-60" />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <div className="mx-auto max-w-3xl text-center">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconSpark size={15} />
 Skrionix Product Suite
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#06242C] sm:text-5xl">
 Everything you need to run{" "}
 <span className="skx-gradient-text">production voice AI</span> at scale.
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mt-4 text-base leading-relaxed text-[#426068] sm:text-lg">
 From prompt-to-agent authoring to DLT-compliant telephony, real-time mid-call tools, and QA monitoring, unified in one platform starting at ₹7/min.
 </p>
 </Reveal>
 <Reveal delay={210}>
 <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#008B93]/25 transition-all"
 >
 Start for free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 <Link
 href="/docs"
 className="inline-flex items-center gap-2 rounded-xl border border-[#CBE2E3] bg-white px-6 py-3 text-sm font-semibold text-[#06242C] transition-colors hover:border-[#008B93]"
 >
 <BookOpen className="h-4 w-4 text-[#008B93]" />
 Browse documentation
 </Link>
 </div>
 </Reveal>
 </div>
 </div>
 </section>

 {/* Modules grid */}
 <section className="relative overflow-hidden bg-white py-16 sm:py-22">
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <div className="grid gap-6 lg:grid-cols-2">
 {PRODUCT_MODULES.map((mod, idx) => {
 const Icon = mod.icon;
 return (
 <Reveal
 key={mod.id}
 id={mod.id}
 variant={idx % 2 === 0 ? "left" : "right"}
 delay={(idx % 2) * 90}
 className="h-full"
 >
 <article className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-[#FAFDFD] p-7 hover:border-[#008B93] hover:bg-white">
 <div>
 <div className="flex items-center justify-between gap-3">
 <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#06242C]">
 <Icon size={26} />
 </span>
 <span className="rounded-full bg-[#E8F7F7] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#00737A]">
 {mod.badge}
 </span>
 </div>
 <h2 className="mt-5 font-display text-2xl font-extrabold text-[#06242C]">
 {mod.title}
 </h2>
 <p className="mt-1 text-sm font-semibold text-[#007E86]">{mod.subtitle}</p>
 <p className="mt-3 text-sm leading-relaxed text-[#45636B]">{mod.description}</p>
 <ul className="mt-5 space-y-2.5 text-sm text-[#2D4B53]">
 {mod.bullets.map((b) => (
 <li key={b} className="flex items-start gap-2.5">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
 <span>{b}</span>
 </li>
 ))}
 </ul>
 </div>

 <div className="mt-6 flex items-center justify-between border-t border-[#E3F0F0] pt-4">
 <Link
 href={mod.docHref}
 className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#00757C] hover:text-[#06242C]"
 >
 {mod.docLabel}
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <a href={SIGNUP_URL} className="text-xs font-semibold text-[#56747C] hover:text-[#00757C]">
 Try free →
 </a>
 </div>
 </article>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* Telephony & enterprise infra */}
 <section className="relative overflow-hidden bg-[#06242C] py-18 text-white sm:py-24">
 <GridFloor dark />
 <RisingBubbles dark className="opacity-40" />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
 <div className="space-y-5 lg:col-span-6">
 <Reveal variant="left">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5DF]/30 bg-[#00E5DF]/10 px-3 py-1 text-xs font-semibold text-[#5CF7F0]">
 <IconServer size={15} />
 Global &amp; India Edge Telephony
 </span>
 <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
 Managed +91 numbers or Bring Your Own Carrier (SIP).
 </h2>
 <p className="mt-3 text-sm leading-relaxed text-[#A8C8CF] sm:text-base">
 Spin up digital-KYC verified Indian landline/mobile numbers in 5 minutes, or connect Exotel, Tata Tele, Airtel IQ, Twilio, or Plivo directly via encrypted TLS + SRTP trunks to our Mumbai POP.
 </p>
 </Reveal>

 <Reveal delay={120}>
 <div className="grid gap-3 pt-2 text-sm text-[#D1E6EB] sm:grid-cols-2">
 {INFRA_POINTS.map((item) => {
 const Icon = item.icon;
 return (
 <span key={item.label} className="inline-flex items-center gap-2.5">
 <Icon size={20} />
 {item.label}
 </span>
 );
 })}
 </div>
 </Reveal>

 <Reveal delay={180}>
 <div className="flex flex-wrap gap-3 pt-3">
 <Link
 href="/docs/sip-trunking"
 className="group inline-flex items-center gap-2 rounded-xl bg-[#00E5DF] px-5 py-2.5 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
 >
 Read SIP trunking docs
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <Link
 href="/contact?plan=enterprise"
 className="inline-flex items-center gap-2 rounded-xl border border-[#1E5C6A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#00E5DF]"
 >
 Talk to solutions team
 </Link>
 </div>
 </Reveal>
 </div>

 <Reveal className="lg:col-span-6" variant="right" delay={100}>
 <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#185260] shadow-2xl">
 <Image
 src="/images/enterprise-infra.png"
 alt="Skrionix AI low-latency voice infrastructure visualization"
 fill
 className="object-cover"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-[#06242C]/85 via-transparent to-transparent" />
 <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#00E5DF]/25 bg-[#06242C]/85 px-4 py-3 text-xs backdrop-blur-md">
 <span className="font-mono text-[#5CF7F0]">sip.in.skrionix.in:5061</span>
 <span className="text-[#C7E0E6]">Mumbai Edge · P50 360ms</span>
 </div>
 </div>
 </Reveal>
 </div>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
