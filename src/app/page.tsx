import Image from "next/image";
import Link from "next/link";
import {
 ArrowRight,
 ArrowUpRight,
 BookOpen,
 CheckCircle2,
 Headphones,
 PhoneForwarded,
 ShieldCheck,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import {
 CapabilityMarquee,
 ChannelsTabs,
 HeroPromptBox,
 LiveCallSimulator,
} from "@/components/HomeInteractive";
import { Navbar } from "@/components/Navbar";
import { PricingCards } from "@/components/PricingCards";
import { HeroScene3DClient } from "@/components/three/HeroScene3DClient";
import { IconBuilding } from "@/components/ui/SkxIcons";
import {
 IconCalendarCheck,
 IconChart,
 IconDatabase,
 IconGlobeOrbit,
 IconLock,
 IconMessageSend,
 IconRocket,
 IconServer,
 IconSpark,
 IconTransfer,
 IconWaveform,
} from "@/components/ui/SkxIcons";
import {
 AuroraBlobs,
 GridFloor,
 LightBeams,
 OrbitRings,
 ParticleField,
 RisingBubbles,
} from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT_EMAIL, SIGNUP_URL } from "@/lib/constants";

const HERO_STATS = [
 { icon: IconWaveform, val: "< 380ms", label: "Median voice latency" },
 { icon: IconGlobeOrbit, val: "14+", label: "Indian & global languages" },
 { icon: IconSpark, val: "₹7 / min", label: "All-inclusive Starter rate" },
 { icon: IconServer, val: "99.95%", label: "Telephony uptime SLA" },
];

const AGENTIC_CARDS = [
 {
 icon: IconCalendarCheck,
 title: "Books appointments",
 desc: "Checks live Cal.com, Google Calendar, or clinic EHR availability and locks in slots while talking.",
 tag: "book_slot()",
 },
 {
 icon: IconMessageSend,
 title: "Sends WhatsApp & SMS",
 desc: "Fires brochure PDFs, Google Maps pins, fasting instructions, or UPI payment links instantly.",
 tag: "send_whatsapp()",
 },
 {
 icon: IconDatabase,
 title: "Looks up & writes CRM",
 desc: "Reads order status or inventory live, then writes disposition tags and extracted JSON to your CRM.",
 tag: "sync_crm()",
 },
 {
 icon: IconTransfer,
 title: "Warm human transfer",
 desc: "Whispers a 1-sentence caller summary to your sales rep or supervisor before bridging the call.",
 tag: "sip_transfer()",
 },
];

