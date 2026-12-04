"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
 ArrowRight,
 ArrowUpRight,
 CheckCircle2,
 Clock,
 PhoneCall,
 Zap,
} from "lucide-react";
import { VOICE_SAMPLES } from "@/data/voices";
import { SIGNUP_URL } from "@/lib/constants";
import { Reveal } from "./ui/Reveal";
import {
 IconBolt,
 IconCalendarCheck,
 IconChart,
 IconDatabase,
 IconGlobeOrbit,
 IconLayers,
 IconMessageSend,
 IconNeural,
 IconPhoneWave,
 IconRocket,
 IconRadar,
 IconServer,
 IconSpark,
 IconWaveform,
} from "./ui/SkxIcons";

const PROMPT_TEMPLATES = [
 {
 id: "sales",
 label: "Sales Qualification",
 icon: IconBolt,
 prompt:
 "Call every new Meta ad lead within 15 seconds in Hindi or English. Greet warmly, qualify their budget and timeline, book a Saturday demo slot on Cal.com, and send confirmation on WhatsApp.",
 preview: {
 voice: "Ananya · Hinglish HD (₹9/min)",
 greeting:
 "\"Namaste Rahul ji! Main Ananya bol rahi hoon, aapne abhi website par demo request submit ki thi. Kya do minute baat ho sakti hai?\"",
 tools: ["Cal.com slot booking", "WhatsApp pin & brochure", "CRM field extraction"],
 },
 },
 {
 id: "support",
 label: "Customer Support",
 icon: IconPhoneWave,
 prompt:
 "Answer 24/7 inbound support calls on our +91 number. Look up order status by phone number, answer FAQ questions from our PDF policy, and warm-transfer billing disputes to our live desk.",
 preview: {
 voice: "Aarav · Indian English (₹7/min)",
 greeting:
 "\"Hi! Thanks for calling support, this is Aarav. I can check your order status or answer policy questions right away, how can I help?\"",
 tools: ["REST order lookup", "Knowledge Base RAG", "Warm SIP transfer"],
 },
 },
 {
 id: "booking",
 label: "Appointment Booking",
 icon: IconCalendarCheck,
 prompt:
 "Call diagnostic clinic patients at 8 AM in Tamil or English to confirm morning lab appointments, share 10-hour fasting instructions, and reschedule conflicts automatically.",
 preview: {
 voice: "Meera · Tamil + EN HD (₹9/min)",
 greeting:
 "\"Vanakkam Karthik sir! Care Diagnostics la irundhu Meera pesuren. Naalaikku morning master checkup slot confirm panna call pannen.\"",
 tools: ["Clinic EHR calendar", "WhatsApp prep guide", "SMS confirmation"],
 },
 },
 {
 id: "cod",
 label: "COD Verification",
 icon: IconRadar,
 prompt:
 "Call every Shopify cash-on-delivery order above ₹1,500 within 2 minutes. Confirm shipping address in the buyer's regional language, offer a ₹100 UPI discount, and tag COD_CONFIRMED.",
 preview: {
 voice: "Nandini · Kannada / Hindi (₹7/min)",
 greeting:
 "\"Namaskara Deepa avare! Verve Store inda call maadtiddini, nimba ₹2,499 cash-on-delivery order dispatch ge confirm maadbekittu.\"",
 tools: ["Shopify webhook tagger", "UPI payment link SMS", "Auto-retry if busy"],
 },
 },
];

