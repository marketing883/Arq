"use client";

import Link from "next/link";
import { useRef } from "react";
import { acceleratorsSection, type AcceleratorEntry } from "../content";
import { ACCELERATOR_ICONS } from "../icons";

// Option 3: "Glow grid". A dark stage where a soft light follows the pointer.
// Vertical accelerators are large cards, horizontal ones a row of smaller
// cards. Each card's description slides up on hover (always shown on touch).
function Card({ item, kind }: { item: AcceleratorEntry; kind: "vertical" | "horizontal" }) {
  const Icon = ACCELERATOR_ICONS[item.id];
  const big = kind === "vertical";
  const accent = big ? "#d0f438" : "#8fa6ff";
  return (
    <li className="h-full">
      <Link
        href={item.href}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/25 ${
          big ? "min-h-[190px] md:min-h-[270px]" : "min-h-[170px] xl:p-4"
        }`}
      >
        {/* Watermark icon */}
        <Icon
          className={`pointer-events-none absolute -bottom-6 -right-6 text-white/[0.05] transition-all duration-500 group-hover:scale-110 group-hover:text-white/[0.09] ${
            big ? "h-44 w-44" : "h-28 w-28"
          }`}
          strokeWidth={1}
          aria-hidden="true"
        />
        {/* Accent line that grows on hover */}
        <span
          className="absolute left-5 top-0 h-[3px] w-10 rounded-b-full transition-all duration-500 group-hover:w-24"
          style={{ background: accent }}
          aria-hidden="true"
        />

        <span
          className={`flex items-center justify-center rounded-[14px] ${big ? "h-12 w-12" : "h-10 w-10"}`}
          style={{ background: big ? "#d0f438" : "#2a43b8", color: big ? "#0b1020" : "#fff" }}
        >
          <Icon className={big ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.8} aria-hidden="true" />
        </span>

        <span className="relative">
          <span className={`block font-display font-semibold text-white ${big ? "text-[18px] md:text-[22px]" : "text-[14px] xl:text-[13px]"}`}>
            {item.name}
          </span>
          <span
            className={`block overflow-hidden text-white/65 transition-all duration-500 [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:max-h-24 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:max-h-24 [@media(hover:hover)]:group-focus-visible:opacity-100 ${
              big ? "mt-1.5 text-[14.5px] leading-snug" : "mt-1 text-[13px] leading-snug"
            }`}
          >
            {item.description}
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function GlowGrid() {
  const { vertical, horizontal } = acceleratorsSection;
  const stage = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={stage}
      onMouseMove={onMove}
      className="relative overflow-hidden rounded-[30px] bg-[#070b16] p-5 [--gx:70%] [--gy:0px] md:p-8"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--gx)_var(--gy),rgba(208,244,56,0.13),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_100%_100%,rgba(42,67,184,0.25),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h4 className="flex items-center gap-2.5 font-display text-[21px] font-semibold text-white">
            <span className="h-5 w-2 rounded-full bg-[#d0f438]" aria-hidden="true" />
            {vertical.title}
          </h4>
          <p className="text-[14.5px] text-white/55">{vertical.body}</p>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {vertical.items.map((item) => (
            <Card key={item.id} item={item} kind="vertical" />
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-2">
          <h4 className="flex items-center gap-2.5 font-display text-[21px] font-semibold text-white">
            <span className="h-2 w-5 rounded-full bg-[#8fa6ff]" aria-hidden="true" />
            {horizontal.title}
          </h4>
          <p className="text-[14.5px] text-white/55">{horizontal.body}</p>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          {horizontal.items.map((item) => (
            <Card key={item.id} item={item} kind="horizontal" />
          ))}
        </ul>
      </div>
    </div>
  );
}
