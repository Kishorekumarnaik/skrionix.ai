import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, OrbitRings, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconWaveform } from "@/components/ui/SkxIcons";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-24 skx-hero-mesh">
        <AuroraBlobs intensity={0.7} />
        <ParticleField count={24} className="opacity-50" />
        <OrbitRings className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-50" size={560} />
        <Reveal variant="zoom">
          <div className="relative max-w-md text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#06242C]">
              <IconWaveform size={28} />
            </span>
            <p className="mt-5 font-mono text-sm font-bold text-[#008B93]">ERROR 404</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold text-[#06242C]">Page not found</h1>
            <p className="mt-3 text-sm text-[#4B6870]">
              The page you requested doesn&apos;t exist or moved during the Skrionix AI redesign.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="skx-gradient-bg group inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                Back to Home
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBE2E3] bg-white px-5 py-2.5 text-sm font-semibold text-[#06242C] transition-colors hover:border-[#008B93]"
              >
                <BookOpen className="h-4 w-4 text-[#008B93]" />
                Browse Docs
              </Link>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
