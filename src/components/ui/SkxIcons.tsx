"use client";

import { useId } from "react";

type IconProps = { className?: string; size?: number };

function useGradient(stops: [string, string] = ["#00E5DF", "#008B93"]) {
 const raw = useId().replace(/:/g, "");
 const id = `skxg-${raw}`;
 const defs = (
 <defs>
 <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
 <stop offset="0%" stopColor={stops[0]} />
 <stop offset="100%" stopColor={stops[1]} />
 </linearGradient>
 </defs>
 );
 return { id, defs };
}

/* Neural network, pulsing nodes with travelling signal */
export function IconNeural({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M12 14 L24 24 L12 34 M36 14 L24 24 L36 34 M24 24 L24 8 M24 24 L24 40" stroke={`url(#${id})`} strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
 {[
 [12, 14], [12, 34], [36, 14], [36, 34], [24, 8], [24, 40], [24, 24],
 ].map(([cx, cy], i) => (
 <circle key={i} cx={cx} cy={cy} r={i === 6 ? 4.4 : 3} fill="#06242C" stroke={`url(#${id})`} strokeWidth="1.6" className="skx-pulse-glow" style={{ animationDelay: `${i * 0.22}s` }} />
 ))}
 <circle cx="24" cy="24" r="2" fill={`url(#${id})`} className="skx-blink" />
 </svg>
 );
}

/* Live waveform, animated equaliser bars */
export function IconWaveform({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 const bars = [10, 18, 26, 34, 22, 30, 16, 24, 12];
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 {bars.map((h, i) => (
 <rect
 key={i}
 x={6 + i * 4.2}
 y={24 - h / 2}
 width="2.6"
 height={h}
 rx="1.3"
 fill={`url(#${id})`}
 className="skx-wave-bar"
 style={{ animationDelay: `${i * 0.09}s` }}
 />
 ))}
 </svg>
 );
}

/* Orb, gradient sphere with orbiting satellites */
export function IconOrb({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient(["#5CF7F0", "#075E68"]);
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <circle cx="24" cy="24" r="11" fill={`url(#${id})`} opacity="0.9" />
 <circle cx="24" cy="24" r="11" fill="none" stroke={`url(#${id})`} strokeWidth="1" opacity="0.5" />
 <ellipse cx="24" cy="24" rx="19" ry="8" stroke={`url(#${id})`} strokeWidth="1.2" opacity="0.7" transform="rotate(-24 24 24)" />
 <g className="skx-spin-slow" style={{ transformOrigin: "24px 24px" }}>
 <circle cx="43" cy="24" r="2.6" fill="#00E5DF" />
 <circle cx="5" cy="24" r="1.8" fill="#00C2B8" />
 </g>
 <circle cx="20" cy="20" r="3" fill="#ffffff" opacity="0.55" />
 </svg>
 );
}

/* Layers / stack, floating 3D planes */
export function IconLayers({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 {[0, 1, 2].map((i) => (
 <g key={i} className="skx-float" style={{ animationDelay: `${i * 0.5}s`, animationDuration: `${5 + i}s` }}>
 <path
 d={`M24 ${10 + i * 9} L40 ${18 + i * 9} L24 ${26 + i * 9} L8 ${18 + i * 9} Z`}
 fill={`url(#${id})`}
 opacity={0.25 + i * 0.28}
 stroke={`url(#${id})`}
 strokeWidth="1.2"
 />
 </g>
 ))}
 </svg>
 );
}

/* Radar sweep */
export function IconRadar({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <circle cx="24" cy="24" r="18" stroke={`url(#${id})`} strokeWidth="1.2" opacity="0.5" />
 <circle cx="24" cy="24" r="12" stroke={`url(#${id})`} strokeWidth="1" opacity="0.4" />
 <circle cx="24" cy="24" r="6" stroke={`url(#${id})`} strokeWidth="1" opacity="0.4" />
 <g className="skx-spin-slow" style={{ transformOrigin: "24px 24px", animationDuration: "3.4s" }}>
 <path d="M24 24 L24 6 A18 18 0 0 1 38 13 Z" fill={`url(#${id})`} opacity="0.45" />
 <line x1="24" y1="24" x2="24" y2="6" stroke="#00E5DF" strokeWidth="1.6" />
 </g>
 <circle cx="33" cy="16" r="2.4" fill="#00E5DF" className="skx-blink" />
 </svg>
 );
}

