import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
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
 IconChart,
 IconGlobeOrbit,
 IconLock,
 IconMailSignal,
  IconNeural,
  IconRocket,
  IconServer,
  IconShieldPulse,
 IconSpark,
 IconUsers,
 IconWaveform,
} from "@/components/ui/SkxIcons";
import { CONTACT_EMAIL, SIGNUP_URL } from "@/lib/constants";

export const metadata: Metadata = {
 title: "About Us, The Team Behind Skrionix AI",
 description:
 "Skrionix AI engineers ultra-low-latency, multilingual voice AI infrastructure built for real-world phone calls across India and global markets.",
};

const PRINCIPLES = [
 {
 icon: IconNeural,
 title: "Latency is empathy",
 desc: "On a phone call, a 2-second pause feels broken. We engineer every edge POP, VAD frame, and token stream to stay under 400ms.",
 },
 {
 icon: IconGlobeOrbit,
 title: "Real accents first",
 desc: "Callers rarely speak textbook monolingual scripts. Our models embrace Hinglish, Tanglish, Marathi, Telugu, and global English natively.",
 },
 {
 icon: IconSpark,
 title: "Promptable & transparent",
 desc: "Every call exposes full stereo audio, word-level transcripts, tool payloads, and turn latency, zero black-box magic.",
 },
 {
 icon: IconLock,
 title: "Compliance by default",
 desc: "TRAI DLT templates, DND registry checks, calling-window guards, PII redaction, and AES-256 encryption come built in.",
 },
];

const STATS = [
 { icon: IconWaveform, val: "< 380ms", label: "Median voice turnaround" },
 { icon: IconGlobeOrbit, val: "14+", label: "Languages with code-switch" },
 { icon: IconServer, val: "120+", label: "Expressive & HD neural voices" },
 { icon: IconChart, val: "99.95%", label: "Multi-region media uptime" },
];

const SECURITY_POINTS = [
 "TLS 1.3 & SRTP encrypted media streams",
 "AES-256 encrypted recording storage",
 "India data residency (Mumbai ap-south-1)",
 "TRAI DLT, NDNC & opt-out suppression",
 "Optional PII redaction & zero-retention mode",
];

