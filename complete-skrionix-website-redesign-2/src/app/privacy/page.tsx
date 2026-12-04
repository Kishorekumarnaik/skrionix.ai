import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconLock } from "@/components/ui/SkxIcons";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Skrionix AI collects, secures, and processes voice and enquiry data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="relative flex-1 overflow-hidden">
        <AuroraBlobs intensity={0.4} />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
              <IconLock size={15} />
              Legal
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold text-[#06242C]">Privacy Policy</h1>
            <p className="mt-2 text-sm text-[#5B7A82]">Last updated: April 2026</p>
          </Reveal>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#35535B]">
            {[
              {
                title: "1. Information We Collect",
                body: "When you email us, create an account on app.skrionix.in, or run AI voice workflows, we collect the contact information you provide (name, work email, phone number, company details) and call telemetry strictly necessary to deliver your configured voice agents.",
              },
              {
                title: "2. Security & Encryption",
                body: "All audio streams, recordings, transcripts, and API requests are encrypted in transit (TLS 1.3 / SRTP) and at rest (AES-256). By default, Indian customer call data is stored in our Mumbai (ap-south-1) infrastructure region.",
              },
              {
                title: "3. Zero Sale of Customer Data",
                body: "Skrionix AI never sells personal information, caller phone numbers, or voice recordings to third parties. Enterprise workspaces can opt into custom retention windows, automated PII redaction, or direct storage export.",
              },
              {
                title: "4. Deletion & Data Requests",
                body: "To request access, export, or deletion of your account data, email our privacy officer at " + CONTACT_EMAIL + ".",
              },
            ].map((section, idx) => (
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
