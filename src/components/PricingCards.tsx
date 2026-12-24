"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Mic } from "lucide-react";
import { PRICING_PLANS } from "@/lib/constants";

/** Counts up to the per-minute rate once the card scrolls into view. */
function AnimatedRate({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.textContent = String(value);
      return;
    }

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplay(value * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(display >= value ? 0 : 1)}
    </span>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
      {PRICING_PLANS.map((plan) => {
        const isDark = Boolean(plan.dark);
        const isHighlighted = Boolean(plan.highlighted);

        return (
          <div
            key={plan.id}
            className={`skx-card-lift group relative flex flex-col overflow-hidden rounded-3xl p-8 text-center ${
              isDark
                ? "border border-[#124B58] bg-[#06242C] text-white shadow-xl shadow-[#06242C]/18"
                : isHighlighted
                  ? "border-2 border-[#008B93] bg-white text-[#06242C] shadow-xl shadow-[#008B93]/12"
                  : "border border-[#D4E7E8] bg-white text-[#06242C] shadow-sm"
            }`}
          >
            {/* animated top accent */}
            <span
              aria-hidden
              className={`absolute inset-x-0 top-0 h-[3px] ${
                isDark
                  ? "bg-gradient-to-r from-transparent via-[#00E5DF] to-transparent"
                  : "bg-gradient-to-r from-transparent via-[#008B93] to-transparent"
              } opacity-70`}
            />
            {/* moving sheen */}
            <span
              aria-hidden
              className={`pointer-events-none absolute inset-0 skx-shimmer opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${
                isDark ? "mix-blend-screen" : ""
              }`}
            />

            <div className="relative flex items-center justify-center">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                  isHighlighted
                    ? "bg-gradient-to-r from-[#00C8C2] to-[#008B93] text-white shadow-sm"
                    : isDark
                      ? "border border-[#00E5DF]/30 bg-[#00E5DF]/12 text-[#5CF7F0]"
                      : "bg-[#ECF7F7] text-[#00747B]"
                }`}
              >
                <Mic className="h-3 w-3" />
                {plan.badge}
              </span>
            </div>

            <h3
              className={`relative mt-5 font-display text-2xl font-extrabold tracking-tight ${
                isDark ? "text-white" : "text-[#06242C]"
              }`}
            >
              {plan.name}
            </h3>

            <p
              className={`relative mt-1.5 text-xs font-medium ${
                isDark ? "text-[#8FB7C0]" : "text-[#58767E]"
              }`}
            >
              {plan.rateAppliesTo}
            </p>

            {/* The plan = price per minute. Nothing else. */}
            <div className="relative mt-6 flex items-end justify-center gap-2">
              {plan.numericRate !== null ? (
                <>
                  <span className="mb-1.5 font-display text-2xl font-extrabold text-[#008B93]">₹</span>
                  <span
                    className={`font-display text-[58px] font-extrabold leading-none tracking-tighter sm:text-[76px] ${
                      isHighlighted ? "skx-gradient-text" : isDark ? "text-white" : "text-[#06242C]"
                    }`}
                  >
                    <AnimatedRate value={plan.numericRate} />
                  </span>
                  <span
                    className={`mb-2 font-display text-xl font-bold ${
                      isDark ? "text-[#8FB7C0]" : "text-[#54727A]"
                    }`}
                  >
                    {plan.unitLabel}
                  </span>
                </>
              ) : (
                <span
                  className={`font-display text-5xl font-extrabold leading-none tracking-tight ${
                    isDark ? "skx-gradient-text-light" : "text-[#06242C]"
                  }`}
                >
                  {plan.priceLabel}
                </span>
              )}
            </div>

            <p
              className={`relative mt-3 text-xs font-medium ${
                isDark ? "text-[#7FA5AE]" : "text-[#64828A]"
              }`}
            >
              {plan.numericRate !== null
                ? "per connected minute"
                : "per minute · quoted on volume"}
            </p>

            <div className="relative mt-8">
              {plan.externalCta ? (
                <a
                  href={plan.ctaHref}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                    isHighlighted
                      ? "skx-gradient-bg text-white shadow-md shadow-[#008B93]/25 hover:shadow-lg"
                      : "border border-[#008B93] bg-[#F2FAFA] text-[#006F76] hover:bg-[#008B93] hover:text-white"
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={plan.ctaHref}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-5 py-3 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
                >
                  {plan.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
