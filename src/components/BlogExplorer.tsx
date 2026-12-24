"use client";

import { useState, type ComponentType } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, UserRound } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  formatDate,
  type BlogCategory,
  type BlogPost,
} from "@/data/blog";
import { Reveal } from "./ui/Reveal";
import {
  IconBolt,
  IconChart,
  IconGlobeOrbit,
  IconLayers,
  IconNeural,
  IconRocket,
  IconServer,
} from "./ui/SkxIcons";

const CATEGORY_ICON: Record<
  BlogCategory,
  ComponentType<{ size?: number; className?: string }>
> = {
  Startups: IconRocket,
  Features: IconNeural,
  Company: IconGlobeOrbit,
  Pricing: IconChart,
};

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const Icon = CATEGORY_ICON[post.category] ?? IconLayers;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`skx-card-lift group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-500 hover:shadow-lg ${
        featured
          ? "border-[#008B93] shadow-md shadow-[#008B93]/10 lg:flex-row"
          : "border-[#D4E7E8] hover:border-[#008B93]"
      }`}
    >
      {/* cover band */}
      <div
        className={`relative shrink-0 overflow-hidden ${
          featured ? "w-full lg:w-[42%]" : "w-full"
        }`}
      >
        <div className="relative flex h-full min-h-[120px] w-full items-center justify-center overflow-hidden bg-[#06242C] lg:min-h-[220px]">
          <span
            aria-hidden
            className="skx-pulse-glow pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(0,229,223,0.35),transparent_70%)] blur-2xl"
          />
          <Icon size={featured ? 64 : 40} className="relative" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F7F7] px-2.5 py-0.5 font-bold uppercase tracking-wider text-[#007078]">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#64828A]">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
          <span className="text-[#64828A]">{formatDate(post.date)}</span>
        </div>

        <h3
          className={`mt-3 font-display font-extrabold tracking-tight text-[#06242C] transition-colors group-hover:text-[#00737A] ${
            featured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {post.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4B6870]">
          {post.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#DCEBEB] bg-[#F6FBFB] px-2 py-0.5 text-[10px] font-semibold text-[#4F6D75]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E8F3F3] pt-4">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-[#54727A]">
            <UserRound className="h-3.5 w-3.5 shrink-0 text-[#008B93]" />
            <span className="truncate">{post.author}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#00757C] transition-transform duration-300 group-hover:translate-x-0.5">
            Read
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BlogExplorer() {
  const [category, setCategory] = useState<"All" | BlogCategory>("All");

  const featured = BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];
  const posts =
    category === "All"
      ? BLOG_POSTS.filter((post) => post.slug !== featured.slug)
      : BLOG_POSTS.filter((post) => post.category === category);

  const showFeatured = category === "All";

  return (
    <div>
      {/* Category filter */}
      <Reveal>
        <div className="skx-scroll -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {(["All", ...BLOG_CATEGORIES] as const).map((item) => {
            const active = category === item;
            const Icon = item === "All" ? IconServer : CATEGORY_ICON[item as BlogCategory];
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item as typeof category)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[#06242C] text-[#5CF7F0] shadow-md shadow-[#06242C]/25"
                    : "border border-[#D2E6E7] bg-white text-[#39575F] hover:border-[#008B93] hover:text-[#06242C]"
                }`}
              >
                <Icon size={16} />
                {item}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Featured post */}
      {showFeatured && (
        <Reveal className="mt-8" variant="scale">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#008B93]">
            <IconBolt size={15} />
            Latest
          </div>
          <PostCard post={featured} featured />
        </Reveal>
      )}

      {/* Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, idx) => (
          <Reveal key={post.slug} delay={(idx % 3) * 80}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-[#C7DFE0] bg-white p-10 text-center text-sm text-[#58767E]">
          No posts in this category yet.
        </div>
      )}

      <Reveal className="mt-10">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#D4E7E8] bg-[#F6FBFB] p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="font-display text-base font-bold text-[#06242C]">
              Want the next article in your inbox?
            </h3>
            <p className="mt-1 text-xs text-[#4F6D75]">
              Product updates and voice model releases, a few times a quarter. Use the newsletter box in the
              footer.
            </p>
          </div>
          <Link
            href="/startups"
            className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#CBE2E3] bg-white px-4 py-2.5 text-sm font-semibold text-[#06242C] transition-colors hover:border-[#008B93] hover:text-[#00737A]"
          >
            See supported startups
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
