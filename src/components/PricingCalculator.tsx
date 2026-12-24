"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calculator, ChevronDown } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { IconBolt, IconChart } from "./ui/SkxIcons";
import {
 BUSINESS_NUMBER_MONTHLY,
 EXTRA_CHANNEL_MONTHLY,
 SIGNUP_URL,
} from "@/lib/constants";

function formatINR(amount: number): string {
 return "₹" + Math.round(amount).toLocaleString("en-IN");
}

export function PricingCalculator() {
 const [callsPerDay, setCallsPerDay] = useState(400);
 const [connectRate, setConnectRate] = useState(45);
 const [avgMinutes, setAvgMinutes] = useState(1.8);
 const [callingDays, setCallingDays] = useState(26);
 const [channels, setChannels] = useState(3);
 const [tier, setTier] = useState<"starter" | "growth">("starter");

 const ratePerMin = tier === "starter" ? 7 : 9;
 const connectedCallsMonth = Math.round(callsPerDay * (connectRate / 100) * callingDays);
 const totalMinutes = Math.round(connectedCallsMonth * avgMinutes);
 const callingCost = totalMinutes * ratePerMin;

 const extraChannels = Math.max(0, channels - 1);
 const numberCost = BUSINESS_NUMBER_MONTHLY; // includes 1 channel
 const channelCost = extraChannels * EXTRA_CHANNEL_MONTHLY;

 const subtotal = callingCost + numberCost + channelCost;
 const gst = subtotal * 0.18;
 const total = subtotal + gst;
 const costPerConnectedCall = connectedCallsMonth > 0 ? subtotal / connectedCallsMonth : 0;

 const equivalentAgents = Math.max(1, Math.ceil(callsPerDay / 120));
 const humanTeamEstimate = equivalentAgents * 20000;
 const showEnterpriseHint = totalMinutes >= 50000;

 return (
 <Reveal variant="scale">
 <div className="rounded-3xl border border-[#CBE2E3] bg-white p-5 shadow-[0_30px_80px_-45px_rgba(6,36,44,0.5)] sm:p-8">
 <div className="flex flex-col gap-3 border-b border-[#E3F0F0] pb-6 lg:flex-row lg:items-center lg:justify-between">
 <div>
 <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#008B93]">
 <Calculator className="h-3.5 w-3.5" />
 Interactive Minute Cost Estimator
 </span>
 <h2 className="mt-1 font-display text-xl font-extrabold text-[#06242C] sm:text-2xl">
 Estimate your monthly voice spend
 </h2>
 <p className="mt-1 text-xs text-[#54727A]">
 Unanswered and busy calls are ₹0. Adjust sliders to match your daily dial volume.
 </p>
 </div>

 <div className="inline-flex w-full shrink-0 rounded-xl border border-[#CFE3E4] bg-[#F2FAFA] p-1 sm:w-auto">
 <button
 type="button"
 onClick={() => setTier("starter")}
 className={`flex-1 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:flex-none ${
 tier === "starter"
 ? "bg-[#06242C] text-[#5CF7F0] shadow-xs"
 : "text-[#39575F] hover:text-[#06242C]"
 }`}
 >
 Starter · ₹7/min
 </button>
 <button
 type="button"
 onClick={() => setTier("growth")}
 className={`flex-1 rounded-lg px-3.5 py-2 text-xs font-bold transition-all sm:flex-none ${
 tier === "growth"
 ? "bg-[#008B93] text-white shadow-xs"
 : "text-[#39575F] hover:text-[#06242C]"
 }`}
 >
 Growth · ₹9/min
 </button>
 </div>
 </div>

 <div className="mt-7 grid gap-8 lg:grid-cols-12">
 {/* Sliders */}
 <div className="space-y-5 lg:col-span-7">
 <div>
 <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
 <label htmlFor="calc-calls" className="flex items-center gap-1.5 font-semibold text-[#06242C]">
 <IconChart size={16} />
 Calls dialed / received per day
 </label>
 <span className="font-mono font-bold tabular-nums text-[#00757C]">
 {callsPerDay.toLocaleString("en-IN")} / day
 </span>
 </div>
 <input
 id="calc-calls"
 type="range"
 min={50}
 max={5000}
 step={50}
 value={callsPerDay}
 onChange={(e) => setCallsPerDay(Number(e.target.value))}
 className="mt-2 w-full cursor-pointer accent-[#008B93]"
 />
 </div>

 <div>
 <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
 <label htmlFor="calc-connect" className="font-semibold text-[#06242C]">
 Answer / connect rate (unanswered = ₹0)
 </label>
 <span className="font-mono font-bold tabular-nums text-[#00757C]">{connectRate}%</span>
 </div>
 <input
 id="calc-connect"
 type="range"
 min={15}
 max={100}
 step={5}
 value={connectRate}
 onChange={(e) => setConnectRate(Number(e.target.value))}
 className="mt-2 w-full cursor-pointer accent-[#008B93]"
 />
 </div>

 <div>
 <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
 <label htmlFor="calc-duration" className="font-semibold text-[#06242C]">
 Average connected call length
 </label>
 <span className="font-mono font-bold tabular-nums text-[#00757C]">
 {avgMinutes.toFixed(1)} min
 </span>
 </div>
 <input
 id="calc-duration"
 type="range"
 min={0.5}
 max={8}
 step={0.1}
 value={avgMinutes}
 onChange={(e) => setAvgMinutes(Number(e.target.value))}
 className="mt-2 w-full cursor-pointer accent-[#008B93]"
 />
 </div>

 <div className="grid gap-5 sm:grid-cols-2">
 <div>
 <div className="flex items-center justify-between gap-2 text-sm">
 <label htmlFor="calc-days" className="font-semibold text-[#06242C]">
 Calling days / mo
 </label>
 <span className="font-mono font-bold tabular-nums text-[#00757C]">{callingDays} days</span>
 </div>
 <input
 id="calc-days"
 type="range"
 min={5}
 max={30}
 step={1}
 value={callingDays}
 onChange={(e) => setCallingDays(Number(e.target.value))}
 className="mt-2 w-full cursor-pointer accent-[#008B93]"
 />
 </div>

 <div>
 <div className="flex items-center justify-between gap-2 text-sm">
 <label htmlFor="calc-channels" className="font-semibold text-[#06242C]">
 Channels (calls at once)
 </label>
 <span className="font-mono font-bold tabular-nums text-[#00757C]">
 {channels} {channels === 1 ? "line" : "lines"}
 </span>
 </div>
 <input
 id="calc-channels"
 type="range"
 min={1}
 max={50}
 step={1}
 value={channels}
 onChange={(e) => setChannels(Number(e.target.value))}
 className="mt-2 w-full cursor-pointer accent-[#008B93]"
 />
 </div>
 </div>

 <p className="text-[11px] leading-relaxed text-[#5D7B83]">
 Your dedicated +91 number is ₹{BUSINESS_NUMBER_MONTHLY}/month and includes 1 channel (one call at a
 time). Each extra channel is ₹{EXTRA_CHANNEL_MONTHLY}/month, add or remove any month.
 </p>
 </div>

 {/* Summary */}
 <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] p-5 text-white sm:p-6 lg:col-span-5">
 <span
 aria-hidden
 className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.28),transparent_70%)] blur-2xl skx-pulse-glow"
 />
 <div className="relative space-y-3 text-sm">
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Connected calls / month</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums text-white">
 {connectedCallsMonth.toLocaleString("en-IN")}
 </span>
 </div>
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Total talk time / month</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums text-white">
 {totalMinutes.toLocaleString("en-IN")} min
 </span>
 </div>
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Minutes × {tier === "starter" ? "₹7" : "₹9"}</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums text-white">{formatINR(callingCost)}</span>
 </div>
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">+91 number (incl. 1 channel)</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums text-white">
 {formatINR(numberCost)}
 </span>
 </div>
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Extra channels × {extraChannels}</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums text-white">
 {formatINR(channelCost)}
 </span>
 </div>
 <div className="flex items-center justify-between gap-3 border-t border-[#154A57] pt-3 text-[#C5DFE5]">
 <span>Subtotal (excl. GST)</span>
 <span className="shrink-0 font-mono font-bold tabular-nums text-white">{formatINR(subtotal)}</span>
 </div>
 <div className="flex items-center justify-between gap-3 text-xs text-[#8BB3BC]">
 <span>GST (18%)</span>
 <span className="shrink-0 font-mono tabular-nums">{formatINR(gst)}</span>
 </div>
 </div>

 <div className="relative mt-5 border-t border-[#154A57] pt-4">
 <p className="text-xs font-semibold uppercase tracking-wider text-[#5CF7F0]">
 Estimated total / month
 </p>
 <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-white sm:text-4xl">
 {formatINR(total)}
 </p>
 <p className="mt-1 text-xs leading-relaxed text-[#9CC2CB]">
 ~{formatINR(costPerConnectedCall)} per connected call (before GST) · Equivalent to ~
 {equivalentAgents} full-time telecaller{equivalentAgents > 1 ? "s" : ""} (~
 {formatINR(humanTeamEstimate)}/mo baseline)
 </p>

 {showEnterpriseHint && (
 <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#00E5DF]/35 bg-[#00E5DF]/10 px-3 py-2 text-[11px] text-[#B8F8F5]">
 <IconBolt size={15} />
 <span>
 At {totalMinutes.toLocaleString("en-IN")} min/mo, you qualify for{" "}
 <strong>Enterprise Custom</strong> volume pricing!
 </span>
 </div>
 )}

 <div className="mt-5 flex flex-col gap-2">
 {showEnterpriseHint ? (
 <Link
 href="/contact?plan=enterprise"
 className="group flex items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-4 py-2.5 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
 >
 Request custom volume quote
 <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
 </Link>
 ) : (
 <a
 href={SIGNUP_URL}
 className="group flex items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-4 py-2.5 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
 >
 Start free on {tier === "starter" ? "Starter" : "Growth"}
 <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
 </a>
 )}
 </div>
 </div>
 </div>
 </div>
 </div>
 </Reveal>
 );
}

