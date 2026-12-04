import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { EmailCard } from "@/components/ContactDetails";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import {
 IconBolt,
 IconChart,
 IconMailSignal,
 IconServer,
 IconShieldPulse,
} from "@/components/ui/SkxIcons";
import { CONTACT_EMAIL, SIGNUP_URL } from "@/lib/constants";

export const metadata: Metadata = {
 title: "Contact Us, Mail Us at contact@skrionix.in",
 description:
 "Contact Skrionix AI by email at contact@skrionix.in for ₹7/min, ₹9/min, or custom Enterprise volume pricing, SIP trunking and technical support.",
};

const DETAILS = [
 {
 icon: IconBolt,
 title: "Response time",
 body: "Under 2 hours during IST business hours (Mon to Sat, 9 AM to 8 PM IST). Priority Enterprise requests are triaged 24/7.",
 },
 {
 icon: IconServer,
 title: "Enterprise & SIP scoping",
 body: "Exotel, Tata Tele, Twilio or Plivo trunking, custom per-minute volume rates for 50k+ min/mo, and dedicated channel pools.",
 },
 {
 icon: IconShieldPulse,
 title: "Security & compliance pack",
 body: "Ask us for the TRAI DLT documentation, encryption overview, data-residency details and enterprise questionnaire answers.",
 },
 {
 icon: IconChart,
 title: "Plans & pricing",
 body: "₹7/min for standard voices, ₹9/min for ultra-lifelike HD voices, ₹700/month business number and ₹700/month per extra channel.",
 },
];

const INCLUDE_CHECKLIST = [
 "Your use case, inbound, outbound, or bulk campaigns",
 "Expected monthly connected minutes",
 "Languages and code-switching you need",
 "CRM, calendar, WhatsApp or SIP systems to integrate",
 "Target go-live timeline",
];

export default function ContactPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 {/* Hero */}
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-14 sm:py-20">
 <AuroraBlobs intensity={0.75} />
 <ParticleField count={24} className="opacity-50" />
 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconMailSignal size={15} />
 Talk to Skrionix AI
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-5xl">
 Let&apos;s build your{" "}
 <span className="skx-gradient-text">AI voice operation.</span>
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#426068] sm:text-lg">
 Questions about ₹7/min, ₹9/min, ₹700/month numbers, or custom Enterprise SIP pricing? Mail us
 directly at{" "}
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="font-semibold text-[#00757C] underline decoration-[#008B93]/40 underline-offset-4 hover:text-[#06242C]"
 >
 {CONTACT_EMAIL}
                </a>{" "}
                . Our engineers reply personally.
              </p>
 </Reveal>
 </div>
 </section>

 {/* Mail us + details */}
 <section className="bg-[#F4FAFA] py-14 sm:py-20">
 <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <div className="grid items-start gap-6 lg:grid-cols-12">
 <Reveal variant="left" className="lg:col-span-7">
 <EmailCard />
 </Reveal>

 <Reveal variant="right" delay={90} className="lg:col-span-5">
 <div className="rounded-3xl border border-[#D4E7E8] bg-white p-6 sm:p-7">
 <h2 className="font-display text-xl font-extrabold text-[#06242C]">
 What to include in your email
 </h2>
 <p className="mt-1 text-sm text-[#4F6D75]">
 The more detail you share, the faster we can quote or scope.
 </p>
 <ul className="mt-4 space-y-2.5 text-sm text-[#2F4D55]">
 {INCLUDE_CHECKLIST.map((item) => (
 <li key={item} className="flex items-start gap-2.5">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
 <span>{item}</span>
 </li>
 ))}
 </ul>

 <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E8F3F3] pt-5 sm:flex-row">
 <Link
 href="/docs"
 className="group inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#CBE2E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#06242C] transition-colors hover:border-[#008B93] hover:text-[#00737A]"
 >
 Read the docs
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg group inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
 >
 Start for free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 </div>
 </div>
 </Reveal>
 </div>

 {/* Detail cards */}
 <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
 {DETAILS.map((detail, idx) => {
 const Icon = detail.icon;
 return (
 <Reveal key={detail.title} delay={idx * 80}>
 <div className="skx-card-lift h-full rounded-2xl border border-[#D4E7E8] bg-white p-5">
 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7F7]">
 <Icon size={20} />
 </span>
 <h3 className="mt-3.5 font-display text-[15px] font-bold text-[#06242C]">
 {detail.title}
 </h3>
 <p className="mt-1.5 text-[13px] leading-relaxed text-[#4F6D75]">{detail.body}</p>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* Initiative band */}
 <section className="relative overflow-hidden bg-[#06242C] py-14 text-white">
 <div
 aria-hidden
 className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,229,223,0.18),transparent_70%)] blur-2xl"
 />
 <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal>
 <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5CF7F0]">
 An initiative of
 </p>
 <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
 The KGV Group
 </h2>
 <p className="mt-1 text-sm text-[#A9C9D0]">Krish Global Ventures</p>
 <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#9CC2CB]">
 Skrionix AI is built and operated by The KGV Group (Krish Global Ventures), the same team you
 reach at{" "}
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="font-semibold text-[#5CF7F0] underline decoration-[#5CF7F0]/40 underline-offset-4 hover:text-white"
 >
 {CONTACT_EMAIL}
 </a>
 .
 </p>
 </Reveal>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
