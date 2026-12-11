import Link from "next/link";
import { acceleratorsSection, type AcceleratorEntry } from "../content";
import { ACCELERATOR_ICONS } from "../icons";
import "./orbit.css";

// "Orbit": ArqAI at the core, the vertical accelerators on the inner circle
// and the horizontal accelerators on the outer circle (two concentric
// circles). Names stay put (only gentle motion, see orbit.css), so the whole
// library reads at a glance.
//
// Geometry is in units of the square stage, chosen so that all 13 chips keep
// a clear gap from each other, the core and the edges at every width from a
// small tablet up. Phones, where 13 chips cannot share a ring at a readable
// size, get the compact layout below.
const W = 100;
const H = 100;
const CX = 50;
const CY = 50;
const INNER_R = 21;
const OUTER_R = 45;
const CORE_D = 19; // core diameter
const CHIP_TEXT = "text-[clamp(8.5px,2cqw,12.5px)]";

const pct = {
  left: (x: number) => `${(x / W) * 100}%`,
  top: (y: number) => `${(y / H) * 100}%`,
};

function Chip({ item, kind, delay = 0 }: { item: AcceleratorEntry; kind: "vertical" | "horizontal"; delay?: number }) {
  const Icon = ACCELERATOR_ICONS[item.id];
  const vertical = kind === "vertical";
  return (
    <Link
      href={item.href}
      title={item.description}
      style={{ animationDelay: `${delay}s` }}
      className={`orbit-float flex items-center gap-[0.4em] whitespace-nowrap rounded-full py-[0.45em] pl-[0.45em] pr-[0.9em] font-semibold transition-[box-shadow,border-color,filter] duration-300 ${
        vertical
          ? "bg-[#d0f438] text-[#0b1020] shadow-[0_14px_30px_-14px_rgba(120,150,10,0.9)] hover:brightness-105"
          : "border border-gray-200/80 bg-white text-gray-900 shadow-[0_14px_30px_-16px_rgba(11,16,32,0.35)] hover:border-gray-300"
      }`}
    >
      <span
        className={`flex h-[2em] w-[2em] items-center justify-center rounded-full ${
          vertical ? "bg-[#0b1020] text-[#d0f438]" : "bg-[#2a43b8] text-white"
        }`}
      >
        <Icon className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden="true" />
      </span>
      {item.name}
    </Link>
  );
}

