"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { acceleratorsSection, type AcceleratorEntry } from "../content";
import { ACCELERATOR_ICONS } from "../icons";
import { ACCELERATOR_ART } from "../art";

// Option 2: "Spotlight". All eleven names are listed on the left in their two
// groups; the one under the pointer (or tapped) fills a large spotlight card.
// Until someone interacts, the spotlight steps through them on its own.
type Entry = AcceleratorEntry & { kind: "vertical" | "horizontal" };

export default function Spotlight() {
  const { vertical, horizontal } = acceleratorsSection;
  const all: Entry[] = [
    ...vertical.items.map((i) => ({ ...i, kind: "vertical" as const })),
    ...horizontal.items.map((i) => ({ ...i, kind: "horizontal" as const })),
  ];
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (touched) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % all.length), 3500);
    return () => window.clearInterval(t);
  }, [touched, all.length]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  const item = all[active];
  const Icon = ACCELERATOR_ICONS[item.id];
  const art = ACCELERATOR_ART[item.id];

  const renderPill = (entry: Entry, index: number) => {
    const PIcon = ACCELERATOR_ICONS[entry.id];
    const on = index === active;
    const vertical = entry.kind === "vertical";
    return (
      <li key={entry.id}>
        <button
          type="button"
          onMouseEnter={() => pick(index)}
          onFocus={() => pick(index)}
          onClick={() => pick(index)}
          aria-pressed={on}
          className={`flex w-full items-center gap-3 rounded-[14px] border px-3.5 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a43b8] ${
            on
              ? "border-[#2a43b8] bg-[#2a43b8] text-white shadow-[0_18px_36px_-18px_rgba(42,67,184,0.8)]"
              : "border-gray-200 bg-white text-gray-900 hover:border-[#2a43b8]/40"
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
              vertical ? "bg-[#d0f438] text-[#0b1020]" : on ? "bg-[#d0f438] text-[#0b1020]" : "bg-[#2a43b8] text-white"
            }`}
          >
            <PIcon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="min-w-0 break-words font-display text-[13.5px] font-semibold leading-tight sm:text-[15.5px]">{entry.name}</span>
        </button>
      </li>
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
      <div className="space-y-8">
        <div>
          <h4 className="flex items-center gap-2.5 font-display text-[21px] font-semibold text-gray-900">
            <span className="h-5 w-2 rounded-full bg-[#d0f438]" aria-hidden="true" />
            {vertical.title}
          </h4>
          <p className="mt-1 text-[15px] text-gray-600">{vertical.body}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {all.slice(0, vertical.items.length).map((e, i) => (
              renderPill(e, i)
            ))}
          </ul>
        </div>
        <div>
          <h4 className="flex items-center gap-2.5 font-display text-[21px] font-semibold text-gray-900">
            <span className="h-2 w-5 rounded-full bg-[#2a43b8]" aria-hidden="true" />
            {horizontal.title}
          </h4>
          <p className="mt-1 text-[15px] text-gray-600">{horizontal.body}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {all.slice(vertical.items.length).map((e, i) => (
              renderPill(e, i + vertical.items.length)
            ))}
          </ul>
        </div>
      </div>

      {/* Spotlight card */}
      <div className="order-first lg:order-none lg:sticky lg:top-28 lg:self-start">
        <Link
          href={item.href}
          aria-label={item.name}
          className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#1d2f8f] p-7 text-white shadow-[0_40px_90px_-45px_rgba(29,47,143,0.9)] md:min-h-[500px] md:p-9"
        >
          {art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={item.id}
              src={art}
              alt=""
              className="absolute inset-0 h-full w-full animate-fade-in object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div
              key={item.id}
              className="absolute inset-0 animate-fade-in bg-[radial-gradient(85%_75%_at_75%_20%,#5b76ef,#2a43b8_50%,#172677)]"
            >
              <Icon className="absolute -right-10 -top-6 h-[75%] w-[75%] text-white/[0.06]" strokeWidth={1} aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111c5c] via-[#111c5c]/55 to-transparent" aria-hidden="true" />

          <div key={`t-${item.id}`} className="relative animate-fade-in">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
                item.kind === "vertical" ? "bg-[#d0f438] text-[#0b1020]" : "bg-[#2a43b8] text-white"
              }`}
            >
              {item.kind === "vertical" ? vertical.title : horizontal.title}
            </span>
            <span className="mt-5 flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-white/10 text-[#d0f438] ring-1 ring-white/20 backdrop-blur">
                <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="min-w-0 break-words font-display text-[clamp(24px,2.6vw,38px)] font-semibold leading-tight">{item.name}</span>
            </span>
            <span className="mt-4 flex items-end justify-between gap-6">
              <span className="max-w-md text-[18px] leading-snug text-white/80">{item.description}</span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d0f438] text-[#0b1020] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </span>
          </div>
        </Link>
        {/* Every description stays in the page for search engines and screen readers */}
        <ul className="sr-only">
          {all.map((e) => (
            <li key={e.id}>
              {e.name}: {e.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
