"use client";

import { useState } from "react";
import { Minus, PhoneCall, Plus } from "lucide-react";
import {
 BUSINESS_NUMBER_MONTHLY,
 DIALS_PER_CHANNEL_PER_HOUR,
 EXTRA_CHANNEL_MONTHLY,
} from "@/lib/constants";
import { Reveal } from "./ui/Reveal";
import { IconLayers, IconPhoneWave } from "./ui/SkxIcons";

const LIST_SIZES = [500, 1000, 2500, 5000];
const MAX_LINES = 8;

function formatINR(amount: number): string {
 return "₹" + Math.round(amount).toLocaleString("en-IN");
}

/**
 * Interactive "what is a channel?" visualizer, one channel = one call at a time.
 */
export function ChannelVisualizer() {
 const [channels, setChannels] = useState(3);
 const [listSize, setListSize] = useState(1000);

 const extraChannels = Math.max(0, channels - 1);
 const numberCost = BUSINESS_NUMBER_MONTHLY;
 const channelCost = extraChannels * EXTRA_CHANNEL_MONTHLY;
 const monthly = numberCost + channelCost;
 const estHours = listSize / (DIALS_PER_CHANNEL_PER_HOUR * channels);
 const estLabel =
 estHours < 1
 ? `${Math.max(5, Math.round(estHours * 60))} min`
 : `${estHours.toFixed(estHours < 10 ? 1 : 0)} hrs`;

 return (
 <Reveal variant="scale">
 <div className="overflow-hidden rounded-3xl border border-[#CBE2E3] bg-white p-5 shadow-[0_30px_80px_-50px_rgba(6,36,44,0.55)] sm:p-7">
 <div className="flex flex-col gap-3 border-b border-[#E3F0F0] pb-5 sm:flex-row sm:items-center sm:justify-between">
 <div>
 <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#008B93]">
 <IconLayers size={15} />
 What&apos;s a channel?
 </span>
 <h3 className="mt-1 font-display text-xl font-extrabold text-[#06242C] sm:text-2xl">
 One channel = one call at a time.
 </h3>
 <p className="mt-1 text-xs text-[#54727A]">
 Your number comes with one line. Add channels to talk to more people at once, on the same number.
 </p>
 </div>

 {/* Channel stepper */}
 <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-[#D4E7E8] bg-[#F6FBFB] px-3 py-2 sm:self-auto">
 <button
 type="button"
 onClick={() => setChannels((c) => Math.max(1, c - 1))}
 disabled={channels <= 1}
 aria-label="Remove one channel"
 className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#CBE2E3] bg-white text-[#06242C] transition-colors hover:border-[#008B93] hover:text-[#00737A] disabled:opacity-40"
 >
 <Minus className="h-4 w-4" />
 </button>
 <div className="min-w-[74px] text-center">
 <p className="font-display text-2xl font-extrabold tabular-nums text-[#06242C]">
 {channels}
 </p>
 <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5B7A82]">
 {channels === 1 ? "channel" : "channels"}
 </p>
 </div>
 <button
 type="button"
 onClick={() => setChannels((c) => Math.min(12, c + 1))}
 disabled={channels >= 12}
 aria-label="Add one channel"
 className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#06242C] text-[#5CF7F0] transition-colors hover:bg-[#008B93] hover:text-white disabled:opacity-40"
 >
 <Plus className="h-4 w-4" />
 </button>
 </div>
 </div>

 <div className="mt-6 grid gap-6 lg:grid-cols-12">
 {/* Phone lines visual */}
 <div className="lg:col-span-7">
 <div className="flex items-center gap-2 rounded-xl border border-[#D4E7E8] bg-[#F8FCFC] px-4 py-2.5">
 <IconPhoneWave size={18} />
 <span className="font-mono text-xs font-semibold text-[#06242C]">
 +91 80 •••• ••214
 </span>
 <span className="text-xs text-[#5B7A82]">· your number</span>
 </div>

 <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
 {Array.from({ length: MAX_LINES }, (_, i) => {
 const active = i < channels;
 return (
 <div
 key={i}
 className={`relative flex items-center gap-2 overflow-hidden rounded-xl border px-3 py-2.5 transition-all duration-300 ${
 active
 ? "border-[#008B93] bg-[#06242C] text-white"
 : "border-dashed border-[#C7DFE0] bg-white text-[#7B979F]"
 }`}
 >
 {active && (
 <span
 aria-hidden
 className="pointer-events-none absolute inset-y-0 -left-8 w-8 bg-gradient-to-r from-transparent to-[#00E5DF]/20 skx-scanline"
 style={{ animationDuration: "2.6s" }}
 />
 )}
 <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10">
 {active ? (
 <PhoneCall className="h-3.5 w-3.5 text-[#00E5DF]" />
 ) : (
 <Plus className="h-3.5 w-3.5" />
 )}
 </span>
 <span className="relative min-w-0">
 <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70">
 Line {i + 1}
 </span>
 <span className="block truncate text-[11px] font-semibold">
 {active ? "On a call" : `Add ${formatINR(EXTRA_CHANNEL_MONTHLY)}`}
 </span>
 </span>
 {active && <span className="skx-blink ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5DF]" />}
 </div>
 );
 })}
 </div>

 <p className="mt-3 text-[11px] text-[#5D7B83]">
 Each channel works through roughly {DIALS_PER_CHANNEL_PER_HOUR} dials an hour, so {channels}{" "}
 {channels === 1 ? "channel runs" : "channels run"} {channels} call{channels === 1 ? "" : "s"} at once.
 </p>
 </div>

 {/* Estimate panel */}
 <div className="relative overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] p-5 text-white lg:col-span-5">
 <span
 aria-hidden
 className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.28),transparent_70%)] blur-2xl skx-pulse-glow"
 />

 <div className="relative space-y-3 text-sm">
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Business number (incl. 1 channel)</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums">
 {formatINR(numberCost)}
 </span>
 </div>
 <div className="flex items-center justify-between gap-3">
 <span className="text-[#A8C8CF]">Extra channels × {extraChannels}</span>
 <span className="shrink-0 font-mono font-semibold tabular-nums">
 {formatINR(channelCost)}
 </span>
 </div>
 <div className="flex items-center justify-between gap-3 border-t border-[#154A57] pt-3">
 <span className="text-[#C5DFE5]">Number + channels / month</span>
 <span className="shrink-0 font-mono font-bold tabular-nums text-[#5CF7F0]">
 {formatINR(monthly)}
 </span>
 </div>
 </div>

 <div className="relative mt-5 rounded-xl border border-[#1A5867] bg-[#0A323C] p-3.5">
 <p className="text-[11px] text-[#8FB7C0]">A contact list of</p>
 <div className="mt-1.5 flex flex-wrap gap-1.5">
 {LIST_SIZES.map((size) => (
 <button
 key={size}
 type="button"
 onClick={() => setListSize(size)}
 className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
 listSize === size
 ? "bg-[#00E5DF] text-[#06242C]"
 : "bg-[#0D414F] text-[#A7C8CF] hover:text-white"
 }`}
 >
 {size.toLocaleString("en-IN")}
 </button>
 ))}
 </div>
 <p className="mt-3 text-xs text-[#C5DFE5]">
 takes about{" "}
 <span className="font-display text-base font-extrabold text-white">{estLabel}</span> with{" "}
 {channels} {channels === 1 ? "channel" : "channels"}, ringing, no-answers and retries included.
 </p>
 </div>

 <p className="relative mt-3 text-[10.5px] leading-relaxed text-[#7FA5AE]">
 Talk time is billed separately per connected minute. Estimate measured on live campaigns; excl. GST.
 </p>
 </div>
 </div>
 </div>
 </Reveal>
 );
}