export default function AboutPage() {
 return (
 <div className="min-h-screen flex flex-col bg-white">
 <Navbar />

 <main className="flex-1">
 {/* Hero */}
 <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-16 sm:py-22">
 <AuroraBlobs intensity={0.75} />
 <ParticleField count={28} className="opacity-55" />
 <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal variant="fade">
 <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
 <IconUsers size={15} />
 About Skrionix AI
 </span>
 </Reveal>
 <Reveal delay={80}>
 <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#06242C] sm:text-5xl">
 Making every business phone call{" "}
 <span className="skx-gradient-text">instant, natural, and effortless.</span>
 </h1>
 </Reveal>
 <Reveal delay={150}>
 <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#426068] sm:text-lg">
 Most businesses lose high-intent customers to missed rings, rigid IVR trees, and slow follow-ups. We built Skrionix AI so any team can deploy a warm, reliable, multilingual voice assistant just by describing what it should do.
 </p>
 </Reveal>

 <Reveal delay={210}>
 <p className="mx-auto mt-6 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#BFE6E6] bg-white/85 px-4 py-2 text-xs font-medium text-[#35535B] backdrop-blur">
 SKRIONIX AI is an initiative of
 <span className="font-display font-extrabold uppercase tracking-wide text-[#06242C]">
 The KGV Group
 </span>
 <span className="text-[#5B7A82]">(Krish Global Ventures)</span>
 </p>
 </Reveal>
 </div>

 <div className="relative mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
 <Reveal variant="zoom" delay={120}>
 <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-[#CBE2E3] shadow-[0_40px_90px_-45px_rgba(6,36,44,0.6)]">
 <Image
 src="/images/about-studio.png"
 alt="Skrionix AI engineering and product team collaborating in Bengaluru"
 fill
 priority
 className="object-cover"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-[#06242C]/70 via-transparent to-transparent" />
 <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4 text-white">
 <div>
 <p className="text-xs font-bold uppercase tracking-widest text-[#5CF7F0]">
 Engineered in India · Serving Global Teams
 </p>
 <p className="font-display text-lg font-bold sm:text-xl">
 Purpose-built for real telecom lines, noisy roads, and bilingual speakers.
 </p>
 </div>
 </div>
 <span
 aria-hidden
 className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/25 to-transparent skx-scanline"
 />
 </div>
 </Reveal>
 </div>
 </section>

 {/* Numbers */}
 <section className="border-b border-[#E5F2F2] bg-white py-14">
 <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
 <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
 {STATS.map((stat, idx) => {
 const Icon = stat.icon;
 return (
 <Reveal key={stat.label} delay={idx * 90} variant="scale">
 <div className="skx-card-lift rounded-2xl border border-[#DCEBEB] bg-[#F8FCFC] p-5 text-center">
 <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F7F7]">
 <Icon size={22} />
 </span>
 <p className="mt-3 font-display text-3xl font-extrabold tabular-nums text-[#06242C]">
 {stat.val}
 </p>
 <p className="mt-1 text-xs font-medium text-[#54727A]">{stat.label}</p>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* Principles */}
 <section className="border-b border-[#DCEBEB] bg-[#F4FAFA] py-18 sm:py-24">
 <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
 <Reveal>
 <div className="max-w-2xl">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">Our Principles</p>
 <h2 className="mt-1.5 font-display text-3xl font-extrabold text-[#06242C] sm:text-4xl">
 Built with telecom rigor, designed for speed.
 </h2>
 </div>
 </Reveal>

 <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
 {PRINCIPLES.map((p, idx) => {
 const Icon = p.icon;
 return (
 <Reveal key={p.title} delay={idx * 90}>
 <div className="skx-card-lift h-full rounded-2xl border border-[#D4E7E8] bg-white p-6">
 <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#06242C]">
 <Icon size={24} />
 </span>
 <h3 className="mt-4 font-display text-lg font-bold text-[#06242C]">{p.title}</h3>
 <p className="mt-2 text-sm leading-relaxed text-[#4B6870]">{p.desc}</p>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>
 </section>

 {/* Story + security */}
 <section className="relative overflow-hidden bg-white py-18 sm:py-24">
 <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
 <Reveal variant="left" className="space-y-4 lg:col-span-7">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">Why We Built Skrionix</p>
 <h2 className="font-display text-3xl font-extrabold text-[#06242C]">
 AI should augment human teams, not replace human judgment.
 </h2>
 <p className="text-[15px] leading-relaxed text-[#426068]">
 High-growth businesses receive thousands of enquiries, booking confirmations, COD verifications, and renewal reminders every week. Asking skilled sales reps or clinic staff to spend 80% of their day dialing busy lines burns out teams and frustrates customers.
 </p>
 <p className="text-[15px] leading-relaxed text-[#426068]">
 Skrionix handles the repetitive, time-sensitive first mile with warmth and precision, and hands off complex negotiations, high-intent buyers, and sensitive escalations straight to your people with a crisp summary attached.
 </p>
 <p className="text-[15px] leading-relaxed text-[#426068]">
 Our pricing stays radically simple: <strong>₹7/min</strong> for standard voices, <strong>₹9/min</strong> for ultra-lifelike HD voices, and a custom rate for Enterprise volume. No setup fees, no billing for unanswered calls.
 </p>
 </Reveal>

 <Reveal variant="right" delay={100} className="lg:col-span-5">
 <div className="relative overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] p-7 text-white">
 <RisingBubbles dark className="opacity-40" />
 <div className="relative space-y-5">
 <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5CF7F0]">
 <IconShieldPulse size={18} />
 Security &amp; Direct Contact
 </div>
 <h3 className="font-display text-xl font-bold">Enterprise-ready trust controls</h3>
 <ul className="space-y-2.5 text-sm text-[#C1DCE2]">
 {SECURITY_POINTS.map((p) => (
 <li key={p} className="flex items-start gap-2">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5DF]" />
 {p}
 </li>
 ))}
 </ul>
 <div className="space-y-3 border-t border-[#154A57] pt-5">
 <p className="text-xs text-[#9CC2CB]">Press, partnerships, security pack, or careers:</p>
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="inline-flex items-center gap-2 text-sm font-bold text-[#5CF7F0] transition-colors hover:text-white"
 >
 <IconMailSignal size={18} />
 {CONTACT_EMAIL}
 </a>
 <div className="flex flex-wrap gap-2.5 pt-2">
 <Link
 href="/contact"
 className="group inline-flex items-center gap-1.5 rounded-xl bg-[#00E5DF] px-4 py-2 text-xs font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
 >
 Contact us
 <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <a
 href={SIGNUP_URL}
 className="inline-flex items-center gap-1.5 rounded-xl border border-[#225E6C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#00E5DF]"
 >
 Start free
 <ArrowUpRight className="h-3.5 w-3.5" />
 </a>
 </div>
 </div>
 </div>
 </div>
 </Reveal>
 </div>
 </section>

        {/* Supported startups */}
        <section className="border-b border-[#E5F2F2] bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">
                  The KGV Group Portfolio
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
                  Startups we build and support
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#46646C] sm:text-base">
                  Skrionix AI is an initiative of The KGV Group (Krish Global Ventures). The group also supports
                  two independent ventures.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  name: "Skrionix AI",
                  legal: "Flagship platform",
                  domain: "skrionix.in",
                  href: "https://skrionix.in",
                  external: true,
                  icon: IconNeural,
                },
                {
                  name: "Alpha Auron",
                  legal: "Alpha Auron Private Limited",
                  domain: "alphaauron.com",
                  href: "https://alphaauron.com",
                  external: true,
                  icon: IconRocket,
                },
                {
                  name: "Heroic Kart",
                  legal: "Heroic Kart Private Limited",
                  domain: "heroickart.com",
                  href: "https://heroickart.com",
                  external: true,
                  icon: IconServer,
                },
              ].map((venture, idx) => {
                const Icon = venture.icon;
                return (
                  <Reveal key={venture.name} delay={idx * 90}>
                    {venture.external ? (
                      <a
                        href={venture.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="skx-card-lift group flex h-full flex-col rounded-2xl border border-[#D4E7E8] bg-[#FAFDFD] p-6 hover:border-[#008B93] hover:bg-white"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#06242C]">
                          <Icon size={24} />
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#06242C]">{venture.name}</h3>
                        <p className="mt-0.5 text-xs font-medium text-[#007B82]">{venture.legal}</p>
                        <p className="mt-1 font-mono text-[11px] text-[#5B7A82]">{venture.domain}</p>
                        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E8F3F3] pt-4 text-sm font-bold text-[#00757C] group-hover:text-[#06242C]">
                          Visit site
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={venture.href}
                        className="skx-card-lift group flex h-full flex-col rounded-2xl border-2 border-[#008B93] bg-white p-6 shadow-md shadow-[#008B93]/10"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#06242C]">
                          <Icon size={24} />
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#06242C]">{venture.name}</h3>
                        <p className="mt-0.5 text-xs font-medium text-[#007B82]">{venture.legal}</p>
                        <p className="mt-1 font-mono text-[11px] text-[#5B7A82]">{venture.domain}</p>
                        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E8F3F3] pt-4 text-sm font-bold text-[#00757C]">
                          Explore platform
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={120}>
              <div className="mt-6 text-center">
                <Link
                  href="/startups"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A82] hover:text-[#06242C]"
                >
                  See the full portfolio
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Dark infra band */}
        <section className="relative overflow-hidden bg-[#06242C] py-16 text-white">
 <GridFloor dark />
 <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
 <Reveal>
 <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5DF]/30 bg-[#00E5DF]/10 px-3 py-1 text-xs font-semibold text-[#5CF7F0]">
 <IconServer size={15} />
 Infrastructure
 </span>
 <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
 Edge media POPs in Mumbai, Singapore &amp; Frankfurt.
 </h2>
 <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A9C9D0]">
 Every call is routed to the nearest POP so the first spoken syllable lands in under 400ms, whether your caller is in Pune, Dubai, or London.
 </p>
 </Reveal>
 </div>
 </section>
 </main>

 <Footer />
 </div>
 );
}
