import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Mail,
  UserRound,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AuroraBlobs, ParticleField } from "@/components/ui/BackgroundFX";
import { Reveal } from "@/components/ui/Reveal";
import {
  IconBolt,
  IconChart,
  IconGlobeOrbit,
  IconNeural,
  IconRocket,
} from "@/components/ui/SkxIcons";
import {
  BLOG_POSTS,
  formatDate,
  getAdjacentPosts,
  getPostBySlug,
  type BlogCategory,
} from "@/data/blog";
import { CONTACT_EMAIL, SIGNUP_URL } from "@/lib/constants";

const CATEGORY_ICON: Record<
  BlogCategory,
  ComponentType<{ size?: number; className?: string }>
> = {
  Startups: IconRocket,
  Features: IconNeural,
  Company: IconGlobeOrbit,
  Pricing: IconChart,
};

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: `${post.title} | Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(slug);
  const CategoryIcon = CATEGORY_ICON[post.category] ?? IconNeural;
  const related = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug && item.category === post.category
  ).slice(0, 3);
  const morePosts =
    related.length > 0
      ? related
      : BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Article header */}
        <section className="relative overflow-hidden skx-hero-mesh border-b border-[#E2EFEF] py-12 sm:py-16">
          <AuroraBlobs intensity={0.6} />
          <ParticleField count={20} className="opacity-45" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal variant="fade">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Link href="/blog" className="font-semibold text-[#54727A] hover:text-[#00757C]">
                  Blog
                </Link>
                <span className="text-[#8AA6AD]">/</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F7] px-2.5 py-0.5 font-bold uppercase tracking-wider text-[#007078]">
                  <CategoryIcon size={13} />
                  {post.category}
                </span>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="mt-4 font-display text-[28px] font-extrabold leading-tight tracking-tight text-[#06242C] sm:text-4xl lg:text-[44px]">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-4 text-[15px] leading-relaxed text-[#426068] sm:text-lg">
                {post.excerpt}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#5B7A82]">
                <span className="inline-flex items-center gap-1.5">
                  <UserRound className="h-3.5 w-3.5 text-[#008B93]" />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-[#008B93]" />
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#008B93]" />
                  {post.readTime}
                </span>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#DCEBEB] bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-[#4F6D75]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Article body */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              {post.sections.map((section) => (
                <Reveal key={section.id} id={section.id}>
                  <section id={section.id} className="scroll-mt-24 space-y-4">
                    <h2 className="font-display text-[22px] font-extrabold leading-snug tracking-tight text-[#06242C] sm:text-2xl">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx} className="text-[15px] leading-relaxed text-[#35535B]">
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-2.5 pl-1 text-[14.5px] text-[#2F4D55]">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#008B93]" />
                            <span className="leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.callout && (
                      <div className="flex items-start gap-3 rounded-xl border border-[#9AD8DA] bg-[#ECF9F9] p-4 text-sm text-[#063A42]">
                        <IconBolt size={18} className="mt-0.5 shrink-0 text-[#008B93]" />
                        <div>
                          <p className="font-display text-sm font-bold">{section.callout.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed opacity-90">
                            {section.callout.body}
                          </p>
                        </div>
                      </div>
                    )}
                  </section>
                </Reveal>
              ))}
            </div>

            {/* Share / mail */}
            <Reveal className="mt-12">
              <div className="flex flex-col gap-3 rounded-2xl border border-[#D4E7E8] bg-[#F8FCFC] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-[#06242C]">
                    Questions about this article?
                  </h3>
                  <p className="mt-1 text-xs text-[#4F6D75]">
                    Mail us and an engineer will reply, usually within 2 business hours.
                  </p>
                </div>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Re: ${post.title}`)}`}
                  className="skx-gradient-bg group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Mail className="h-4 w-4" />
                  Mail the team
                </a>
              </div>
            </Reveal>

            {/* Prev / next */}
            <Reveal className="mt-8">
              <div className="grid gap-4 border-t border-[#E3F0F0] pt-8 sm:grid-cols-2">
                {prev ? (
                  <Link
                    href={`/blog/${prev.slug}`}
                    className="skx-card-lift group rounded-2xl border border-[#DCEBEB] bg-white p-4 hover:border-[#008B93]"
                  >
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#5B7A82]">
                      <ArrowLeft className="h-3 w-3" /> Previous
                    </span>
                    <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-[#06242C] group-hover:text-[#00737A]">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {next ? (
                  <Link
                    href={`/blog/${next.slug}`}
                    className="skx-card-lift group rounded-2xl border border-[#DCEBEB] bg-white p-4 text-right hover:border-[#008B93]"
                  >
                    <span className="inline-flex items-center justify-end gap-1 text-[11px] font-bold uppercase tracking-wider text-[#5B7A82]">
                      Next <ArrowRight className="h-3 w-3" />
                    </span>
                    <p className="mt-1 line-clamp-2 font-display text-sm font-bold text-[#06242C] group-hover:text-[#00737A]">
                      {next.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Related */}
        <section className="border-t border-[#E5F2F2] bg-[#F8FCFC] py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-2xl font-extrabold text-[#06242C]">Keep reading</h2>
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#00757C] hover:text-[#06242C]"
                >
                  All articles
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((item, idx) => {
                const Icon = CATEGORY_ICON[item.category] ?? IconNeural;
                return (
                  <Reveal key={item.slug} delay={idx * 80}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="skx-card-lift group flex h-full flex-col rounded-2xl border border-[#D4E7E8] bg-white p-5 hover:border-[#008B93]"
                    >
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E6F7F7] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#007078]">
                        <Icon size={13} />
                        {item.category}
                      </span>
                      <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-[#06242C] group-hover:text-[#00737A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4F6D75]">
                        {item.excerpt}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 border-t border-[#E8F3F3] pt-3 text-[11px] font-semibold text-[#00757C]">
                        Read article
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-10">
              <div className="relative overflow-hidden rounded-2xl border border-[#144B58] bg-[#06242C] p-6 text-white sm:p-8">
                <span
                  aria-hidden
                  className="skx-pulse-glow pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.3),transparent_70%)] blur-2xl"
                />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                      Try it on a real phone call
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A9C9D0]">
                      Start free with no card and no setup fee. Standard voices ₹7 per minute, HD voices ₹9 per
                      minute, billed on connected talk time only.
                    </p>
                  </div>
                  <a
                    href={SIGNUP_URL}
                    className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#00E5DF] px-6 py-3 text-sm font-bold text-[#06242C] transition-colors hover:bg-[#5CF7F0]"
                  >
                    Start for free
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
