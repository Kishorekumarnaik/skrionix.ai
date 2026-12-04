import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, ExternalLink } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  AuroraBlobs,
  LightBeams,
  ParticleField,
  RisingBubbles,
} from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import {
  IconBolt,
  IconGlobeOrbit,
  IconNeural,
  IconRocket,
  IconServer,
} from "@/components/ui/SkxIcons";
import {
  CONTACT_EMAIL,
  SITE_URL,
  SIGNUP_URL,
  SKRIONIX_SITE_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Supported Startups | The KGV Group Portfolio",
  description:
    "Skrionix AI is an initiative of The KGV Group (Krish Global Ventures). The group also supports Alpha Auron Private Limited (alphaauron.com) and Heroic Kart Private Limited (heroickart.com).",
};

interface Venture {
  name: string;
  legalName: string;
  domain: string;
  href: string;
  tagline: string;
  summary: string;
  icon: typeof IconRocket;
  points: string[];
  external: boolean;
  badge: "Flagship" | "External";
}

const VENTURES: Venture[] = [
  {
    name: "Skrionix AI",
    legalName: "Flagship voice AI platform",
    domain: "skrionix.in",
    href: SKRIONIX_SITE_URL,
    tagline: "AI voice agents for inbound and outbound phone operations.",
    summary:
      "The group's flagship product. Build, test, and deploy human-grade voice AI assistants by prompting, with instant lead calling, bulk campaigns, and 24/7 inbound reception across 14+ languages.",
    icon: IconNeural,
    points: [
      "Prompt-to-agent visual studio",
      "₹7/min standard and ₹9/min HD voice rates",
      "Instant, bulk and inbound calling on one platform",
    ],
    external: true,
    badge: "Flagship",
  },
  {
    name: "Alpha Auron",
    legalName: "Alpha Auron Private Limited",
    domain: "alphaauron.com",
    href: "https://alphaauron.com",
    tagline: "Supported venture of The KGV Group.",
    summary:
      "A venture supported and incubated under The KGV Group (Krish Global Ventures), operating its own brand, products and services at alphaauron.com.",
    icon: IconBolt,
    points: [
      "Supported by The KGV Group",
      "Independent brand and operations",
      "Explore the venture at alphaauron.com",
    ],
    external: true,
    badge: "External",
  },
  {
    name: "Heroic Kart",
    legalName: "Heroic Kart Private Limited",
    domain: "heroickart.com",
    href: "https://heroickart.com",
    tagline: "Supported venture of The KGV Group.",
    summary:
      "A venture supported and incubated under The KGV Group (Krish Global Ventures), operating its own brand, products and services at heroickart.com.",
    icon: IconRocket,
    points: [
      "Supported by The KGV Group",
      "Independent brand and operations",
      "Explore the venture at heroickart.com",
    ],
    external: true,
    badge: "External",
  },
];

export default function StartupsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-14 sm:py-20">
          <AuroraBlobs intensity={0.75} />
          <ParticleField count={26} className="opacity-50" />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal variant="fade">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
                <Building2 className="h-3.5 w-3.5" />
                The KGV Group Portfolio
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-5xl">
                Startups we{" "}
                <span className="skx-gradient-text">build and support.</span>
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#426068] sm:text-lg">
                Skrionix AI is an initiative of{" "}
                <strong className="font-semibold text-[#06242C]">
                  The KGV Group (Krish Global Ventures)
                </strong>
                . Alongside our flagship voice AI platform, the group supports Alpha Auron Private Limited and
                Heroic Kart Private Limited.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Venture cards */}
        <section className="bg-[#F8FCFC] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VENTURES.map((venture, idx) => {
                const Icon = venture.icon;
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#06242C] transition-transform duration-500 group-hover:scale-105">
                        <Icon size={26} />
                      </span>
                      {venture.badge === "Flagship" ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E6F7F7] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#007078]">
                          Flagship
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#CFE3E4] bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#54727A]">
                          <ExternalLink className="h-3 w-3" />
                          External
                        </span>
                      )}
                    </div>

                    <h2 className="mt-5 font-display text-xl font-extrabold text-[#06242C]">
                      {venture.name}
                    </h2>
                    <p className="mt-0.5 text-xs font-semibold text-[#007B82]">{venture.legalName}</p>
                    <p className="mt-1 font-mono text-[11px] text-[#5B7A82]">{venture.domain}</p>

                    <p className="mt-4 text-sm leading-relaxed text-[#46646C]">{venture.summary}</p>

                    <ul className="mt-4 space-y-2 text-[13px] text-[#2F4D55]">
                      {venture.points.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008B93]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                );

                return (
                  <Reveal key={venture.name} delay={idx * 100}>
                    {venture.external ? (
                      <a
                        href={venture.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="skx-card-lift group flex h-full flex-col justify-between rounded-2xl border border-[#D4E7E8] bg-white p-6 hover:border-[#008B93]"
                      >
                        {inner}
                        <span className="mt-6 inline-flex items-center gap-1.5 border-t border-[#E8F3F3] pt-4 text-sm font-bold text-[#00757C] transition-colors group-hover:text-[#06242C]">
                          Visit {venture.domain}
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    ) : (
                      <div className="skx-card-lift group flex h-full flex-col justify-between rounded-2xl border-2 border-[#008B93] bg-white p-6 shadow-lg shadow-[#008B93]/10">
                        {inner}
                        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E8F3F3] pt-4">
                          <Link
                            href={venture.href}
                            className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#00757C] hover:text-[#06242C]"
                          >
                            Explore the platform
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                          </Link>
                          <a
                            href={SIGNUP_URL}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#56747C] hover:text-[#00757C]"
                          >
                            Start free
                          </a>
                        </div>
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Group band */}
        <section className="relative overflow-hidden bg-[#06242C] py-16 text-white">
          <LightBeams className="opacity-40" />
          <RisingBubbles dark className="opacity-40" />
          <div className="relative mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
            <Reveal variant="left" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5DF]/30 bg-[#00E5DF]/10 px-3 py-1 text-xs font-semibold text-[#5CF7F0]">
                <IconGlobeOrbit size={15} />
                One group, many ventures
              </span>
              <h2 className="mt-4 font-display text-2xl font-extrabold sm:text-3xl">
                Built by The KGV Group (Krish Global Ventures)
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A9C9D0]">
                Every venture in the group shares the same engineering standards, the same compliance discipline,
                and the same support team. Skrionix AI runs on group infrastructure in Mumbai with 99.95%
                uptime.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 text-xs text-[#C7E4E8]">
                {[
                  { icon: IconServer, label: "Shared edge infrastructure" },
                  { icon: IconBolt, label: "Common engineering standards" },
                  { icon: IconRocket, label: "Incubation and go-to-market support" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#185664] bg-[#0A323C] px-3 py-2"
                    >
                      <Icon size={17} />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </Reveal>

            <Reveal variant="right" delay={100} className="lg:col-span-5">
              <div className="rounded-2xl border border-[#185664] bg-[#0A323C] p-6">
                <h3 className="font-display text-lg font-bold text-white">Building with us?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7C8CF]">
                  For partnerships, integrations or venture collaboration across the group, mail{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-[#5CF7F0] underline decoration-[#5CF7F0]/40 underline-offset-4 hover:text-white"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={SIGNUP_URL}
                    className="skx-gradient-bg group inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
                  >
                    Start Skrionix free
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <Link
                    href="/about"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#225E6C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#00E5DF]"
                  >
                    About the group
                  </Link>
                </div>
                <p className="mt-4 font-mono text-[11px] text-[#7FA5AE]">{SITE_URL}</p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