export default function HomePage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 {/* ============================ HERO ============================ */}
 <section className="relative overflow-hidden skx-hero-mesh">
 <AuroraBlobs intensity={0.85} />
 <LightBeams className="opacity-60" />
 <ParticleField count={42} className="opacity-70" />
 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-25 mix-blend-multiply">
 <Image
 src="/images/hero-waveform.png"
 alt=""
 fill
 priority
 className="object-cover object-center"
 />
 </div>
 <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#008B93]/40 to-transparent" />

 <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-20">
 <div className="grid items-center gap-10 lg:grid-cols-12">
 {/* Left: headline */}
 <div className="lg:col-span-7">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#006F76] shadow-xs">
 <span className="skx-blink h-2 w-2 rounded-full bg-[#00C8C2]" />
 Trusted for Indian &amp; Global Voice AI · From ₹7/min
 </span>
 </Reveal>

 <Reveal variant="up" delay={90}>
 <h1 className="mt-6 max-w-3xl font-display text-[33px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#06242C] sm:text-5xl lg:text-[64px]">
 What should your{" "}
 <span className="skx-gradient-text">AI voice agent</span> do?
 </h1>
 </Reveal>

 <Reveal variant="up" delay={170}>
 <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3F5D65] sm:text-lg">
 Build, test, and ship natural-sounding voice AI assistants just by prompting. Instant lead calling, bulk campaigns, and 24/7 inbound reception in 14+ languages.
 </p>
 </Reveal>

 <Reveal variant="up" delay={230}>
 <div className="mt-7 flex flex-wrap items-center gap-3">
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#008B93]/25 transition-all"
 >
 Start for free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 <Link
 href="/contact"
 className="group inline-flex items-center gap-2 rounded-xl border border-[#CBE2E3] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#06242C] backdrop-blur transition-colors hover:border-[#008B93] hover:text-[#00737A]"
 >
 Talk to sales
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </Reveal>

 <Reveal variant="up" delay={290}>
 <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#53727A]">
 {["No setup fee", "No card required to test", "Unanswered calls are ₹0"].map((t) => (
 <li key={t} className="inline-flex items-center gap-1.5">
 <CheckCircle2 className="h-3.5 w-3.5 text-[#008B93]" />
 {t}
 </li>
 ))}
 </ul>
 </Reveal>
 </div>

 {/* Right: 3D scene */}
 <div className="relative lg:col-span-5">
 <Reveal variant="scale" delay={160}>
 <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[440px]">
 <OrbitRings className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" size={520} />
 <div className="absolute inset-0">
 <HeroScene3DClient />
 </div>

 {/* Floating glass chips */}
 <div className="skx-float absolute left-0 top-[4%] rounded-xl border border-[#BFE2E3] bg-white/85 px-3 py-2 shadow-lg backdrop-blur-md sm:-left-2 sm:top-[12%]">
 <p className="font-mono text-[10px] text-[#5B7A82]">P50 turn latency</p>
 <p className="font-display text-sm font-extrabold text-[#06242C]">
 358<span className="text-[#008B93]">ms</span>
 </p>
 </div>

 <div
 className="skx-float-alt absolute -right-3 top-[38%] hidden rounded-xl border border-[#BFE2E3] bg-white/85 px-3 py-2 shadow-lg backdrop-blur-md sm:block"
 style={{ animationDelay: "1.4s" }}
 >
 <p className="font-mono text-[10px] text-[#5B7A82]">Languages live</p>
 <p className="font-display text-sm font-extrabold text-[#06242C]">
 14<span className="text-[#008B93]">+</span>
 </p>
 </div>

 <div
 className="skx-float-slow absolute bottom-[2%] right-0 rounded-xl border border-[#BFE2E3] bg-white/85 px-3 py-2 shadow-lg backdrop-blur-md sm:bottom-[10%] sm:left-[8%] sm:right-auto"
 style={{ animationDelay: "0.7s" }}
 >
 <p className="flex items-center gap-1.5 font-mono text-[10px] text-[#5B7A82]">
 <span className="skx-blink h-1.5 w-1.5 rounded-full bg-[#00C2B8]" />
 Mumbai edge
 </p>
 <p className="font-display text-sm font-extrabold text-[#06242C]">
 42<span className="text-[#008B93]">ms</span>
 </p>
 </div>
 </div>
 </Reveal>
 </div>
 </div>

 {/* Prompt studio */}
 <div className="mt-12 lg:mt-6">
 <HeroPromptBox />
 </div>

 {/* Metrics strip */}
 <Reveal delay={120}>
 <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-[#D4E7E8] bg-white/80 p-5 backdrop-blur-sm shadow-sm sm:grid-cols-4 sm:gap-6 sm:p-6">
 {HERO_STATS.map((stat) => {
 const Icon = stat.icon;
 return (
 <div
 key={stat.label}
 className="group flex items-center gap-3 sm:border-r sm:border-[#E4F0F0] sm:pr-4 sm:last:border-r-0"
 >
 <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF7F7] transition-colors duration-500 group-hover:bg-[#06242C]">
 <Icon size={20} />
 </span>
 <div>
 <p className="font-display text-xl font-extrabold tracking-tight text-[#06242C] tabular-nums sm:text-2xl">
 {stat.val}
 </p>
 <p className="text-[11px] font-medium text-[#5B7A82]">{stat.label}</p>
 </div>
 </div>
 );
 })}
 </div>
 </Reveal>
 </div>
 </section>

 {/* ======================= MARQUEE ======================= */}
 <CapabilityMarquee />

 {/* ==================== HOW IT WORKS ==================== */}
 <section className="relative overflow-hidden border-b border-[#E5F2F2] bg-[#F8FCFC] py-20 sm:py-24">
 <div aria-hidden className="skx-dot-grid pointer-events-none absolute inset-0 opacity-60" />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <LiveCallSimulator />
 </div>
 </section>

 {/* ============= ONE AGENT, EVERY CHANNEL ============= */}
 <section className="relative overflow-hidden border-b border-[#E5F2F2] bg-[#F8FCFC] py-20 sm:py-24">
 <ParticleField count={26} className="opacity-50" />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="mb-8 max-w-2xl">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
 One Skrionix Agent, Every Channel
 </p>
 <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
 New leads, old lists, incoming calls. Same AI employee.
 </h2>
 </div>
 </Reveal>
 <ChannelsTabs />
 </div>
 </section>

 {/* ============ AGENTIC, NOT JUST TALKING ============ */}
 <section className="relative overflow-hidden border-b border-[#E5F2F2] bg-white py-20 sm:py-24">
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="mx-auto max-w-2xl text-center">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
 Agentic, Not Just Talking
 </p>
 <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
 Lifelike voices. Now with real-time hands.
 </h2>
 <p className="mt-3 text-base text-[#46646C]">
 While your Skrionix agent speaks, it executes real business actions mid-call, so nobody has to clean up tickets afterward.
 </p>
 </div>
 </Reveal>

 <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
 {AGENTIC_CARDS.map((item, idx) => {
 const Icon = item.icon;
 return (
 <Reveal key={item.title} delay={idx * 90}>
 <div className="skx-card-lift group h-full rounded-2xl border border-[#DCEBEB] bg-[#F9FDFD] p-6 hover:border-[#00979D] hover:bg-white">
 <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E7F7F7] transition-colors duration-500 group-hover:bg-[#06242C]">
 <Icon size={26} />
 </div>
 <h3 className="mt-4 font-display text-lg font-bold text-[#06242C]">{item.title}</h3>
 <p className="mt-2 text-sm leading-relaxed text-[#4B6870]">{item.desc}</p>
 <p className="mt-4 inline-block rounded-md bg-[#EBF6F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#007078]">
 {item.tag}
 </p>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* ============ BUILT IN, SO YOU DON'T HAVE TO ============ */}
 <section className="relative overflow-hidden border-b border-[#DCEBEB] bg-[#F4FAFA] py-20 sm:py-24">
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="max-w-2xl">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
 Built-In Infrastructure
 </p>
 <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
 Built in, so your engineers don&apos;t have to.
 </h2>
 </div>
 </Reveal>

 <div className="mt-10 grid gap-5 lg:grid-cols-12">
 <Reveal className="lg:col-span-5" variant="left">
 <div className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#CFE3E4] bg-white p-7">
 <div>
 <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7F7]">
 <IconServer size={24} />
 </span>
 <h3 className="mt-4 font-display text-xl font-bold text-[#06242C]">
 Numbers in 5 minutes
 </h3>
 <p className="mt-2 text-sm leading-relaxed text-[#47656D]">
 Complete guided digital KYC inside app.skrionix.in and activate an IVRS-ready +91 or global virtual number immediately, or plug in your own SIP trunk.
 </p>
 </div>
 <div className="mt-6 flex flex-wrap gap-2">
 {["KYC done", "IVRS-ready +91", "BYOC SIP ready"].map((chip, i) => (
 <span
 key={chip}
 className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
 i === 2
 ? "bg-[#F1F6F7] text-[#3C5A62]"
 : "bg-[#E8F7F7] text-[#007078]"
 }`}
 >
 {i < 2 && <CheckCircle2 className="h-3.5 w-3.5" />}
 {chip}
 </span>
 ))}
 </div>
 </div>
 </Reveal>

 <Reveal className="lg:col-span-7" variant="right" delay={90}>
 <div className="skx-card-lift h-full rounded-2xl border border-[#CFE3E4] bg-white p-7">
 <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7F7]">
 <IconRocket size={24} />
 </span>
 <h3 className="mt-4 font-display text-xl font-bold text-[#06242C]">
 Smart auto-retries &amp; verbal callbacks
 </h3>
 <p className="mt-2 text-sm leading-relaxed text-[#47656D]">
 Busy, no answer, or &ldquo;I&apos;m driving, call me at 5 PM&rdquo; are all handled automatically, with full memory of the earlier attempt.
 </p>

 <div className="mt-6 grid gap-3 sm:grid-cols-3">
 {[
 { step: "1", time: "10:00 AM · Call 1", status: "Busy · ₹0 billed", accent: "border-amber-200 bg-amber-50/70 text-amber-800" },
 { step: "2", time: "Auto-scheduled", status: "Queued for 5:00 PM IST", accent: "border-[#CBE5E6] bg-[#F2FAFA] text-[#006F76]" },
 { step: "3", time: "5:00 PM · Call 2", status: "Connected · Visit booked", accent: "border-[#008B93] bg-[#06242C] text-[#5CF7F0]" },
 ].map((item, i) => (
 <Reveal key={item.step} delay={i * 120} variant="scale">
 <div className={`h-full rounded-xl border p-3.5 ${item.accent}`}>
 <span className="font-mono text-[10px] font-bold uppercase opacity-75">
 Step {item.step}
 </span>
 <p className="mt-1 text-xs font-bold">{item.time}</p>
 <p className="mt-0.5 text-[11px] opacity-90">{item.status}</p>
 </div>
 </Reveal>
 ))}
 </div>
 </div>
 </Reveal>

 <Reveal className="lg:col-span-6" variant="left">
 <div className="skx-card-lift h-full rounded-2xl border border-[#CFE3E4] bg-white p-7">
 <div className="flex items-start gap-4">
 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F7]">
 <IconLock size={24} />
 </span>
 <div>
 <h3 className="font-display text-xl font-bold text-[#06242C]">
 Trust, DLT &amp; TRAI compliance
 </h3>
 <p className="mt-2 text-sm leading-relaxed text-[#47656D]">
 DLT-registered templates, NDNC / DND screening, IST calling-window guards, instant caller opt-out suppression, AES-256 encryption, and India data residency in Mumbai.
 </p>
 </div>
 </div>
 </div>
 </Reveal>

 <Reveal className="lg:col-span-6" variant="right" delay={90}>
 <div className="relative h-full overflow-hidden rounded-2xl border border-[#124A57] bg-[#06242C] p-7 text-white">
 <RisingBubbles dark className="opacity-60" />
 <h3 className="relative flex items-center gap-2 font-display text-xl font-bold text-white">
 <IconSpark size={22} />
 Never drops the ball under load
 </h3>
 <div className="relative mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#C3DDE3] sm:grid-cols-2">
 {[
 "Recovers gracefully mid-call",
 "Never calls the same lead twice",
 "Steady under 100+ parallel lines",
 "Auto-pause on carrier refusals",
 "Hard spend cap on every call",
 "Simulated testing before rollout",
 ].map((point) => (
 <span key={point} className="inline-flex items-center gap-2">
 <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5DF]" />
 {point}
 </span>
 ))}
 </div>
 </div>
 </Reveal>
 </div>
 </div>
 </section>

 {/* ===================== PRICING (PRICE / MIN ONLY) ===================== */}
 <section id="pricing" className="relative overflow-hidden border-b border-[#E5F2F2] bg-white py-20 sm:py-26">
 <LightBeams className="opacity-40" />
 <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="mx-auto max-w-2xl text-center">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
 Transparent Pricing
 </p>
 <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl lg:text-5xl">
 Pay for talk time.{" "}
 <span className="skx-gradient-text">Nothing else.</span>
 </h2>
 <p className="mt-3 text-base text-[#46646C]">
 One simple rate per connected minute. Pick the voice tier that fits your calls and scale anytime.
 </p>
 </div>
 </Reveal>

 <Reveal delay={120} variant="scale">
 <div className="mt-14">
 <PricingCards />
 </div>
 </Reveal>

 <Reveal delay={180}>
 <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#D8EAEA] bg-[#F4FAFA] px-6 py-4 text-xs font-medium text-[#3F5D65] sm:flex-row">
 <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start">
 {["No setup fee", "Unanswered calls are ₹0", "Prices exclude 18% GST"].map((t) => (
 <li key={t} className="inline-flex items-center gap-1.5">
 <CheckCircle2 className="h-3.5 w-3.5 text-[#008B93]" />
 {t}
 </li>
 ))}
 </ul>
 <Link
 href="/pricing"
 className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#00767D] hover:text-[#06242C]"
 >
 Full pricing &amp; cost calculator
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </Reveal>
 </div>
 </section>

 {/* ============== INDUSTRIES + DOCS QUICK STRIP ============== */}
 <section className="border-b border-[#E5F2F2] bg-[#F8FCFC] py-16">
 <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <div className="grid gap-6 md:grid-cols-2">
 <Reveal variant="left">
 <div className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-white p-7">
 <div>
 <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7F7]">
 <IconBuilding size={24} />
 </span>
 <h3 className="mt-4 font-display text-xl font-bold text-[#06242C]">
 Built for 8+ high-velocity industries
 </h3>
 <p className="mt-2 text-sm text-[#4B6870]">
 Ready-to-deploy templates for Real Estate, Healthcare, EdTech, BFSI, E-Commerce COD verification, Automotive, Hospitality, and Logistics.
 </p>
 </div>
 <div className="mt-5">
 <Link
 href="/industries"
 className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A82] hover:text-[#06242C]"
 >
 Explore industry playbooks
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </div>
 </Reveal>

 <Reveal variant="right" delay={90}>
 <div className="skx-card-lift flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-white p-7">
 <div>
 <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F7F7]">
 <IconChart size={24} />
 </span>
 <h3 className="mt-4 font-display text-xl font-bold text-[#06242C]">
 Complete developer documentation
 </h3>
 <p className="mt-2 text-sm text-[#4B6870]">
 22 detailed guides with animated architecture diagrams covering quickstart, prompt engineering, mid-call tools, REST APIs, webhooks, SDKs, and SIP trunking.
 </p>
 </div>
 <div className="mt-5">
 <Link
 href="/docs"
 className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A82] hover:text-[#06242C]"
 >
 Open documentation portal
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </div>
 </Reveal>
 </div>
 </div>
 </section>

 {/* ==================== FINAL CTA ==================== */}
 <section className="relative overflow-hidden bg-[#06242C] py-20 text-white sm:py-24">
 <div className="pointer-events-none absolute inset-0 opacity-35">
 <Image
 src="/images/enterprise-infra.png"
 alt=""
 fill
 className="object-cover object-center"
 />
 </div>
 <GridFloor dark />
 <RisingBubbles dark className="opacity-50" />
 <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06242C] via-[#06242C]/70 to-[#06242C]/85" />

 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal>
 <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
 Your first AI voice agent can be{" "}
 <span className="skx-gradient-text-light">calling leads today.</span>
 </h2>
 <p className="mx-auto mt-4 max-w-xl text-base text-[#B5D2D8]">
 Start free with no card and no setup fee. Scale effortlessly at ₹7/min (Starter), ₹9/min (Growth), or custom Enterprise volume pricing.
 </p>
 </Reveal>

 <Reveal delay={140}>
 <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
 <a
 href={SIGNUP_URL}
 className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-7 py-3.5 text-sm font-bold text-[#06242C] shadow-lg shadow-[#00E5DF]/20 transition-all hover:bg-[#5CF7F0] sm:w-auto"
 >
 Start for free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 <Link
 href="/contact"
 className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#246371] bg-[#0A343F]/80 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-[#00E5DF] hover:bg-[#0D414F] sm:w-auto"
 >
 Talk to sales
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 </div>
 </Reveal>

 <Reveal delay={200}>
 <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-[#8BB3BC]">
 <Headphones className="h-3.5 w-3.5 text-[#5CF7F0]" />
 Prefer email? Reach our team directly at{" "}
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="font-semibold text-[#5CF7F0] underline decoration-[#5CF7F0]/40 underline-offset-4 hover:text-white"
 >
 {CONTACT_EMAIL}
 </a>
 </p>
 <p className="mt-4 inline-flex items-center gap-2 text-[11px] text-[#7FA5AE]">
 <ShieldCheck className="h-3.5 w-3.5 text-[#00E5DF]" />
 <PhoneForwarded className="h-3.5 w-3.5 text-[#00E5DF]" />
 TRAI DLT compliant · Warm human handoff built in
 </p>
 </Reveal>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