/* Chip / circuit */
export function IconChip({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <rect x="14" y="14" width="20" height="20" rx="5" stroke={`url(#${id})`} strokeWidth="1.6" fill="#06242C" />
 <rect x="20" y="20" width="8" height="8" rx="2" fill={`url(#${id})`} className="skx-pulse-glow" />
 {[0, 1, 2].map((i) => (
 <g key={i} stroke={`url(#${id})`} strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
 <line x1={19 + i * 5} y1="14" x2={19 + i * 5} y2="7" className="skx-blink" style={{ animationDelay: `${i * 0.3}s` }} />
 <line x1={19 + i * 5} y1="34" x2={19 + i * 5} y2="41" />
 <line x1="14" y1={19 + i * 5} x2="7" y2={19 + i * 5} />
 <line x1="34" y1={19 + i * 5} x2="41" y2={19 + i * 5} />
 </g>
 ))}
 </svg>
 );
}

/* Phone with sound rings */
export function IconPhoneWave({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <rect x="15" y="6" width="18" height="34" rx="5" stroke={`url(#${id})`} strokeWidth="1.8" fill="#06242C" />
 <circle cx="24" cy="34" r="1.6" fill={`url(#${id})`} />
 {[8, 13, 18].map((r, i) => (
 <circle
 key={r}
 cx="38"
 cy="20"
 r={r}
 stroke={`url(#${id})`}
 strokeWidth="1.2"
 fill="none"
 className="skx-pulse-glow"
 style={{ animationDelay: `${i * 0.35}s` }}
 opacity={0.6 - i * 0.15}
 />
 ))}
 </svg>
 );
}

