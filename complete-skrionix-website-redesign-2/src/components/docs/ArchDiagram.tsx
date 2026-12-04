import type { ComponentType } from "react";
import type { ArchDiagramSpec, ArchIconName } from "@/data/architectures";
import {
  IconBolt,
  IconCalendarCheck,
  IconChart,
  IconChip,
  IconDatabase,
  IconDocument,
  IconGlobeOrbit,
  IconLayers,
  IconLock,
  IconMessageSend,
  IconNeural,
  IconPhoneWave,
  IconRadar,
  IconServer,
  IconShieldPulse,
  IconTransfer,
} from "@/components/ui/SkxIcons";

const ICONS: Record<
  ArchIconName,
  ComponentType<{ size?: number; className?: string }>
> = {
  mic: IconPhoneWave,
  phone: IconPhoneWave,
  server: IconServer,
  database: IconDatabase,
  chip: IconChip,
  neural: IconNeural,
  globe: IconGlobeOrbit,
  shield: IconShieldPulse,
  chart: IconChart,
  layers: IconLayers,
  bolt: IconBolt,
  doc: IconDocument,
  calendar: IconCalendarCheck,
  message: IconMessageSend,
  transfer: IconTransfer,
  lock: IconLock,
  radar: IconRadar,
};

const TONES = {
  cyan: { fill: "#EAF9F9", stroke: "#00C2B8", text: "#06242C", sub: "#4E6C74" },
  teal: { fill: "#E4F5F5", stroke: "#008B93", text: "#06242C", sub: "#4E6C74" },
  petrol: { fill: "#0B3B46", stroke: "#00E5DF", text: "#FFFFFF", sub: "#9FD3D8" },
  dark: { fill: "#06242C", stroke: "#00E5DF", text: "#FFFFFF", sub: "#8FB7C0" },
  light: { fill: "#FFFFFF", stroke: "#BFE2E3", text: "#06242C", sub: "#5B7A82" },
} as const;

interface ArchDiagramProps {
  spec: ArchDiagramSpec;
}

/**
 * Animated architecture diagram: nodes connected by dashed rails with
 * travelling signal dots, plus an optional loopback arc (webhook / retry).
 */
export function ArchDiagram({ spec }: ArchDiagramProps) {
  const W = 980;
  const NODE_W = 138;
  const NODE_H = 74;
  const GAP = (W - NODE_W * spec.stages.length) / (spec.stages.length - 1 || 1);
  const Y = 96;
  const H = spec.loopback ? 268 : 214;

  const nodeX = (i: number) => i * (NODE_W + GAP);

  return (
    <figure className="my-9">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <figcaption className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00737A]">
          <span className="skx-blink h-1.5 w-1.5 rounded-full bg-[#00C2B8]" />
          Architecture · {spec.title}
        </figcaption>
        {spec.flowLabel && (
          <span className="rounded-md bg-[#ECF7F7] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#007078]">
            {spec.flowLabel}
          </span>
        )}
      </div>

      <p className="mb-1.5 text-[11px] font-medium text-[#6B8890] sm:hidden">
        Swipe sideways to explore the full diagram →
      </p>
      <div className="overflow-x-auto rounded-2xl border border-[#D4E7E8] bg-[#F8FCFC] skx-scroll">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full min-w-[720px]"
          role="img"
          aria-label={`Architecture diagram: ${spec.title}`}
        >
          <defs>
            <linearGradient id="arch-rail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00C2B8" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#008B93" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#00E5DF" stopOpacity="0.35" />
            </linearGradient>
            <pattern id="arch-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1.4" cy="1.4" r="1.1" fill="#008B93" opacity="0.13" />
            </pattern>
          </defs>

          <rect width={W} height={H} fill="url(#arch-dots)" />

          {/* Connectors + travelling dots */}
          {spec.stages.slice(0, -1).map((_, i) => {
            const x1 = nodeX(i) + NODE_W;
            const x2 = nodeX(i + 1);
            const y = Y + NODE_H / 2;
            const pathId = `arch-edge-${spec.id}-${i}`;
            return (
              <g key={pathId}>
                <path
                  id={pathId}
                  d={`M ${x1} ${y} C ${x1 + GAP / 2} ${y}, ${x2 - GAP / 2} ${y}, ${x2} ${y}`}
                  fill="none"
                  stroke="url(#arch-rail)"
                  strokeWidth="1.6"
                  strokeDasharray="5 6"
                  className="skx-dash-flow"
                />
                <circle r="3.4" fill="#00E5DF">
                  <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${i * 0.28}s`}>
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}

          {/* Loopback arc */}
          {spec.loopback && (
            <g>
              <path
                id={`arch-loop-${spec.id}`}
                d={`M ${nodeX(spec.stages.length - 1) + NODE_W / 2} ${Y + NODE_H}
                    C ${nodeX(spec.stages.length - 1) + NODE_W / 2} ${H - 26},
                      ${nodeX(0) + NODE_W / 2} ${H - 26},
                      ${nodeX(0) + NODE_W / 2} ${Y + NODE_H}`}
                fill="none"
                stroke="#008B93"
                strokeWidth="1.3"
                strokeDasharray="3 7"
                opacity="0.55"
              />
              <circle r="3" fill="#00C2B8" opacity="0.9">
                <animateMotion dur="4.6s" repeatCount="indefinite" begin="0.6s">
                  <mpath href={`#arch-loop-${spec.id}`} />
                </animateMotion>
              </circle>
              <text
                x={W / 2}
                y={H - 12}
                textAnchor="middle"
                fontSize="11.5"
                fill="#3F6E76"
                fontFamily="var(--font-mono), monospace"
              >
                {spec.loopback.label}
              </text>
            </g>
          )}

          {/* Nodes */}
          {spec.stages.map((stage, i) => {
            const tone = TONES[stage.tone ?? "cyan"];
            const Icon = stage.icon ? ICONS[stage.icon] : IconChip;
            const x = nodeX(i);
            return (
              <g key={`${spec.id}-${stage.label}`} className="transition-transform duration-300">
                <rect
                  x={x}
                  y={Y}
                  width={NODE_W}
                  height={NODE_H}
                  rx="14"
                  fill={tone.fill}
                  stroke={tone.stroke}
                  strokeWidth="1.4"
                />
                <foreignObject x={x + 8} y={Y + 10} width={26} height={26}>
                  <div style={{ width: 26, height: 26 }}>
                    <Icon size={24} />
                  </div>
                </foreignObject>
                <text
                  x={x + NODE_W / 2 + 12}
                  y={Y + 28}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="700"
                  fill={tone.text}
                  fontFamily="var(--font-display), sans-serif"
                >
                  {stage.label.length > 17 ? `${stage.label.slice(0, 16)}…` : stage.label}
                </text>
                {stage.sub && (
                  <text
                    x={x + NODE_W / 2 + 12}
                    y={Y + 47}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill={tone.sub}
                    fontFamily="var(--font-sans), sans-serif"
                  >
                    {stage.sub.length > 24 ? `${stage.sub.slice(0, 23)}…` : stage.sub}
                  </text>
                )}
                <text
                  x={x + 12}
                  y={Y + NODE_H - 9}
                  fontSize="9.5"
                  fontWeight="700"
                  fill={tone.stroke}
                  fontFamily="var(--font-mono), monospace"
                  opacity="0.85"
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-[#54727A]">{spec.caption}</p>
    </figure>
  );
}
