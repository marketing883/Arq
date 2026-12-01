import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { acceleratorsSection } from "../content";
import { ACCELERATOR_ICONS } from "../icons";

// Option 1: "Split panels". Two bold colour blocks side by side: a lime panel
// for the vertical accelerators and a navy panel for the horizontal ones.
// Every name and description is visible at once.
export default function SplitPanels() {
  const { vertical, horizontal } = acceleratorsSection;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
      {/* Vertical */}
      <div className="relative flex flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-[#eefbb0] via-[#dcf75f] to-[#c9ef2a] p-6 md:p-8">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <span className="inline-flex h-7 items-center rounded-full bg-[#0b1020] px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#d0f438]">
            {vertical.items.length}
          </span>
          <h4 className="mt-4 font-display text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight text-[#0b1020]">
            {vertical.title}
          </h4>
          <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-[#0b1020]/75">{vertical.body}</p>
        </div>
        <ul className="relative mt-7 grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
          {vertical.items.map((item) => {
            const Icon = ACCELERATOR_ICONS[item.id];
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col rounded-[20px] bg-white/75 p-5 shadow-[0_20px_40px_-30px_rgba(11,16,32,0.6)] ring-1 ring-white/80 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  <span className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#0b1020] text-[#d0f438]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#0b1020]/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0b1020]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-auto pt-5 font-display text-[19px] font-semibold text-[#0b1020]">{item.name}</span>
                  <span className="mt-1.5 text-[14px] leading-snug text-[#0b1020]/70">{item.description}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Horizontal */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#0b1020] p-6 text-white md:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_100%_0%,rgba(42,67,184,0.55),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgba(208,244,56,0.08),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative">
          <span className="inline-flex h-7 items-center rounded-full bg-[#2a43b8] px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
            {horizontal.items.length}
          </span>
          <h4 className="mt-4 font-display text-[clamp(24px,2.4vw,32px)] font-semibold leading-tight text-white">
            {horizontal.title}
          </h4>
          <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-white/65">{horizontal.body}</p>
        </div>
        <ul className="relative mt-6 divide-y divide-white/10">
          {horizontal.items.map((item) => {
            const Icon = ACCELERATOR_ICONS[item.id];
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="group -mx-3 flex items-center gap-4 rounded-[14px] px-3 py-3.5 transition-colors duration-300 hover:bg-white/[0.06]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#2a43b8] text-white transition-colors duration-300 group-hover:bg-[#d0f438] group-hover:text-[#0b1020]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[17px] font-semibold text-white">{item.name}</span>
                    <span className="mt-0.5 block text-[13.5px] leading-snug text-white/60">{item.description}</span>
                  </span>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d0f438]"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