const FAQS = [
 {
 q: "How is a billable minute counted?",
 a: "Only connected talk time is billed: the seconds your AI agent and a human are actually speaking. Ring time, busy tones, unanswered dials, switched-off numbers, and DND-blocked contacts are ₹0. Billing is rounded per second after the first 6 seconds of a connected call.",
 },
 {
 q: "What exactly does ₹7/min and ₹9/min cover?",
 a: "The rate is all-inclusive per connected minute: PSTN telephony leg, streaming speech recognition, LLM reasoning, neural voice synthesis, recording storage, transcripts and AI summaries. There are no separate STT, TTS, LLM-token, or setup invoices.",
 },
 {
 q: "Why is Growth ₹9/min instead of ₹7/min?",
 a: "The only difference is the voice engine you run: ₹7/min applies to our standard & expressive neural voices, while ₹9/min applies to ultra-lifelike HD voices (including custom brand clones) which cost more to synthesize in real time. Same platform, same tooling, the rate follows the voice tier.",
 },
 {
 q: "What is the ₹700 a month for?",
 a: "That is your dedicated +91 business number, which includes one channel (one call at a time). It covers carrier and DLT compliance fees, and is deducted from your prepaid credits each month. You can also bring your own SIP trunk on Enterprise plans.",
 },
 {
 q: "What is a channel?",
 a: "A channel is one call at a time on your number. With 1 channel your AI telecaller makes one call at a time; with 5 it makes five at once. Each extra channel is ₹700/month, and you can add or remove them any month from your billing console.",
 },
 {
 q: "How does Enterprise Custom pricing work?",
 a: "For teams running high monthly volumes or bringing their own SIP trunks (Exotel, Twilio, Plivo, Tata Tele), we quote a custom per-minute rate based on your committed volume, with postpaid invoicing available. Click 'Talk to us' and our team will respond with a quote.",
 },
 {
 q: "Is GST extra? Do I get tax invoices?",
 a: "All published INR prices exclude 18% GST. Add your company GSTIN in Billing and a compliant tax invoice is generated automatically for every top-up or postpaid cycle.",
 },
];

export function PricingFaq() {
 const [openIdx, setOpenIdx] = useState<number | null>(0);

 return (
 <Reveal>
 <div className="divide-y divide-[#DCEBEB] rounded-2xl border border-[#D4E7E8] bg-white">
 {FAQS.map((item, idx) => {
 const open = openIdx === idx;
 return (
 <div key={item.q}>
 <button
 type="button"
 onClick={() => setOpenIdx(open ? null : idx)}
 aria-expanded={open}
 className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-[#F9FDFD] sm:px-6 sm:py-5"
 >
 <span className="font-display text-sm font-bold text-[#06242C] sm:text-base">{item.q}</span>
 <ChevronDown
 className={`h-4 w-4 shrink-0 text-[#008B93] transition-transform duration-300 ${
 open ? "rotate-180" : ""
 }`}
 />
 </button>
 <div
 className={`grid transition-all duration-400 ease-out ${
 open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
 }`}
 >
 <div className="overflow-hidden">
 <p className="px-4 pb-4 text-sm leading-relaxed text-[#46646C] sm:px-6 sm:pb-5">
 {item.a}
 </p>
 </div>
 </div>
 </div>
 );
 })}
 </div>
 </Reveal>
 );
}
