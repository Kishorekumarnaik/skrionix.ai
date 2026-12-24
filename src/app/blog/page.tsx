import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { BlogExplorer } from "@/components/BlogExplorer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import { IconNeural, IconRocket } from "@/components/ui/SkxIcons";

export const metadata: Metadata = {
  title: "Blog | Startups, Features & Company News",
  description:
    "News and deep dives from Skrionix AI and The KGV Group: supported startups, voice AI features, pricing explainers and engineering notes.",
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-14 sm:py-20">
          <AuroraBlobs intensity={0.75} />
          <ParticleField count={26} className="opacity-50" />
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal variant="fade">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE6E6] bg-white px-3.5 py-1 text-xs font-semibold text-[#007078]">
                <IconNeural size={15} />
                Blog
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 font-display text-[32px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-5xl">
                Startups, features and{" "}
                <span className="skx-gradient-text">everything we learn shipping voice AI.</span>
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#426068] sm:text-lg">
                Deep dives on Skrionix AI features, plain English explainers on pricing and channels, and updates
                from The KGV Group portfolio including Alpha Auron and Heroic Kart.
              </p>
            </Reveal>
            <Reveal delay={210}>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D4E7E8] bg-white/80 px-3.5 py-1.5 text-[11px] font-medium text-[#35535B] backdrop-blur">
                <IconRocket size={14} />
                An initiative of The KGV Group (Krish Global Ventures)
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#F8FCFC] py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BlogExplorer />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
