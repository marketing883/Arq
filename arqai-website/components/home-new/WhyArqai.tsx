"use client";

import { useState } from "react";
import { Boxes, Briefcase, Cable, Cog, RefreshCw, ShieldCheck } from "lucide-react";
import { whyArqai } from "./content";
import { Eyebrow, H2, SECTION } from "./Sections";

const ICONS = [Briefcase, Boxes, Cog, Cable, ShieldCheck, RefreshCw];

// Six strengths on a hexagon around a central hub. Hovering (or focusing) a
// strength brings its explanation into the hub; leaving restores the "?".
// Positions are percentages of the square stage, starting at the top and
// going clockwise.
const NODE_POS = [
  { left: 50, top: 6 },
  { left: 88, top: 28 },
  { left: 88, top: 72 },
  { left: 50, top: 94 },
  { left: 12, top: 72 },
  { left: 12, top: 28 },
];

function Stage() {
  const [active, setActive] = useState<number | null>(null);
  const item = active === null ? null : whyArqai.items[active];

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[640px]"
      onMouseLeave={() => setActive(null)}
    >
      {/* Structure: hexagon frame and spokes, the "strength" lattice */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon
          points={NODE_POS.map((p) => `${p.left},${p.top}`).join(" ")}
          fill="rgba(11,16,32,0.02)"
          stroke="rgba(11,16,32,0.12)"
          strokeWidth="0.3"
        />
        {NODE_POS.map((p, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2={p.left}
            y2={p.top}
            stroke={active === i ? "#9bbf2e" : "rgba(11,16,32,0.12)"}
            strokeWidth={active === i ? 0.6 : 0.3}
            strokeDasharray={active === i ? undefined : "1 1.2"}
          />
        ))}
      </svg>

      {/* Hub */}
      <div className="absolute left-1/2 top-1/2 flex aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#0b1020] px-9 py-8 text-center shadow-[0_40px_80px_-35px_rgba(11,16,32,0.8)] ring-8 ring-[#d0f438]/15">
        {item ? (
          <div key={active} className="animate-fade-in">
            <p className="font-display text-[17px] font-semibold leading-tight text-[#d0f438]">{item.title}</p>
            <p className="mt-2 text-[12.5px] leading-snug text-white/80">{item.body}</p>
          </div>
        ) : (
          <div>
            <p className="font-display text-[84px] font-semibold leading-none text-[#d0f438]">?</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">Why ArqAI</p>
          </div>
        )}
      </div>

      {/* Strength nodes */}
      {whyArqai.items.map((s, i) => {
        const Icon = ICONS[i];
        const on = active === i;
        return (
          <button
            key={s.title}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(on ? null : i)}
            aria-pressed={on}
            className={`absolute flex w-[190px] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[14px] border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a43b8] ${
              on
                ? "scale-105 border-[#0b1020] bg-[#0b1020] text-white shadow-[0_24px_50px_-24px_rgba(11,16,32,0.7)]"
                : "border-gray-200 bg-white text-gray-900 shadow-[0_14px_30px_-24px_rgba(11,16,32,0.5)] hover:border-gray-300"
            }`}
            style={{ left: `${NODE_POS[i].left}%`, top: `${NODE_POS[i].top}%` }}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
                on ? "bg-[#d0f438] text-[#0b1020]" : "bg-[#0b1020] text-[#d0f438]"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="font-display text-[14.5px] font-semibold leading-tight">{s.title}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function WhyArqai() {
  return (
    <section className="overflow-hidden bg-white">
      <div className={SECTION}>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <Eyebrow>{whyArqai.eyebrow}</Eyebrow>
            <h2 className={`${H2} mt-4 text-gray-900`}>{whyArqai.heading}</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-gray-600">
              {whyArqai.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          {/* Interactive picture on large screens */}
          <div className="hidden lg:block">
            <Stage />
          </div>
        </div>

        {/* Smaller screens: the same six strengths as cards. On large screens
            the list stays in the page for search engines and screen readers. */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:sr-only">
          {whyArqai.items.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.title} className="rounded-[18px] border border-gray-100 bg-gray-50/70 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#0b1020] text-[#d0f438]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[18px] font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{s.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