function Core({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex aspect-square flex-col items-center justify-center rounded-full bg-[#0b1020] shadow-[0_30px_60px_-24px_rgba(11,16,32,0.75)] ring-4 ring-white ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/arq-ai-logo-white.svg" alt="ArqAI" className="w-[62%]" />
      <span className="mt-1 text-[clamp(6.5px,1.4cqw,9px)] font-bold uppercase tracking-[0.18em] text-[#d0f438]">
        Accelerators
      </span>
    </div>
  );
}

export default function OrbitVisual() {
  const { vertical, horizontal } = acceleratorsSection;
  const innerAngles = vertical.items.map((_, i) => -90 + (360 / vertical.items.length) * i);
  const outerAngles = horizontal.items.map((_, i) => -90 + (360 / horizontal.items.length) * i);

  return (
    <figure className="relative mx-auto w-full max-w-[600px]">
      {/* Tablet and desktop: the orbit. Sizes follow the stage's own width
          (container query units), so it keeps its proportions at any screen
          size, zoom level or display scaling. */}
      <div className="orbit-live relative hidden aspect-square w-full [container-type:inline-size] sm:block">
        <div
          className="orbit-breathe pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(208,244,56,0.30),rgba(208,244,56,0.06)_45%,transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          {/* Outer circle turns slowly clockwise, with a lime light travelling on it */}
          <circle cx={CX} cy={CY} r={OUTER_R} className="orbit-rotate" style={{ ["--orbit-speed" as string]: "90s" }} fill="none" stroke="rgba(42,67,184,0.25)" strokeWidth="0.35" strokeDasharray="0.8 1.4" />
          <g className="orbit-rotate" style={{ ["--orbit-speed" as string]: "22s" }}>
            <circle cx={CX} cy={CY} r={OUTER_R} fill="none" stroke="none" />
            <circle cx={CX} cy={CY - OUTER_R} r="1.1" fill="#d0f438" />
            <circle cx={CX} cy={CY - OUTER_R} r="2.6" fill="rgba(208,244,56,0.25)" />
          </g>
          {/* Inner ring turns the other way, with a blue light */}
          <circle cx={CX} cy={CY} r={INNER_R} fill="rgba(255,255,255,0.55)" />
          <circle cx={CX} cy={CY} r={INNER_R} className="orbit-rotate orbit-reverse" style={{ ["--orbit-speed" as string]: "70s" }} fill="none" stroke="rgba(155,191,46,0.55)" strokeWidth="0.4" strokeDasharray="0.8 1.2" />
          <g className="orbit-rotate orbit-reverse" style={{ ["--orbit-speed" as string]: "14s" }}>
            <circle cx={CX} cy={CY} r={INNER_R} fill="none" stroke="none" />
            <circle cx={CX} cy={CY - INNER_R} r="0.9" fill="#2a43b8" />
            <circle cx={CX} cy={CY - INNER_R} r="2.1" fill="rgba(42,67,184,0.18)" />
          </g>
          <circle cx={CX} cy={CY} r={CORE_D / 2 + 1} fill="none" stroke="rgba(11,16,32,0.08)" strokeWidth="2.4" />
        </svg>

        {/* Core, with a soft pulse radiating from it */}
        <span className="orbit-pulse pointer-events-none absolute aspect-square w-[19%] rounded-full border-2 border-[#d0f438]/70" style={{ left: pct.left(CX), top: pct.top(CY) }} aria-hidden="true" />
        <span className="orbit-pulse pointer-events-none absolute aspect-square w-[19%] rounded-full border-2 border-[#d0f438]/70 [animation-delay:-1.6s]" style={{ left: pct.left(CX), top: pct.top(CY) }} aria-hidden="true" />
        <div className="absolute w-[19%]" style={{ left: pct.left(CX), top: pct.top(CY), translate: "-50% -50%" }}>
          <Core />
        </div>

        {/* Inner ring: vertical accelerators, at the four compass points */}
        {vertical.items.map((item, i) => {
          const a = (innerAngles[i] * Math.PI) / 180;
          return (
            <span
              key={item.id}
              className={`absolute ${CHIP_TEXT}`}
              style={{
                left: pct.left(CX + INNER_R * Math.cos(a)),
                top: pct.top(CY + INNER_R * Math.sin(a)),
                translate: "-50% -50%",
              }}
            >
              <Chip item={item} kind="vertical" delay={-i * 1.3} />
            </span>
          );
        })}

        {/* Outer circle: horizontal accelerators. Each chip grows inward from
            the ring, so none can leave the picture. */}
        {horizontal.items.map((item, i) => {
          const a = (outerAngles[i] * Math.PI) / 180;
          const cos = Math.cos(a);
          return (
            <span
              key={item.id}
              className={`absolute ${CHIP_TEXT}`}
              style={{
                left: pct.left(CX + OUTER_R * cos),
                top: pct.top(CY + OUTER_R * Math.sin(a)),
                translate: `${(-(50 + 50 * cos)).toFixed(1)}% -50%`,
              }}
            >
              <Chip item={item} kind="horizontal" delay={-0.6 - i * 0.8} />
            </span>
          );
        })}
      </div>

      {/* Phones: the same library as a compact block */}
      <div className="orbit-live relative overflow-hidden rounded-[24px] bg-white/70 p-5 shadow-[0_30px_70px_-40px_rgba(11,16,32,0.5)] ring-1 ring-gray-100 [container-type:inline-size] sm:hidden">
        <div
          className="orbit-breathe pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(208,244,56,0.35),transparent_70%)] blur-xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-[34%] min-w-[110px]">
          <Core />
        </div>
        <ul className="relative mt-5 flex flex-wrap justify-center gap-2 text-[12px]">
          {vertical.items.map((item) => (
            <li key={item.id}>
              <Chip item={item} kind="vertical" />
            </li>
          ))}
        </ul>
        <ul className="relative mt-3 flex flex-wrap justify-center gap-2 text-[12px]">
          {horizontal.items.map((item) => (
            <li key={item.id}>
              <Chip item={item} kind="horizontal" />
            </li>
          ))}
        </ul>
      </div>

      <figcaption className="mt-2 grid gap-2 text-[12.5px] leading-snug text-gray-600 sm:grid-cols-2 sm:gap-6">
        <span className="flex items-start gap-2">
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#d0f438] ring-2 ring-[#d0f438]/30" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-gray-900">{vertical.title}.</strong> {vertical.body}
          </span>
        </span>
        <span className="flex items-start gap-2">
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#2a43b8] ring-2 ring-[#2a43b8]/20" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-gray-900">{horizontal.title}.</strong> {horizontal.body}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
