"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Lightbulb,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import type { DocCodeTab, DocPage } from "@/data/docs";
import { getArchitecture } from "@/data/architectures";
import { ArchDiagram } from "./docs/ArchDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { CONTACT_EMAIL } from "@/lib/constants";

function CodeTabsBlock({ tabs }: { tabs: DocCodeTab[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeIdx] ?? tabs[0];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] text-white shadow-[0_24px_60px_-40px_rgba(6,36,44,0.9)]">
      <div className="flex items-center justify-between gap-2 border-b border-[#12424E] bg-[#041C23] px-3.5 py-2">
        <div className="flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                idx === activeIdx
                  ? "bg-[#00E5DF]/18 text-[#5CF7F0]"
                  : "text-[#84AAB3] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#1A5664] bg-[#092E38] px-2.5 py-1 text-[11px] font-medium text-[#AEEAE8] transition-colors hover:border-[#00E5DF] hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#00E5DF]" /> Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="skx-scroll overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed text-[#D8EEF0]">
        <code>{current.code}</code>
      </pre>
    </div>
  );
}

function DocFeedbackWidget({ slug }: { slug: string }) {
  const [choice, setChoice] = useState<boolean | null>(null);
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function submitFeedback(helpful: boolean, note?: string) {
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/docs/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, helpful, comment: note }),
      });
      if (res.ok) setSaved(true);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (saved) {
    return (
      <div className="flex items-center gap-2.5 rounded-2xl border border-[#BFE6E6] bg-[#F0FAFA] p-4 text-sm font-medium text-[#006E75]">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Thank you! Your feedback has been recorded for our documentation team.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#DCEBEB] bg-[#F8FCFC] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[#06242C]">Was this page helpful?</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={submitting}
            onClick={() => {
              setChoice(true);
              submitFeedback(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBE2E3] bg-white px-3 py-1.5 text-xs font-semibold text-[#06242C] transition-colors hover:border-[#008B93] hover:text-[#00737A]"
          >
            <ThumbsUp className="h-3.5 w-3.5" /> Yes
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => setChoice(false)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              choice === false
                ? "border-[#008B93] bg-[#E8F7F7] text-[#00737A]"
                : "border-[#CBE2E3] bg-white text-[#06242C] hover:border-[#008B93]"
            }`}
          >
            <ThumbsDown className="h-3.5 w-3.5" /> Needs work
          </button>
        </div>
      </div>

      {choice === false && (
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What was missing or unclear? (optional)"
            className="flex-1 rounded-lg border border-[#CFE3E4] bg-white px-3 py-2 text-xs text-[#06242C] focus:border-[#008B93] focus:outline-none"
          />
          <button
            type="button"
            disabled={submitting}
            onClick={() => submitFeedback(false, comment)}
            className="rounded-lg bg-[#06242C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B3945]"
          >
            {submitting ? "Sending..." : "Send note"}
          </button>
        </div>
      )}
      {error && (
        <p className="mt-2 text-xs text-rose-700" role="alert">
          Could not send feedback. Please try again.
        </p>
      )}
    </div>
  );
}

interface DocArticleProps {
  doc: DocPage;
  prev: DocPage | null;
  next: DocPage | null;
  showDirectoryCards?: boolean;
}

export function DocArticle({
  doc,
  prev,
  next,
  showDirectoryCards = false,
}: DocArticleProps) {
  const architecture = getArchitecture(doc.slug);

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_220px] xl:gap-10">
      <article className="min-w-0 max-w-3xl">
        {/* Breadcrumb */}
        <Reveal variant="fade">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#54727A]">
            <Link href="/docs" className="hover:text-[#00757C]">
              Docs
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#00757C]">{doc.category}</span>
            {doc.badge && (
              <span className="ml-1 rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#007078]">
                {doc.badge}
              </span>
            )}
          </div>
        </Reveal>

        <Reveal>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#06242C] sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#426068]">{doc.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#5E7C84]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#008B93]" />
              {doc.readTime}
            </span>
            {doc.method && doc.endpoint && (
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#144B58] bg-[#06242C] px-2.5 py-1 font-mono text-[11px] text-[#D8EEF0]">
                <span className="font-bold text-[#00E5DF]">{doc.method}</span>
                <span>https://api.skrionix.in{doc.endpoint}</span>
              </span>
            )}
          </div>
        </Reveal>

        <div className="my-7 h-px bg-gradient-to-r from-transparent via-[#CBE2E3] to-transparent" />

        {/* Quick directory cards on the docs index */}
        {showDirectoryCards && (
          <div className="mb-10 grid gap-3 sm:grid-cols-2">
            {[
              { title: "5-Minute Quickstart", desc: "Create an agent and place your first live test call.", href: "/docs/quickstart" },
              { title: "Plans & Billing (₹7 / ₹9 min)", desc: "Per-minute rates, channels and GST invoicing.", href: "/docs/plans-billing" },
              { title: "Calls REST API Reference", desc: "Trigger outbound calls & fetch transcripts.", href: "/docs/api-calls" },
              { title: "Webhooks & Signatures", desc: "Verify HMAC-SHA256 call.completed payloads.", href: "/docs/webhooks" },
              { title: "Mid-Call Function Calling", desc: "Book calendars, trigger WhatsApp & lookup CRM.", href: "/docs/mid-call-tools" },
              { title: "SIP Trunking & BYOC", desc: "Connect Exotel, Twilio, Plivo or Tata Tele.", href: "/docs/sip-trunking" },
            ].map((card, idx) => (
              <Reveal key={card.href} delay={idx * 60}>
                <Link
                  href={card.href}
                  className="skx-card-lift group block h-full rounded-xl border border-[#D4E7E8] bg-[#F8FCFC] p-4 hover:border-[#008B93] hover:bg-white"
                >
                  <p className="flex items-center justify-between font-display text-sm font-bold text-[#06242C] group-hover:text-[#00737A]">
                    {card.title}
                    <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </p>
                  <p className="mt-1 text-xs text-[#4F6D75]">{card.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        )}

        {/* Animated architecture diagram */}
        <Reveal variant="scale">
          <ArchDiagram spec={architecture} />
        </Reveal>

        {/* Sections */}
        <div className="space-y-11">
          {doc.sections.map((section) => (
            <Reveal key={section.id} id={section.id}>
              <section id={section.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#06242C]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15px] leading-relaxed text-[#35535B]">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pl-1 text-[14.5px] text-[#2F4D55]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008B93]" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.steps && (
                  <div className="space-y-3 pt-1">
                    {section.steps.map((st, idx) => (
                      <div
                        key={st.title}
                        className="flex items-start gap-3.5 rounded-xl border border-[#DCEBEB] bg-[#F8FCFC] p-4 transition-colors hover:border-[#9AD4D6]"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#008B93] font-mono text-xs font-bold text-white">
                          {idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-bold text-[#06242C]">{st.title}</h3>
                          <p className="mt-0.5 text-sm leading-relaxed text-[#46646C]">{st.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.table && (
                  <div className="overflow-x-auto rounded-xl border border-[#D4E7E8] skx-scroll">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-[#DCEBEB] bg-[#F2FAFA] text-[11px] font-bold uppercase tracking-wider text-[#38565E]">
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h} className="whitespace-nowrap px-4 py-3">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E9F3F3] bg-white">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="transition-colors hover:bg-[#FAFDFD]">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cIdx === 0
                                    ? "whitespace-nowrap font-mono text-xs font-semibold text-[#06242C]"
                                    : "text-[#3B5961]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.codeTabs && <CodeTabsBlock tabs={section.codeTabs} />}

                {section.callout && (
                  <div
                    className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      section.callout.type === "warning"
                        ? "border-amber-200 bg-amber-50 text-amber-900"
                        : section.callout.type === "tip"
                          ? "border-[#9AD8DA] bg-[#ECF9F9] text-[#063A42]"
                          : "border-[#CFE3E4] bg-[#F4FAFA] text-[#0A3A44]"
                    }`}
                  >
                    {section.callout.type === "warning" ? (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    ) : section.callout.type === "tip" ? (
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#007B82]" />
                    )}
                    <div>
                      <p className="font-display text-sm font-bold">{section.callout.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed opacity-90">{section.callout.body}</p>
                    </div>
                  </div>
                )}
              </section>
            </Reveal>
          ))}
        </div>

        {/* Feedback */}
        <Reveal>
          <div className="mt-12">
            <DocFeedbackWidget slug={doc.slug} />
          </div>
        </Reveal>

        {/* Prev / next */}
        <Reveal>
          <div className="mt-8 grid gap-4 border-t border-[#E3F0F0] pt-8 sm:grid-cols-2">
            {prev ? (
              <Link
                href={prev.slug === "introduction" ? "/docs" : `/docs/${prev.slug}`}
                className="skx-card-lift group rounded-2xl border border-[#DCEBEB] bg-white p-4 hover:border-[#008B93]"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#5B7A82]">
                  <ArrowLeft className="h-3 w-3" /> Previous
                </span>
                <p className="mt-1 font-display text-sm font-bold text-[#06242C] group-hover:text-[#00737A]">
                  {prev.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/docs/${next.slug}`}
                className="skx-card-lift group rounded-2xl border border-[#DCEBEB] bg-white p-4 text-right hover:border-[#008B93]"
              >
                <span className="inline-flex items-center justify-end gap-1 text-[11px] font-bold uppercase tracking-wider text-[#5B7A82]">
                  Next <ArrowRight className="h-3 w-3" />
                </span>
                <p className="mt-1 font-display text-sm font-bold text-[#06242C] group-hover:text-[#00737A]">
                  {next.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </Reveal>
      </article>

      {/* Right sticky TOC */}
      <aside className="hidden xl:block">
        <div className="sticky top-24 space-y-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#54727A]">
            On this page
          </p>
          <ul className="space-y-2 border-l border-[#E2EFEF] pl-3.5 text-xs">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block text-[#48666E] transition-colors hover:text-[#007B82]"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-[#E2EFEF] bg-[#F8FCFC] p-3.5 text-[11px] text-[#4C6A72]">
            <p className="font-bold text-[#06242C]">Need engineering help?</p>
            <p className="mt-1">
              Email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#00757C] hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or{" "}
              <Link href="/contact" className="font-semibold text-[#00757C] hover:underline">
                visit our Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
