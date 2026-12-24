import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconShieldPulse } from "@/components/ui/SkxIcons";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of the Skrionix AI voice agent platform and APIs.",
};

const SECTIONS = [
  {
    title: "1. Acceptable Telecom Use",
    body: "Customers using Skrionix AI for outbound or inbound telephony agree to comply with applicable telecom regulations, including TRAI DLT guidelines, NDNC / DND registry checks, approved calling windows, and explicit caller consent requirements.",
  },
  {
    title: "2. Billing & Connected Minutes",
    body: "Usage is billed strictly on connected talk time at the published per-minute rate for the voice tier you run (₹7/min standard voices, ₹9/min ultra-lifelike HD voices), excluding applicable taxes (18% GST). Dedicated numbers and extra concurrent channels are billed monthly. Unanswered or busy dials incur no talk-time charge.",
  },
  {
    title: "3. API Availability & Enterprise SLAs",
    body: "We target 99.9%+ platform availability across all self-serve plans. Contractual 99.99% uptime SLAs and dedicated support commitments are available under signed Enterprise agreements.",
  },
  {
    title: "4. Contact",
    body: "Questions regarding these terms may be sent to " + CONTACT_EMAIL + ".",
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="relative flex-1 overflow-hidden">
        <AuroraBlobs intensity={0.4} />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
              <IconShieldPulse size={15} />
              Legal
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#06242C]">Terms of Service</h1>
            <p className="mt-2 text-sm text-[#5B7A82]">Last updated: April 2026</p>
          </Reveal>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#35535B]">
            {SECTIONS.map((section, idx) => (
              <Reveal key={section.title} delay={idx * 70}>
                <section className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-[#06242C]">{section.title}</h2>
                  <p>{section.body}</p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
