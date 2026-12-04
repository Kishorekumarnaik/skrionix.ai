"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/constants";
import { IconMailSignal } from "./ui/SkxIcons";

/** Primary "mail us" card, copy-to-clipboard + open in mail app. */
export function EmailCard() {
 const [copied, setCopied] = useState(false);

 async function copyEmail() {
 try {
 await navigator.clipboard.writeText(CONTACT_EMAIL);
 setCopied(true);
 setTimeout(() => setCopied(false), 2200);
 } catch {
 setCopied(false);
 }
 }

 return (
 <div className="relative overflow-hidden rounded-3xl border border-[#164E5C] bg-[#06242C] p-6 text-white shadow-[0_30px_80px_-45px_rgba(6,36,44,0.9)] sm:p-8">
 <span
 aria-hidden
 className="skx-pulse-glow pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.3),transparent_70%)] blur-2xl"
 />

 <div className="relative">
 <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00E5DF]/15">
 <IconMailSignal size={26} />
 </span>

 <h2 className="mt-5 font-display text-2xl font-extrabold sm:text-3xl">Email us</h2>
 <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#A7C8CF]">
 The fastest way to reach our team. Write to us about plans, Enterprise volume pricing, SIP trunking,
 custom voice cloning, or technical API questions. We reply within 2 business hours.
 </p>

 <div className="mt-6 flex flex-col gap-2.5 rounded-2xl border border-[#1A5867] bg-[#0A323C] p-3 sm:flex-row sm:items-center sm:justify-between">
 <a
 href={`mailto:${CONTACT_EMAIL}`}
 className="inline-flex min-w-0 items-center gap-2 font-mono text-base font-bold text-[#5CF7F0] transition-colors hover:text-white sm:text-lg"
 >
 <Mail className="h-4 w-4 shrink-0" />
 <span className="truncate">{CONTACT_EMAIL}</span>
 </a>
 <button
 type="button"
 onClick={copyEmail}
 aria-label={`Copy ${CONTACT_EMAIL}`}
 className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#1A5867] bg-[#092E38] px-3.5 py-2 text-xs font-semibold text-[#AEEAE8] transition-colors hover:border-[#00E5DF] hover:text-white"
 >
 {copied ? (
 <>
 <Check className="h-3.5 w-3.5 text-[#00E5DF]" /> Copied
 </>
 ) : (
 <>
 <Copy className="h-3.5 w-3.5" /> Copy
 </>
 )}
 </button>
 </div>

 <a
 href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Skrionix AI, Enquiry")}`}
 className="skx-gradient-bg group mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#008B93]/25 transition-all hover:shadow-lg sm:w-auto"
 >
 <Mail className="h-4 w-4" />
 Open in your mail app
 </a>

 <p className="mt-4 text-[11px] leading-relaxed text-[#7FA5AE]">
 SKRIONIX AI is an initiative of{" "}
 <span className="font-semibold text-[#B8D8DE]">THE KGV GROUP (Krish Global Ventures)</span>.
 </p>
 </div>
 </div>
 );
}