/* Shield with pulse core */
export function IconShieldPulse({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M24 5 L40 11 V23 C40 32 33 39.5 24 43 C15 39.5 8 32 8 23 V11 Z" stroke={`url(#${id})`} strokeWidth="1.8" fill="#06242C" />
 <path d="M17 24 L22.5 29.5 L32 19" stroke={`url(#${id})`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="skx-draw-line" />
 <circle cx="24" cy="24" r="13" stroke={`url(#${id})`} strokeWidth="1" fill="none" className="skx-pulse-glow" opacity="0.5" />
 </svg>
 );
}

/* Globe with orbit */
export function IconGlobeOrbit({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <circle cx="24" cy="24" r="14" stroke={`url(#${id})`} strokeWidth="1.6" fill="#06242C" />
 <ellipse cx="24" cy="24" rx="6" ry="14" stroke={`url(#${id})`} strokeWidth="1" opacity="0.7" />
 <line x1="10" y1="24" x2="38" y2="24" stroke={`url(#${id})`} strokeWidth="1" opacity="0.7" />
 <line x1="12" y1="17" x2="36" y2="17" stroke={`url(#${id})`} strokeWidth="1" opacity="0.5" />
 <line x1="12" y1="31" x2="36" y2="31" stroke={`url(#${id})`} strokeWidth="1" opacity="0.5" />
 <ellipse cx="24" cy="24" rx="21" ry="8" stroke="#00E5DF" strokeWidth="1" opacity="0.6" transform="rotate(-28 24 24)" />
 <circle cx="42" cy="14" r="2.4" fill="#00E5DF" className="skx-blink" />
 </svg>
 );
}

/* Bolt / speed */
export function IconBolt({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient(["#7CFAF4", "#00C2B8"]);
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M27 4 L11 27 H22 L19 44 L37 20 H25 Z" fill={`url(#${id})`} className="skx-pulse-glow" />
 <path d="M27 4 L11 27 H22 L19 44 L37 20 H25 Z" stroke="#06242C" strokeWidth="1" opacity="0.25" />
 </svg>
 );
}

/* Rocket / launch */
export function IconRocket({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <g className="skx-float" style={{ animationDuration: "4.5s" }}>
 <path d="M24 5 C31 12 33 22 30 31 H18 C15 22 17 12 24 5 Z" stroke={`url(#${id})`} strokeWidth="1.8" fill="#06242C" />
 <circle cx="24" cy="19" r="3.4" stroke={`url(#${id})`} strokeWidth="1.4" fill="#00E5DF" opacity="0.75" />
 <path d="M18 27 L11 33 L17 34 M30 27 L37 33 L31 34" stroke={`url(#${id})`} strokeWidth="1.6" strokeLinejoin="round" />
 </g>
 <path d="M21 35 L24 43 L27 35" fill={`url(#${id})`} className="skx-blink" />
 </svg>
 );
}

/* Sparkle / AI magic */
export function IconSpark({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient(["#5CF7F0", "#008B93"]);
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M24 4 L28 20 L44 24 L28 28 L24 44 L20 28 L4 24 L20 20 Z" fill={`url(#${id})`} className="skx-pulse-glow" />
 <path d="M38 6 L39.5 11 L44 12.5 L39.5 14 L38 19 L36.5 14 L32 12.5 L36.5 11 Z" fill="#00E5DF" className="skx-blink" />
 <path d="M10 32 L11 35.5 L14.5 36.5 L11 37.5 L10 41 L9 37.5 L5.5 36.5 L9 35.5 Z" fill="#00C2B8" className="skx-blink" style={{ animationDelay: "0.7s" }} />
 </svg>
 );
}

/* Database / knowledge */
export function IconDatabase({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <ellipse cx="24" cy="12" rx="14" ry="6" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" />
 <path d="M10 12 V36 C10 39.3 16.3 42 24 42 C31.7 42 38 39.3 38 36 V12" stroke={`url(#${id})`} strokeWidth="1.7" fill="none" />
 <path d="M10 24 C10 27.3 16.3 30 24 30 C31.7 30 38 27.3 38 24" stroke={`url(#${id})`} strokeWidth="1.4" opacity="0.75" fill="none" />
 <circle cx="24" cy="12" r="2" fill="#00E5DF" className="skx-blink" />
 </svg>
 );
}

/* Calendar booking with check */
export function IconCalendarCheck({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <rect x="8" y="11" width="32" height="30" rx="6" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" />
 <line x1="8" y1="20" x2="40" y2="20" stroke={`url(#${id})`} strokeWidth="1.4" opacity="0.7" />
 <line x1="17" y1="7" x2="17" y2="14" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" />
 <line x1="31" y1="7" x2="31" y2="14" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" />
 <path d="M17 30 L22 35 L31 25" stroke="#00E5DF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="skx-draw-line" />
 </svg>
 );
}

/* Message / WhatsApp send */
export function IconMessageSend({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M9 10 H39 V32 H24 L14 40 V32 H9 Z" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" strokeLinejoin="round" />
 <circle cx="17" cy="21" r="1.8" fill="#00E5DF" className="skx-blink" />
 <circle cx="24" cy="21" r="1.8" fill="#00E5DF" className="skx-blink" style={{ animationDelay: "0.2s" }} />
 <circle cx="31" cy="21" r="1.8" fill="#00E5DF" className="skx-blink" style={{ animationDelay: "0.4s" }} />
 </svg>
 );
}

/* Transfer / handoff arrows */
export function IconTransfer({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M8 18 H32 L26 11" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
 <path d="M40 30 H16 L22 37" stroke={`url(#${id})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
 <circle cx="24" cy="24" r="3.4" fill={`url(#${id})`} className="skx-pulse-glow" />
 </svg>
 );
}

/* Activity / observability pulse line */
export function IconActivity({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path
 d="M4 26 H12 L17 12 L24 36 L29 20 L33 26 H44"
 stroke={`url(#${id})`}
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 className="skx-draw-line"
 />
 <circle cx="44" cy="26" r="2.6" fill="#00E5DF" className="skx-blink" />
 </svg>
 );
}

/* Document / knowledge base */
export function IconDocument({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M12 5 H30 L38 13 V43 H12 Z" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" strokeLinejoin="round" />
 <path d="M30 5 V13 H38" stroke={`url(#${id})`} strokeWidth="1.5" strokeLinejoin="round" />
 {[20, 26, 32].map((y, i) => (
 <line key={y} x1="18" y1={y} x2={i === 2 ? 26 : 32} y2={y} stroke={`url(#${id})`} strokeWidth="1.6" strokeLinecap="round" className="skx-blink" style={{ animationDelay: `${i * 0.25}s` }} />
 ))}
 </svg>
 );
}

/* Server / infrastructure */
export function IconServer({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 {[10, 21, 32].map((y, i) => (
 <g key={y}>
 <rect x="8" y={y} width="32" height="8" rx="3" stroke={`url(#${id})`} strokeWidth="1.5" fill="#06242C" />
 <circle cx="14" cy={y + 4} r="1.6" fill="#00E5DF" className="skx-blink" style={{ animationDelay: `${i * 0.3}s` }} />
 <line x1="20" y1={y + 4} x2="34" y2={y + 4} stroke={`url(#${id})`} strokeWidth="1.2" opacity="0.7" />
 </g>
 ))}
 </svg>
 );
}

/* Users / team */
export function IconUsers({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <circle cx="18" cy="16" r="6" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" />
 <path d="M6 38 C6 30 11 26 18 26 C25 26 30 30 30 38" stroke={`url(#${id})`} strokeWidth="1.7" fill="none" strokeLinecap="round" />
 <circle cx="34" cy="18" r="4.4" stroke={`url(#${id})`} strokeWidth="1.5" fill="#06242C" opacity="0.85" />
 <path d="M32 27 C38 27 42 31 42 37" stroke={`url(#${id})`} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.85" />
 <circle cx="18" cy="16" r="2" fill="#00E5DF" className="skx-pulse-glow" />
 </svg>
 );
}

/* Building / industry */
export function IconBuilding({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <path d="M8 43 V13 L24 5 V43 M24 20 H40 V43" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" strokeLinejoin="round" />
 {[
 [14, 18], [14, 26], [14, 34], [30, 27], [30, 35],
 ].map(([x, y], i) => (
 <rect key={i} x={x} y={y} width="4" height="4" rx="1" fill="#00E5DF" className="skx-blink" style={{ animationDelay: `${i * 0.28}s` }} opacity="0.85" />
 ))}
 <line x1="4" y1="43" x2="44" y2="43" stroke={`url(#${id})`} strokeWidth="1.6" strokeLinecap="round" />
 </svg>
 );
}

/* Mail envelope with signal */
export function IconMailSignal({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <rect x="6" y="12" width="30" height="22" rx="4" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" />
 <path d="M7 14 L21 25 L35 14" stroke={`url(#${id})`} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
 {[0, 1, 2].map((i) => (
 <path
 key={i}
 d={`M${38 + i * 3} ${18 - i * 2} a${6 + i * 3} ${6 + i * 3} 0 0 1 0 ${12 + i * 4}`}
 stroke="#00E5DF"
 strokeWidth="1.4"
 fill="none"
 className="skx-pulse-glow"
 style={{ animationDelay: `${i * 0.3}s` }}
 opacity={0.8 - i * 0.22}
 />
 ))}
 </svg>
 );
}

/* Globe languages */
export function IconLanguages({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <circle cx="20" cy="20" r="13" stroke={`url(#${id})`} strokeWidth="1.6" fill="#06242C" />
 <ellipse cx="20" cy="20" rx="5.5" ry="13" stroke={`url(#${id})`} strokeWidth="1" opacity="0.75" />
 <line x1="7" y1="20" x2="33" y2="20" stroke={`url(#${id})`} strokeWidth="1" opacity="0.75" />
 <path d="M30 40 L37 24 L44 40 M33 34 H41" stroke="#00E5DF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="skx-blink" />
 </svg>
 );
}

/* Chart / analytics */
export function IconChart({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 const bars = [12, 20, 28, 36];
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <line x1="7" y1="42" x2="42" y2="42" stroke={`url(#${id})`} strokeWidth="1.6" strokeLinecap="round" />
 {bars.map((h, i) => (
 <rect
 key={i}
 x={11 + i * 8}
 y={42 - h}
 width="5.5"
 height={h}
 rx="2"
 fill={`url(#${id})`}
 className="skx-wave-bar"
 style={{ animationDelay: `${i * 0.16}s`, transformOrigin: "bottom" }}
 opacity={0.55 + i * 0.14}
 />
 ))}
 </svg>
 );
}

/* Lock / security */
export function IconLock({ className = "", size = 28 }: IconProps) {
 const { id, defs } = useGradient();
 return (
 <svg viewBox="0 0 48 48" width={size} height={size} className={className} fill="none" aria-hidden>
 {defs}
 <rect x="10" y="21" width="28" height="21" rx="6" stroke={`url(#${id})`} strokeWidth="1.7" fill="#06242C" />
 <path d="M16 21 V15 a8 8 0 0 1 16 0 V21" stroke={`url(#${id})`} strokeWidth="1.7" fill="none" strokeLinecap="round" />
 <circle cx="24" cy="31" r="3" fill="#00E5DF" className="skx-pulse-glow" />
 <line x1="24" y1="33" x2="24" y2="37" stroke="#00E5DF" strokeWidth="2" strokeLinecap="round" />
 </svg>
 );
}
