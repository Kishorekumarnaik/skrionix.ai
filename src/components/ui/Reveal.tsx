"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type RevealVariant =
 | "up"
 | "left"
 | "right"
 | "scale"
 | "zoom"
 | "flip"
 | "fade";

interface RevealProps {
 children: ReactNode;
 variant?: RevealVariant;
 delay?: number;
 className?: string;
 as?: ElementType;
 threshold?: number;
 once?: boolean;
 id?: string;
}

/**
 * Scroll-triggered reveal. Elements start hidden/blurred and animate in
 * the moment they enter the viewport (IntersectionObserver, no library).
 */
export function Reveal({
 children,
 variant = "up",
 delay = 0,
 className = "",
 as,
 threshold = 0.12,
 once = true,
 id,
}: RevealProps) {
 const Tag = (as ?? "div") as ElementType;
 const ref = useRef<HTMLElement | null>(null);
 const [visible, setVisible] = useState(false);

 useEffect(() => {
 const el = ref.current;
 if (!el) return;

 if (typeof IntersectionObserver === "undefined") {
 // Extremely old environments: reveal immediately via the DOM.
 el.classList.add("is-visible");
 return;
 }

 const observer = new IntersectionObserver(
 (entries) => {
 for (const entry of entries) {
 if (entry.isIntersecting) {
 setVisible(true);
 if (once) observer.unobserve(entry.target);
 } else if (!once) {
 setVisible(false);
 }
 }
 },
 { threshold, rootMargin: "0px 0px -6% 0px" }
 );

 observer.observe(el);
 return () => observer.disconnect();
 }, [once, threshold]);

 return (
 <Tag
 id={id}
 ref={ref as never}
 data-reveal={variant}
 className={`${className} ${visible ? "is-visible" : ""}`.trim()}
 style={{ ["--reveal-delay" as string]: `${delay}ms` }}
 >
 {children}
 </Tag>
 );
}

/** Stagger helper, renders children with incremental delays. */
export function RevealStagger({
 children,
 step = 90,
 variant = "up",
 className = "",
}: {
 children: ReactNode[];
 step?: number;
 variant?: RevealVariant;
 className?: string;
}) {
 return (
 <>
 {children.map((child, idx) => (
 <Reveal
 key={idx}
 variant={variant}
 delay={idx * step}
 className={className}
 >
 {child}
 </Reveal>
 ))}
 </>
 );
}