/* ------------------------------------------------------------------ */
/* HERO PROMPT STUDIO */
/* ------------------------------------------------------------------ */
export function HeroPromptBox() {
 const [selectedId, setSelectedId] = useState("sales");
 const [promptText, setPromptText] = useState(PROMPT_TEMPLATES[0].prompt);
 const [showPreview, setShowPreview] = useState(false);

 const activeTemplate =
 PROMPT_TEMPLATES.find((t) => t.id === selectedId) ?? PROMPT_TEMPLATES[0];

 function selectTemplate(id: string) {
 const found = PROMPT_TEMPLATES.find((t) => t.id === id);
 if (!found) return;
 setSelectedId(id);
 setPromptText(found.prompt);
 }

 return (
 <Reveal variant="zoom" delay={140}>
 <div className="mx-auto w-full max-w-4xl">
 <div className="relative rounded-3xl border border-[#BFE2E3] bg-white/85 p-2.5 shadow-[0_30px_80px_-40px_rgba(6,36,44,0.55)] ring-4 ring-[#00E5DF]/10 backdrop-blur-xl sm:p-3">
 <span
 aria-hidden
 className="skx-pulse-glow pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.35),transparent_70%)] blur-2xl"
 />

 <div className="relative rounded-2xl border border-[#E5F2F2] bg-[#F8FCFC]/90 px-3.5 pb-3.5 pt-3.5 sm:px-4">
 <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
 <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#007B82]">
 <IconSpark size={16} />
 Prompt-to-Voice Agent Studio
 </span>
 <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[#5D7B83] sm:inline-flex">
 <IconWaveform size={14} />
 Sub-400ms streaming
 </span>
 </div>

 <textarea
 value={promptText}
 onChange={(e) => setPromptText(e.target.value)}
 rows={3}
 aria-label="Describe what your AI voice agent should do"
 placeholder="Describe your AI voice agent in plain English or Hindi..."
 className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#06242C] placeholder-[#6B8890] focus:outline-none sm:text-[15px]"
 />

 <div className="mt-3 flex flex-col gap-3 border-t border-[#E3F0F0] pt-3 sm:flex-row sm:items-center sm:justify-between">
 <button
 type="button"
 onClick={() => setShowPreview((p) => !p)}
 className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CBE2E3] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A4A54] transition-all hover:border-[#008B93] hover:text-[#007078]"
 >
 <IconNeural size={15} />
 {showPreview ? "Hide agent blueprint" : "Preview generated blueprint"}
 </button>
 <a
 href={SIGNUP_URL}
 className="skx-gradient-bg group inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#008B93]/25 transition-all hover:shadow-lg sm:w-auto"
 >
 Create agent free
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 </div>
 </div>

 {showPreview && (
 <div className="relative mt-2.5 overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] p-4 text-left text-white">
 <span
 aria-hidden
 className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#00E5DF]/12 to-transparent"
 />
 <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs">
 <span className="inline-flex items-center gap-1.5 font-semibold text-[#5CF7F0]">
 <span className="skx-blink h-2 w-2 rounded-full bg-[#00E5DF]" />
 Generated Blueprint · Ready to deploy
 </span>
 <span className="font-mono text-[#9CC4CD]">{activeTemplate.preview.voice}</span>
 </div>
 <p className="relative mt-2.5 text-sm italic leading-relaxed text-[#E3F3F5]">
 {activeTemplate.preview.greeting}
 </p>
 <div className="relative mt-3 flex flex-wrap gap-1.5">
 {activeTemplate.preview.tools.map((tool) => (
 <span
 key={tool}
 className="inline-flex items-center gap-1 rounded-md border border-[#185664] bg-[#0B3540] px-2.5 py-1 text-[11px] font-medium text-[#AEEAE8]"
 >
 <CheckCircle2 className="h-3 w-3 text-[#00E5DF]" />
 {tool}
 </span>
 ))}
 </div>
 </div>
 )}
 </div>

 <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
 <span className="text-xs font-medium text-[#5E7C84]">Try template:</span>
 {PROMPT_TEMPLATES.map((t) => {
 const Icon = t.icon;
 const active = selectedId === t.id;
 return (
 <button
 key={t.id}
 type="button"
 onClick={() => selectTemplate(t.id)}
 className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
 active
 ? "border-[#008B93] bg-[#06242C] text-[#5CF7F0] shadow-md shadow-[#06242C]/20"
 : "border-[#D5E7E8] bg-white text-[#3F5D65] hover:border-[#8DCFD1] hover:text-[#06242C]"
 }`}
 >
 <Icon size={15} />
 {t.label}
 </button>
 );
 })}
 </div>
 </div>
 </Reveal>
 );
}

const WAVE_HEIGHTS = [35, 65, 92, 52, 84, 44, 100, 62, 78, 38, 88, 56, 72, 42, 95, 60];

/* ------------------------------------------------------------------ */
/* HOW IT WORKS + LIVE TRANSCRIPT (visual only, no audio playback) */
/* ------------------------------------------------------------------ */
export function LiveCallSimulator() {
 const featuredSamples = VOICE_SAMPLES.slice(0, 6);
 const [activeId, setActiveId] = useState(featuredSamples[0].id);
 const [activeTurn, setActiveTurn] = useState(0);

 const sample = featuredSamples.find((s) => s.id === activeId) ?? featuredSamples[0];
 const totalTurns = sample.transcript.length;

 useEffect(() => {
 const interval = setInterval(() => {
 setActiveTurn((prev) => (prev + 1) % totalTurns);
 }, 2600);
 return () => clearInterval(interval);
 }, [totalTurns]);

 const steps = [
 { num: "01", title: "Write", desc: "Describe your call script, language, and qualification rules in plain text.", icon: IconNeural },
 { num: "02", title: "Test", desc: "Run browser test calls and simulated caller scenarios in seconds.", icon: IconRadar },
 { num: "03", title: "Add Functionalities", desc: "Connect knowledge bases, CRM lookups, WhatsApp, and calendar booking.", icon: IconLayers },
 { num: "04", title: "Deploy", desc: "Attach a +91 or global number (or BYOC SIP) and launch live traffic.", icon: IconRocket },
 { num: "05", title: "Observe & Monitor", desc: "Track recordings, transcripts, latency, sentiment, and extracted fields.", icon: IconChart },
 ];

 return (
 <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
 <div className="space-y-4 lg:col-span-6">
 <Reveal variant="left">
 <p className="text-xs font-bold uppercase tracking-widest text-[#008B93]">How It Works</p>
 <h2 className="mt-1.5 font-display text-[26px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-4xl">
 From plain-text prompt to live phone calls in five steps.
 </h2>
 <p className="mt-3 text-[15px] leading-relaxed text-[#426068] sm:text-base">
 No sprawling IVR trees or brittle telecom glue code. Skrionix orchestrates ASR, reasoning, mid-call tools, and realistic neural voices out of the box.
 </p>
 </Reveal>

 <div className="mt-6 space-y-3 pt-2">
 {steps.map((step, idx) => {
 const Icon = step.icon;
 return (
 <Reveal key={step.num} variant="left" delay={idx * 90}>
 <div className="skx-card-lift group flex items-start gap-3.5 rounded-2xl border border-[#DCEBEB] bg-white p-3.5 sm:gap-4 sm:p-4">
 <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF7F7] transition-colors duration-500 group-hover:bg-[#06242C]">
 <Icon size={24} />
 <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#06242C] font-mono text-[9px] font-bold text-[#5CF7F0]">
 {step.num}
 </span>
 </span>
 <div className="min-w-0">
 <h3 className="font-display text-[15px] font-bold text-[#06242C]">{step.title}</h3>
 <p className="mt-0.5 text-[13px] leading-relaxed text-[#4B6870] sm:text-sm">{step.desc}</p>
 </div>
 </div>
 </Reveal>
 );
 })}
 </div>
 </div>

 <Reveal variant="right" delay={120} className="w-full min-w-0 lg:col-span-6">
 <div className="w-full min-w-0 overflow-hidden rounded-3xl border border-[#CBE2E3] bg-[#F3FAFA] p-2.5 shadow-[0_30px_80px_-45px_rgba(6,36,44,0.6)] sm:p-6">
 <div className="flex flex-wrap items-center gap-1.5 pb-4">
 {featuredSamples.map((s) => (
 <button
 key={s.id}
 type="button"
 onClick={() => {
 setActiveId(s.id);
 setActiveTurn(0);
 }}
 className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300 sm:px-3 sm:text-xs ${
 activeId === s.id
 ? "bg-[#06242C] text-[#5CF7F0] shadow-sm"
 : "border border-[#D4E6E7] bg-white text-[#35535B] hover:border-[#008B93]"
 }`}
 >
 {s.nativeLabel}
 </button>
 ))}
 </div>

 <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#124653] bg-[#06242C] text-white shadow-2xl">
 <div className="flex items-center justify-between gap-2 border-b border-[#12424E] px-4 py-3 text-[11px] text-[#8DB3BC] sm:px-5">
 <span className="font-mono">9:41 IST</span>
 <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00E5DF]/12 px-2.5 py-0.5 font-semibold text-[#5CF7F0]">
 <span className="skx-blink h-1.5 w-1.5 rounded-full bg-[#00E5DF]" />
 LIVE TRANSCRIPT
 </span>
 <span className="hidden font-mono sm:inline">{sample.latencyMs}ms</span>
 </div>

 <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#08303A] to-[#06242C] px-3.5 py-3.5 sm:gap-3 sm:px-5 sm:py-4">
 <div className="flex min-w-0 items-center gap-3">
 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5DF] via-[#00979D] to-[#083C47] font-display text-sm font-extrabold text-white shadow-inner sm:h-12 sm:w-12">
 {sample.company
 .split(" ")
 .map((w) => w[0])
 .join("")
 .slice(0, 2)}
 </div>
 <div className="min-w-0">
 <p className="truncate font-display text-sm font-bold text-white sm:text-base">
 {sample.company}
 </p>
 <p className="truncate text-[11px] text-[#9CC2CB] sm:text-xs">
 {sample.name} ({sample.language}) · {sample.duration} · {sample.city}
 </p>
 </div>
 </div>
 <div className="shrink-0 text-right">
 <p className="font-mono text-[10px] text-[#8DB3BC]">
 {String(activeTurn + 1).padStart(2, "0")}/{String(totalTurns).padStart(2, "0")}
 </p>
 <div className="mt-1 flex justify-end gap-0.5">
 {sample.transcript.map((_, i) => (
 <span
 key={i}
 className={`h-1 w-3 rounded-full transition-colors duration-500 ${
 i === activeTurn ? "bg-[#00E5DF]" : "bg-[#1A5866]"
 }`}
 />
 ))}
 </div>
 </div>
 </div>

 <div className="flex h-14 items-center justify-center gap-1.5 border-y border-[#103B46] bg-[#041C23] px-4 py-3 sm:px-5">
 {WAVE_HEIGHTS.map((h, i) => (
 <span
 key={i}
 className="skx-wave-bar w-1 rounded-full bg-[#00E5DF]"
 style={{ height: `${Math.round(h * 0.34)}px`, animationDelay: `${(i % 7) * 0.11}s` }}
 />
 ))}
 <span className="ml-3 hidden text-[11px] font-mono text-[#7EA6AF] sm:inline">
 streaming · {sample.langCode}
 </span>
 </div>

 <div className="skx-scroll max-h-[26rem] space-y-2.5 overflow-y-auto overscroll-contain p-3 sm:max-h-72 sm:space-y-3 sm:p-5">
 {sample.transcript.map((turn, idx) => {
 const isAgent = turn.speaker === "AI Agent";
 const highlighted = idx === activeTurn;
 return (
 <div
 key={idx}
 className={`rounded-xl border p-3 text-xs leading-relaxed transition-all duration-500 ${
 isAgent ? "" : "ml-3 sm:ml-6"
 } ${
 isAgent
 ? highlighted
 ? "border-[#00E5DF]/60 bg-[#0D4653] text-white"
 : "border-[#144754] bg-[#0B333D] text-[#D7ECEF]"
 : highlighted
 ? "border-[#5CF7F0]/40 bg-[#123A44] text-white"
 : "border-[#103A45] bg-[#082B34] text-[#B7D2D8]"
 }`}
 >
 <div className="mb-1 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider">
 <span className={isAgent ? "text-[#5CF7F0]" : "text-[#8AB1BA]"}>
 {isAgent ? `${sample.name} · AI` : "Caller"}
 </span>
 <span className="font-mono text-[#6F96A0]">{turn.time}</span>
 </div>
 <p className="[overflow-wrap:anywhere]">{turn.text}</p>
 {turn.actionBadge && (
 <span className="mt-2 inline-flex items-center gap-1 rounded-md bg-[#00E5DF]/14 px-2 py-0.5 text-[10px] font-semibold text-[#5CF7F0]">
 <Zap className="h-2.5 w-2.5" />
 {turn.actionBadge}
 </span>
 )}
 </div>
 );
 })}
 </div>

 <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#12424E] bg-[#051F26] px-4 py-2.5 text-[11px] text-[#84AAB3] sm:px-5">
 <span>{sample.role}</span>
 <span className="font-semibold text-[#5CF7F0]">{sample.tier}</span>
 </div>
 </div>
 </div>
 </Reveal>
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* CHANNEL TABS */
/* ------------------------------------------------------------------ */
const CHANNEL_TABS = [
 {
 id: "instant",
 label: "Instant Lead Calling",
 icon: IconBolt,
 headline: "Dial every new enquiry in under 15 seconds.",
 body: "Connect Meta Lead Ads, Google Ads lead forms, website forms, or CRMs via Zapier, Make, or webhook. Skrionix calls the prospect while your brand is still on their screen.",
 bullets: [
 "Speed-to-lead under 15 seconds, 24/7 including weekends",
 "Dynamic caller personalization ({{name}}, {{project}}, {{city}})",
 "Automatic duplicate suppression if a user submits twice",
 "Instant CRM write-back with recording, summary & extracted JSON",
 ],
 metricLabel: "Median trigger-to-ring",
 metricValue: "11.4 sec",
 cardRows: [
 { left: "Meta Lead Ad · Sector 150", right: "Called in 9s · Visit Booked", tone: "teal" },
 { left: "Website Demo Form · FinTech", right: "Called in 12s · Qualified", tone: "teal" },
 { left: "99acres Portal Lead · Pune", right: "Busy · Auto-retry at 5 PM", tone: "amber" },
 ],
 },
 {
 id: "bulk",
 label: "Bulk Campaigns",
 icon: IconDatabase,
 headline: "Hand over the list. Get back the interested ones.",
 body: "Upload a CSV or trigger our batch API to run genuine two-way AI conversations across thousands of contacts, with strict calling windows, pacing, DND screening, and auto-retries.",
 bullets: [
 "As many parallel calls as your active channels allow",
 "Configure calling hours (e.g. 9:30 AM to 8:00 PM IST) & DND checks",
 "Edit pacing, prompts, or retry limits live while a campaign runs",
 "Only connected talk time is billed, ₹0 for unanswered dials",
 ],
 metricLabel: "Dials per channel / hr",
 metricValue: "~55 calls",
 cardRows: [
 { left: "Q2 Renewal List (4,200 contacts)", right: "1,842 Connected · 614 Renewed", tone: "teal" },
 { left: "Cold CRM Reactivation (1,500)", right: "Running · 20 channels active", tone: "teal" },
 { left: "Auto-skipped DND / Duplicates", right: "194 Filtered · ₹0 billed", tone: "slate" },
 ],
 },
 {
 id: "inbound",
 label: "24/7 Inbound Calls",
 icon: IconPhoneWave,
 headline: "Zero hold music. Replace rigid IVR trees forever.",
 body: "Bind your +91 business number or forward after-hours traffic. Your Skrionix agent greets callers on ring one, answers complex questions from your knowledge base, and books appointments directly.",
 bullets: [
 "Answers 100+ simultaneous inbound callers without busy tones",
 "Pre-call webhook recognizes VIP & returning customers instantly",
 "Warm whisper transfer to human agents for urgent complaints",
 "Separate business-hours and after-hours persona rules",
 ],
 metricLabel: "Ring-1 answer rate",
 metricValue: "99.4%",
 cardRows: [
 { left: "+91 80 4568 1200 · Support Desk", right: "Order status answered (48s)", tone: "teal" },
 { left: "+91 44 4012 9811 · Clinic Line", right: "OPD Slot rescheduled (1m 06s)", tone: "teal" },
 { left: "Escalated Billing Dispute", right: "Warm transfer + summary", tone: "amber" },
 ],
 },
 {
 id: "workflows",
 label: "API & Mid-Call Tools",
 icon: IconServer,
 headline: "Automate WhatsApp, calendars, and CRM mid-call.",
 body: "Don't stop at a transcript. Attach typed REST tools so your agent checks real inventory, locks meeting slots, sends UPI links, and updates HubSpot, Zoho, or Salesforce before hanging up.",
 bullets: [
 "Native Cal.com, Google Calendar, HubSpot, Salesforce & Zoho sync",
 "Send WhatsApp brochures, map pins & SMS confirmations mid-call",
 "Signed HMAC-SHA256 webhooks with automatic retries",
 "Node.js & Python SDKs for developer teams",
 ],
 metricLabel: "Post-call webhook delay",
 metricValue: "< 2.1 sec",
 cardRows: [
 { left: "tool: check_calendar_slots()", right: "200 OK · 142ms", tone: "teal" },
 { left: "tool: send_whatsapp_brochure()", right: "Delivered · +91 98204...", tone: "teal" },
 { left: "event: call.completed", right: "Synced to LeadSquared", tone: "slate" },
 ],
 },
];

export function ChannelsTabs() {
 const [activeTab, setActiveTab] = useState("instant");
 const current = CHANNEL_TABS.find((t) => t.id === activeTab) ?? CHANNEL_TABS[0];
 const CurrentIcon = current.icon;

 return (
 <div>
 <Reveal>
 <div className="skx-scroll -mx-4 flex gap-2 overflow-x-auto border-b border-[#DCEBEB] px-4 pb-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
 {CHANNEL_TABS.map((tab) => {
 const Icon = tab.icon;
 const active = tab.id === activeTab;
 return (
 <button
 key={tab.id}
 type="button"
 onClick={() => setActiveTab(tab.id)}
 className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold transition-all duration-300 sm:px-4 sm:text-sm ${
 active
 ? "bg-[#06242C] text-white shadow-md shadow-[#06242C]/25"
 : "bg-[#F4FAFA] text-[#35535B] hover:bg-[#E7F4F4] hover:text-[#06242C]"
 }`}
 >
 <Icon size={18} className={active ? "text-[#00E5DF]" : ""} />
 {tab.label}
 </button>
 );
 })}
 </div>
 </Reveal>

 <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
 <Reveal variant="left" key={`text-${current.id}`}>
 <div className="space-y-4 lg:col-span-6">
 <h3 className="font-display text-[22px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-3xl">
 {current.headline}
 </h3>
 <p className="text-[15px] leading-relaxed text-[#426068]">{current.body}</p>
 <ul className="space-y-2.5 pt-2">
 {current.bullets.map((b) => (
 <li key={b} className="flex items-start gap-2.5 text-sm text-[#2C4951]">
 <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B93]" />
 <span>{b}</span>
 </li>
 ))}
 </ul>
 <div className="flex flex-wrap gap-3 pt-3">
 <Link
 href="/products"
 className="group inline-flex items-center gap-1.5 rounded-xl border border-[#CBE2E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#06242C] transition-colors hover:border-[#008B93] hover:text-[#00737A]"
 >
 Explore full product suite
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 <Link
 href="/docs/quickstart"
 className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#007A82] hover:text-[#06242C]"
 >
 Read API docs →
 </Link>
 </div>
 </div>
 </Reveal>

 <Reveal variant="right" delay={100} key={`card-${current.id}`} className="lg:col-span-6">
 <div className="rounded-2xl border border-[#CFE3E4] bg-[#F4FAFA] p-4 sm:p-6">
 <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCEBEB] pb-4">
 <div className="flex items-center gap-2.5">
 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#06242C]">
 <CurrentIcon size={20} />
 </span>
 <div>
 <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B7A82]">
 Live Telemetry Stream
 </p>
 <p className="font-display text-sm font-bold text-[#06242C]">{current.label}</p>
 </div>
 </div>
 <div className="text-right">
 <p className="text-[11px] text-[#5E7C84]">{current.metricLabel}</p>
 <p className="font-display text-lg font-extrabold tabular-nums text-[#007A82]">
 {current.metricValue}
 </p>
 </div>
 </div>

 <div className="mt-4 space-y-2.5">
 {current.cardRows.map((row) => (
 <div
 key={row.left}
 className="flex flex-col gap-1 rounded-xl border border-[#DFEEEE] bg-white px-4 py-3 text-xs transition-transform duration-300 hover:translate-x-1 sm:flex-row sm:items-center sm:justify-between"
 >
 <span className="flex items-center gap-2 font-medium text-[#06242C]">
 <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#008B93]" />
 <span className="min-w-0 break-words">{row.left}</span>
 </span>
 <span
 className={`shrink-0 font-mono font-semibold ${
 row.tone === "teal"
 ? "text-[#007B82]"
 : row.tone === "amber"
 ? "text-amber-700"
 : "text-[#58767E]"
 }`}
 >
 {row.right}
 </span>
 </div>
 ))}
 </div>

 <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5B7A82]">
 <span className="inline-flex items-center gap-1.5">
 <Clock className="h-3.5 w-3.5 text-[#008B93]" />
 Connected time billed at ₹7/min or ₹9/min
 </span>
 <span className="font-mono text-[#00737A]">ap-south-1</span>
 </div>
 </div>
 </Reveal>
 </div>
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* MARQUEE STRIP */
/* ------------------------------------------------------------------ */
const MARQUEE_ITEMS = [
 { icon: IconGlobeOrbit, label: "14+ Languages" },
 { icon: IconNeural, label: "Prompt-to-Agent Studio" },
 { icon: IconBolt, label: "11.4s Speed-to-Lead" },
 { icon: IconMessageSend, label: "WhatsApp Mid-Call" },
 { icon: IconCalendarCheck, label: "Live Calendar Booking" },
 { icon: IconRadar, label: "DND & DLT Guardrails" },
 { icon: IconChart, label: "Turn-Level Observability" },
 { icon: IconServer, label: "BYOC SIP Trunking" },
 { icon: IconSpark, label: "Custom Voice Cloning" },
];

export function CapabilityMarquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

 return (
 <div className="relative overflow-hidden border-y border-[#E2EFEF] bg-[#F8FCFC] py-4">
 <div
 aria-hidden
 className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F8FCFC] to-transparent sm:w-24"
 />
 <div
 aria-hidden
 className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F8FCFC] to-transparent sm:w-24"
 />
 <div className="skx-marquee gap-8 sm:gap-10">
 {doubled.map((item, i) => {
 const Icon = item.icon;
 return (
 <span
 key={i}
 className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[13px] font-medium text-[#35535B] sm:text-sm"
 >
 <Icon size={20} />
 {item.label}
 <span className="ml-6 h-1 w-1 rounded-full bg-[#00C2B8]/50 sm:ml-7" />
 </span>
 );
 })}
 </div>
 </div>
 );
}
