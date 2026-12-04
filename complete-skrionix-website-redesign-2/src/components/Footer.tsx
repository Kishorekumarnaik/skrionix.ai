"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CONTACT_EMAIL, LOGIN_URL, SIGNUP_URL } from "@/lib/constants";
import { SkrionixLogo } from "./SkrionixLogo";
import { IconMailSignal } from "./ui/SkxIcons";

export function Footer() {
 const [email, setEmail] = useState("");
 const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
 const [feedback, setFeedback] = useState("");

 async function handleSubscribe(e: FormEvent) {
 e.preventDefault();
 if (!email.trim()) return;
 setStatus("loading");
 setFeedback("");
 try {
 const res = await fetch("/api/newsletter", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ email, source: "footer" }),
 });
 const data = await res.json();
 if (!res.ok) {
 setStatus("error");
 setFeedback(data.error || "Could not subscribe.");
 return;
 }
 setStatus("success");
 setFeedback("You're subscribed to Skrionix releases.");
 setEmail("");
 } catch {
 setStatus("error");
 setFeedback("Network error. Please try again.");
 }
 }

 return (
 <footer className="relative overflow-hidden border-t border-[#0F3F4A] bg-[#06242C] text-white">
 <div
 aria-hidden
 className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,229,223,0.16),transparent_70%)] blur-2xl"
 />

 <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
 <div className="grid gap-10 lg:grid-cols-12">
 {/* Brand column */}
 <div className="space-y-5 lg:col-span-4">
 <SkrionixLogo variant="dark" href="/" className="h-[20px] w-auto sm:h-[24px]" />

 <p className="max-w-sm text-sm leading-relaxed text-[#A3C2C9]">
 Build, test, and deploy human-grade AI voice agents just by prompting. Instant lead calling, bulk
 campaigns, and 24/7 inbound reception across 14+ languages.
 </p>

 {/* KGV Group attribution */}
 <div className="rounded-xl border border-[#144B58] bg-[#0A313B] px-4 py-3">
 <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7FA5AE]">
 SKRIONIX AI is an initiative of
 </p>
 <p className="mt-1 font-display text-sm font-extrabold uppercase tracking-wide text-white">
 The KGV Group
 </p>
 <p className="text-xs text-[#9CC2CB]">Krish Global Ventures</p>
 </div>

 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="group inline-flex items-center gap-2 rounded-xl border border-[#144B58] bg-[#0A313B] px-3.5 py-2 text-[#5CF7F0] transition-all hover:border-[#00E5DF]/60 hover:bg-[#0D3C48] hover:shadow-[0_0_28px_-8px_rgba(0,229,223,0.6)]"
 >
 <IconMailSignal size={18} className="transition-transform duration-500 group-hover:scale-110" />
 {CONTACT_EMAIL}
 </a>

 {/* Newsletter */}
 <form onSubmit={handleSubscribe} className="max-w-sm pt-2">
 <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#7FA5AE]">
 Product &amp; voice model updates
 </p>
 <div className="flex gap-2">
 <input
 type="email"
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 placeholder="you@company.com"
 aria-label="Work email for product updates"
 className="w-full min-w-0 rounded-lg border border-[#184F5C] bg-[#092C35] px-3 py-2 text-sm text-white placeholder-[#6A8E97] transition-colors focus:border-[#00E5DF] focus:outline-none"
 />
 <button
 type="submit"
 disabled={status === "loading"}
 className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#00C8C2] px-3.5 py-2 text-sm font-semibold text-[#06242C] transition-colors hover:bg-[#00E5DF] disabled:opacity-60"
 >
 {status === "loading" ? "..." : <ArrowRight className="h-4 w-4" />}
 </button>
 </div>
 {status === "success" && (
 <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#5CF7F0]">
 <CheckCircle2 className="h-3.5 w-3.5" />
 {feedback}
 </p>
 )}
 {status === "error" && <p className="mt-2 text-xs text-rose-300">{feedback}</p>}
 </form>
 </div>

 {/* Link columns */}
 <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
 <div>
 <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5CF7F0]">Platform</h3>
 <ul className="mt-4 space-y-2.5 text-sm text-[#B3CDD3]">
 <li><Link href="/products" className="transition-colors hover:text-white">Products Overview</Link></li>
 <li><Link href="/industries" className="transition-colors hover:text-white">Industries</Link></li>
 <li><Link href="/languages" className="transition-colors hover:text-white">Languages &amp; Voices</Link></li>
 <li><Link href="/pricing" className="transition-colors hover:text-white">Pricing (₹7 / ₹9 min)</Link></li>
 <li><a href={SIGNUP_URL} className="transition-colors hover:text-white">Create Account</a></li>
 <li><a href={LOGIN_URL} className="transition-colors hover:text-white">Log In to Studio</a></li>
 </ul>
 </div>

 <div>
 <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5CF7F0]">Documentation</h3>
 <ul className="mt-4 space-y-2.5 text-sm text-[#B3CDD3]">
 <li><Link href="/docs" className="transition-colors hover:text-white">Introduction</Link></li>
 <li><Link href="/docs/quickstart" className="transition-colors hover:text-white">5-Min Quickstart</Link></li>
 <li><Link href="/docs/creating-agents" className="transition-colors hover:text-white">Creating Agents</Link></li>
 <li><Link href="/docs/outbound-campaigns" className="transition-colors hover:text-white">Bulk Campaigns</Link></li>
 <li><Link href="/docs/api-calls" className="transition-colors hover:text-white">Calls REST API</Link></li>
 <li><Link href="/docs/webhooks" className="transition-colors hover:text-white">Webhooks</Link></li>
 </ul>
 </div>

 <div>
 <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5CF7F0]">Developers</h3>
 <ul className="mt-4 space-y-2.5 text-sm text-[#B3CDD3]">
 <li><Link href="/docs/authentication" className="transition-colors hover:text-white">Authentication</Link></li>
 <li><Link href="/docs/mid-call-tools" className="transition-colors hover:text-white">Mid-Call Tools</Link></li>
 <li><Link href="/docs/sip-trunking" className="transition-colors hover:text-white">SIP Trunking &amp; BYOC</Link></li>
 <li><Link href="/docs/crm-integrations" className="transition-colors hover:text-white">CRM Integrations</Link></li>
 <li><Link href="/docs/sdks" className="transition-colors hover:text-white">Node &amp; Python SDKs</Link></li>
 <li><Link href="/docs/compliance-security" className="transition-colors hover:text-white">DLT &amp; Security</Link></li>
 </ul>
 </div>

 <div>
 <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5CF7F0]">Company</h3>
 <ul className="mt-4 space-y-2.5 text-sm text-[#B3CDD3]">
                <li><Link href="/about" className="transition-colors hover:text-white">About Us</Link></li>
                <li><Link href="/blog" className="transition-colors hover:text-white">Blog</Link></li>
                <li>
                  <Link href="/startups" className="transition-colors hover:text-white">
                    Supported Startups
                  </Link>
                </li>
                <li><Link href="/contact" className="transition-colors hover:text-white">Contact Us</Link></li>
 <li><Link href="/contact?plan=enterprise" className="transition-colors hover:text-white">Enterprise Custom</Link></li>
 <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
 <li><Link href="/terms" className="transition-colors hover:text-white">Terms of Service</Link></li>
 <li>
 <a href={`mailto:${CONTACT_EMAIL}`} className="transition-colors hover:text-white">
 {CONTACT_EMAIL}
 </a>
 </li>
 </ul>
 </div>
 </div>
 </div>

 <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#12424E] pt-7 text-xs text-[#7FA5AE] sm:flex-row sm:items-center">
 <p>
 © {new Date().getFullYear()} Skrionix AI, an initiative of The KGV Group (Krish Global Ventures).
 All rights reserved.
 </p>
 <div className="flex flex-wrap items-center gap-4">
 <span className="inline-flex items-center gap-1.5 text-[#9CC7D0]">
 <span className="skx-blink h-2 w-2 rounded-full bg-[#00E5DF]" />
 All Voice POPs Operational · 99.95% SLA
 </span>
 <span>₹7/min · ₹9/min · Enterprise Custom</span>
 </div>
 </div>
 </div>
 </footer>
 );
}
