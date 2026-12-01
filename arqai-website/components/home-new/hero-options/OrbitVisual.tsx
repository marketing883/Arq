import Link from "next/link";
import { acceleratorsSection } from "../content";
import { ACCELERATOR_ICONS } from "../icons";
import "./orbit.css";

// Option A: "Orbit". ArqAI at the core, the four vertical accelerators on the
// inner ring, the seven horizontal accelerators on the outer ring. Light and
// static, so the whole library reads at a glance.
const INNER_R = 25; // % of the stage
const OUTER_R = 42;

function polar(angleDeg: number, r: number) {
  const a = (angleDeg * Math.PI) / 180;
  return { left: 50 + r * Math.cos(a), top: 50 + r * Math.sin(a) };
}

export default function OrbitVisual() {
  const { vertical, horizontal } = acceleratorsSection;
  const innerAngles = [-135, -45, 45, 135];
  const outerAngles = horizontal.items.map((_, i) => -90 + (360 / horizontal.items.length) * i);

  return (
    <figure className="relative mx-auto w-full max-w-[600px]">
      <div className="orbit-live relative aspect-square w-full [--orx:32%] [--ory:43%] sm:[--orx:42%] sm:[--ory:42%]">
        {/* Soft glow and rings */}
        <div
          className="orbit-breathe pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(208,244,56,0.30),rgba(208,244,56,0.06)_45%,transparent_70%)] blur-2xl"
          aria-hidden="true"
        />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <ellipse cx="50" cy="50" rx="32" ry="43" className="sm:hidden" fill="none" stroke="rgba(42,67,184,0.22)" strokeWidth="0.35" strokeDasharray="0.8 1.4" />
          {/* Outer ring turns slowly clockwise, with a lime light travelling on it */}
          <g className="hidden sm:block">
            <circle cx="50" cy="50" r={OUTER_R} className="orbit-rotate" style={{ ["--orbit-speed" as string]: "90s" }} fill="none" stroke="rgba(42,67,184,0.22)" strokeWidth="0.35" strokeDasharray="0.8 1.4" />
            <g className="orbit-rotate" style={{ ["--orbit-speed" as string]: "22s" }}>
              <circle cx="50" cy="50" r={OUTER_R} fill="none" stroke="none" />
              <circle cx="50" cy={50 - OUTER_R} r="1.1" fill="#d0f438" />
              <circle cx="50" cy={50 - OUTER_R} r="2.6" fill="rgba(208,244,56,0.25)" />
            </g>
          </g>
          {/* Inner ring turns the other way, with a blue light */}
          <circle cx="50" cy="50" r={INNER_R} fill="rgba(255,255,255,0.55)" />
          <circle cx="50" cy="50" r={INNER_R} className="orbit-rotate orbit-reverse" style={{ ["--orbit-speed" as string]: "70s" }} fill="none" stroke="rgba(155,191,46,0.55)" strokeWidth="0.4" strokeDasharray="0.8 1.2" />
          <g className="orbit-rotate orbit-reverse" style={{ ["--orbit-speed" as string]: "14s" }}>
            <circle cx="50" cy="50" r={INNER_R} fill="none" stroke="none" />
            <circle cx="50" cy={50 - INNER_R} r="0.9" fill="#2a43b8" />
            <circle cx="50" cy={50 - INNER_R} r="2.1" fill="rgba(42,67,184,0.18)" />
          </g>
          <circle cx="50" cy="50" r="13.5" fill="none" stroke="rgba(11,16,32,0.08)" strokeWidth="2.6" />
        </svg>

        {/* Core, with a soft pulse radiating from it */}
        <span className="orbit-pulse pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[25%] rounded-full border-2 border-[#d0f438]/70" aria-hidden="true" />
        <span className="orbit-pulse pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[25%] rounded-full border-2 border-[#d0f438]/70 [animation-delay:-1.6s]" aria-hidden="true" />
        <div className="absolute left-1/2 top-1/2 flex aspect-square w-[25%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#0b1020] shadow-[0_30px_60px_-24px_rgba(11,16,32,0.75)] ring-4 ring-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/arq-ai-logo-white.svg" alt="ArqAI" className="w-[62%]" />
          <span className="mt-1 text-[clamp(7px,1.4vw,9.5px)] font-bold uppercase tracking-[0.18em] text-[#d0f438]">
            Accelerators
          </span>
        </div>

        {/* Inner ring: vertical accelerators */}
        {vertical.items.map((item, i) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          const p = polar(innerAngles[i], INNER_R);
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.description}
              className="orbit-float absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.4em] whitespace-nowrap rounded-full bg-[#d0f438] py-[0.45em] pl-[0.45em] pr-[0.9em] text-[clamp(9.5px,2.1vw,13.5px)] font-semibold text-[#0b1020] shadow-[0_14px_30px_-14px_rgba(120,150,10,0.9)] transition-transform duration-300 hover:scale-105"
              style={{ left: `${p.left}%`, top: `${p.top}%`, animationDelay: `${-i * 1.3}s` }}
            >
              <span className="flex h-[2em] w-[2em] items-center justify-center rounded-full bg-[#0b1020] text-[#d0f438]">
                <Icon className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden="true" />
              </span>
              {item.name}
            </Link>
          );
        })}

        {/* Outer ring: horizontal accelerators */}
        {horizontal.items.map((item, i) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          const a = (outerAngles[i] * Math.PI) / 180;
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.description}
              className="orbit-float absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.4em] whitespace-nowrap rounded-full border border-gray-200/80 bg-white py-[0.45em] pl-[0.45em] pr-[0.9em] text-[clamp(9.5px,2.1vw,13.5px)] font-semibold text-gray-900 shadow-[0_14px_30px_-16px_rgba(11,16,32,0.35)] transition-transform duration-300 hover:scale-105"
              style={{
                left: `calc(50% + var(--orx) * ${Math.cos(a).toFixed(4)})`,
                top: `calc(50% + var(--ory) * ${Math.sin(a).toFixed(4)})`,
                animationDelay: `${-0.6 - i * 0.8}s`,
              }}
            >
              <span className="flex h-[2em] w-[2em] items-center justify-center rounded-full bg-[#2a43b8] text-white">
                <Icon className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden="true" />
              </span>
              {item.name}
            </Link>
          );
        })}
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
