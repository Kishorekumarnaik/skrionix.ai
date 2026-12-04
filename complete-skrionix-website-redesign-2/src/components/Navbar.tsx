"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, UserRound, X } from "lucide-react";
import { LOGIN_URL, NAV_ITEMS, SIGNUP_URL } from "@/lib/constants";
import { SkrionixLogo } from "./SkrionixLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-500 ${
        scrolled
          ? "border-[#D6E9EA] bg-white/86 shadow-[0_10px_40px_-24px_rgba(6,36,44,0.5)] backdrop-blur-xl"
          : "border-transparent bg-white/70 backdrop-blur-md"
      }`}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00E5DF] to-transparent opacity-70"
      />

      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <SkrionixLogo
            variant="light"
            href="/"
            priority
            className="h-[20px] w-auto sm:h-[24px]"
          />

          {/* SKRIONIX AI is an initiative of THE KGV GROUP */}
          <span className="hidden shrink-0 items-center gap-2.5 border-l border-[#D8EAEA] pl-3 xl:flex">
            <span className="leading-tight">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.14em] text-[#6B8890]">
                An initiative of
              </span>
              <span className="block font-display text-[11px] font-extrabold uppercase tracking-wide text-[#06242C]">
                The KGV Group
              </span>
            </span>
          </span>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/docs"
                ? pathname.startsWith("/docs")
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative shrink-0 whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[#EAF7F7] text-[#00737A]"
                    : "text-[#325159] hover:bg-[#F3FAFA] hover:text-[#06242C]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#008B93] to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Auth: login icon + signup CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={LOGIN_URL}
            aria-label="Log in to Skrionix AI"
            title="Log in"
            className="group inline-flex items-center gap-1.5 rounded-lg border border-[#CFE3E4] bg-white/80 px-2.5 py-2 text-[#06242C] transition-all hover:border-[#008B93] hover:text-[#00737A] hover:shadow-sm"
          >
            <UserRound className="h-[18px] w-[18px] text-[#008B93] transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden text-[13px] font-semibold xl:inline">Log in</span>
          </a>

          <a
            href={SIGNUP_URL}
            className="skx-gradient-bg group hidden items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-[13.5px] font-semibold text-white shadow-sm shadow-[#008B93]/20 transition-all hover:shadow-md hover:shadow-[#008B93]/30 sm:inline-flex"
          >
            Start for free
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#D5E8E9] bg-white/80 p-2 text-[#06242C] transition-colors hover:bg-[#F2FAFA] xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-[#E2EFEF] bg-white transition-[max-height,opacity] duration-500 xl:hidden ${
          mobileOpen ? "max-h-[620px] border-t opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 pt-3">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/docs"
                  ? pathname.startsWith("/docs")
                  : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                    active
                      ? "bg-[#EAF7F7] text-[#00737A]"
                      : "text-[#29454C] hover:bg-[#F4FAFA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#E6F2F2] pt-4">
            <a
              href={LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-[#CFE3E4] px-4 py-2.5 text-sm font-semibold text-[#06242C] hover:bg-[#F3FAFA]"
            >
              <UserRound className="h-4 w-4 text-[#008B93]" />
              Log in
            </a>
            <a
              href={SIGNUP_URL}
              onClick={() => setMobileOpen(false)}
              className="skx-gradient-bg flex items-center justify-center gap-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-white"
            >
              Start for free
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-4 text-center text-[11px] leading-relaxed text-[#6B8890]">
            SKRIONIX AI is an initiative of{" "}
            <span className="font-semibold text-[#06242C]">
              THE KGV GROUP (Krish Global Ventures)
            </span>
          </p>
        </div>
      </div>
    </header>
  );
}
