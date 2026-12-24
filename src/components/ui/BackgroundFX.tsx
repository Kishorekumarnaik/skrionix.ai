"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/* Animated aurora blobs, soft moving gradient light */
/* ------------------------------------------------------------------ */
export function AuroraBlobs({
 className = "",
 intensity = 1,
}: {
 className?: string;
 intensity?: number;
}) {
 return (
 <div
 aria-hidden
 className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
 style={{ opacity: intensity }}
 >
 <div className="skx-blob absolute -left-24 -top-28 h-[26rem] w-[26rem] bg-[radial-gradient(circle_at_30%_30%,rgba(0,229,223,0.55),rgba(0,229,223,0)_68%)] blur-2xl skx-float" />
 <div className="skx-blob absolute right-[-10%] top-[6%] h-[30rem] w-[30rem] bg-[radial-gradient(circle_at_60%_40%,rgba(0,139,147,0.5),rgba(0,139,147,0)_70%)] blur-2xl skx-float-alt" />
 <div className="skx-blob absolute bottom-[-22%] left-[28%] h-[24rem] w-[24rem] bg-[radial-gradient(circle_at_50%_50%,rgba(7,94,104,0.42),rgba(7,94,104,0)_70%)] blur-2xl skx-float-slow" />
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Rotating light beams */
/* ------------------------------------------------------------------ */
export function LightBeams({ className = "" }: { className?: string }) {
 return (
 <div
 aria-hidden
 className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
 >
 <div className="skx-beam-rotate absolute left-1/2 top-1/2 h-[160vmax] w-[160vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.5]">
 <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(0,229,223,0.16)_26deg,transparent_58deg,transparent_150deg,rgba(0,139,147,0.13)_186deg,transparent_224deg,transparent_300deg,rgba(0,229,223,0.1)_330deg,transparent_360deg)]" />
 </div>
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Perspective grid floor (retro-futuristic depth) */
/* ------------------------------------------------------------------ */
export function GridFloor({
 className = "",
 dark = false,
}: {
 className?: string;
 dark?: boolean;
}) {
 return (
 <div
 aria-hidden
 className={`pointer-events-none absolute inset-x-0 bottom-0 h-[52%] overflow-hidden ${className}`}
 >
 <div
 className={`skx-perspective-grid absolute inset-x-[-40%] top-0 h-[220%] ${
 dark ? "opacity-30" : "opacity-45"
 }`}
 style={{
 backgroundImage: dark
 ? "linear-gradient(rgba(0,229,223,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,223,0.22) 1px, transparent 1px)"
 : undefined,
 }}
 />
 <div
 className={`absolute inset-0 ${
 dark
 ? "bg-gradient-to-t from-[#06242C] via-[#06242C]/70 to-transparent"
 : "bg-gradient-to-t from-white via-white/80 to-transparent"
 }`}
 />
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Canvas particle network */
/* ------------------------------------------------------------------ */
export function ParticleField({
 className = "",
 count = 46,
 color = "0, 139, 147",
 linkColor = "0, 229, 223",
}: {
 className?: string;
 count?: number;
 color?: string;
 linkColor?: string;
}) {
 const canvasRef = useRef<HTMLCanvasElement | null>(null);

 useEffect(() => {
 const canvas = canvasRef.current;
 if (!canvas) return;
 const ctx = canvas.getContext("2d");
 if (!ctx) return;

 const reduce =
 typeof window !== "undefined" &&
 window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

 let raf = 0;
 let width = 0;
 let height = 0;
 const dpr = Math.min(window.devicePixelRatio || 1, 2);

 type P = { x: number; y: number; vx: number; vy: number; r: number };
 let points: P[] = [];

 function resize() {
 if (!canvas) return;
 const rect = canvas.getBoundingClientRect();
 width = rect.width;
 height = rect.height;
 canvas.width = Math.floor(width * dpr);
 canvas.height = Math.floor(height * dpr);
 ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
 points = Array.from({ length: count }, () => ({
 x: Math.random() * width,
 y: Math.random() * height,
 vx: (Math.random() - 0.5) * 0.32,
 vy: (Math.random() - 0.5) * 0.32,
 r: Math.random() * 1.7 + 0.6,
 }));
 }

 function draw() {
 if (!ctx) return;
 ctx.clearRect(0, 0, width, height);

 for (const p of points) {
 p.x += p.vx;
 p.y += p.vy;
 if (p.x < -10) p.x = width + 10;
 if (p.x > width + 10) p.x = -10;
 if (p.y < -10) p.y = height + 10;
 if (p.y > height + 10) p.y = -10;
 }

 for (let i = 0; i < points.length; i++) {
 for (let j = i + 1; j < points.length; j++) {
 const a = points[i];
 const b = points[j];
 const dx = a.x - b.x;
 const dy = a.y - b.y;
 const dist = Math.hypot(dx, dy);
 if (dist < 128) {
 ctx.strokeStyle = `rgba(${linkColor}, ${(1 - dist / 128) * 0.3})`;
 ctx.lineWidth = 0.7;
 ctx.beginPath();
 ctx.moveTo(a.x, a.y);
 ctx.lineTo(b.x, b.y);
 ctx.stroke();
 }
 }
 }

 for (const p of points) {
 ctx.fillStyle = `rgba(${color}, 0.55)`;
 ctx.beginPath();
 ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
 ctx.fill();
 }

 if (!reduce) raf = requestAnimationFrame(draw);
 }

 resize();
 draw();

 const onResize = () => {
 resize();
 if (reduce) draw();
 };
 window.addEventListener("resize", onResize);

 return () => {
 cancelAnimationFrame(raf);
 window.removeEventListener("resize", onResize);
 };
 }, [count, color, linkColor]);

 return (
 <canvas
 ref={canvasRef}
 aria-hidden
 className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
 />
 );
}

/* ------------------------------------------------------------------ */
/* Orbiting rings (SVG) */
/* ------------------------------------------------------------------ */
export function OrbitRings({
 className = "",
 size = 420,
}: {
 className?: string;
 size?: number;
}) {
 return (
 <div
 aria-hidden
 className={`pointer-events-none absolute ${className}`}
 style={{ width: size, height: size }}
 >
 <svg viewBox="0 0 400 400" className="h-full w-full">
 <defs>
 <linearGradient id="orbit-grad" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0%" stopColor="#00E5DF" stopOpacity="0.75" />
 <stop offset="100%" stopColor="#008B93" stopOpacity="0.15" />
 </linearGradient>
 </defs>
 <circle
 cx="200"
 cy="200"
 r="196"
 fill="none"
 stroke="url(#orbit-grad)"
 strokeWidth="1"
 className="skx-spin-slow"
 style={{ transformOrigin: "200px 200px" }}
 strokeDasharray="6 14"
 />
 <circle
 cx="200"
 cy="200"
 r="150"
 fill="none"
 stroke="url(#orbit-grad)"
 strokeWidth="1"
 className="skx-spin-rev"
 style={{ transformOrigin: "200px 200px" }}
 strokeDasharray="2 10"
 />
 <circle
 cx="200"
 cy="200"
 r="104"
 fill="none"
 stroke="rgba(0,139,147,0.35)"
 strokeWidth="1"
 className="skx-spin-slow"
 style={{ transformOrigin: "200px 200px" }}
 />
 <g className="skx-spin-slow" style={{ transformOrigin: "200px 200px" }}>
 <circle cx="396" cy="200" r="4" fill="#00E5DF" className="skx-pulse-glow" />
 </g>
 <g className="skx-spin-rev" style={{ transformOrigin: "200px 200px" }}>
 <circle cx="50" cy="200" r="3" fill="#00C2B8" />
 </g>
 </svg>
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Floating glass shards (3D-ish parallax cards) */
/* ------------------------------------------------------------------ */
export function FloatingShards({ className = "" }: { className?: string }) {
 const shards = [
 { top: "12%", left: "6%", size: 46, delay: "0s", rot: "12deg", dur: "9s" },
 { top: "62%", left: "12%", size: 30, delay: "1.2s", rot: "-18deg", dur: "11s" },
 { top: "22%", left: "86%", size: 54, delay: "0.6s", rot: "24deg", dur: "10s" },
 { top: "70%", left: "80%", size: 34, delay: "2s", rot: "-8deg", dur: "12s" },
 ];

 return (
 <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
 {shards.map((s, i) => (
 <span
 key={i}
 className="absolute rounded-xl border border-[#00E5DF]/35 bg-gradient-to-br from-[#00E5DF]/18 to-[#008B93]/8 backdrop-blur-sm"
 style={{
 top: s.top,
 left: s.left,
 width: s.size,
 height: s.size,
 transform: `rotate(${s.rot})`,
 animation: `skxFloat ${s.dur} ease-in-out ${s.delay} infinite`,
 }}
 />
 ))}
 </div>
 );
}

/* ------------------------------------------------------------------ */
/* Rising bubbles */
/* ------------------------------------------------------------------ */
export function RisingBubbles({
 className = "",
 dark = false,
}: {
 className?: string;
 dark?: boolean;
}) {
 const bubbles = Array.from({ length: 14 }, (_, i) => ({
 left: `${(i * 7.3 + 4) % 96}%`,
 size: 4 + ((i * 5) % 12),
 delay: `${(i * 0.62) % 6}s`,
 dur: `${7 + ((i * 3) % 7)}s`,
 }));

 return (
 <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
 {bubbles.map((b, i) => (
 <span
 key={i}
 className={`skx-rise-fade absolute bottom-0 rounded-full ${
 dark ? "bg-[#00E5DF]/45" : "bg-[#008B93]/30"
 }`}
 style={{
 left: b.left,
 width: b.size,
 height: b.size,
 animationDelay: b.delay,
 animationDuration: b.dur,
 }}
 />
 ))}
 </div>
 );
}
