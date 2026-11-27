import Link from "next/link";
import { acceleratorsSection } from "../content";
import { ACCELERATOR_ICONS } from "../icons";

// Option B: "Pillars on a foundation". Each vertical accelerator stands as a
// pillar for its industry; the horizontal accelerators form the shared base
// every pillar stands on.
export default function PillarsVisual() {
  const { vertical, horizontal } = acceleratorsSection;

  return (
    <figure className="relative mx-auto w-full max-w-[620px]">
      <div
        className="pointer-events-none absolute -inset-6 rounded-[40px] bg-[radial-gradient(60%_50%_at_50%_10%,rgba(208,244,56,0.28),transparent_70%),radial-gradient(60%_50%_at_50%_100%,rgba(42,67,184,0.16),transparent_70%)] blur-xl"
        aria-hidden="true"
      />

      <div className="relative rounded-[26px] border border-white/70 bg-white/70 p-4 shadow-[0_40px_90px_-45px_rgba(11,16,32,0.55)] backdrop-blur-md sm:p-5">
        {/* Vertical label */}
        <p className="mb-3 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-gray-500">
          <span className="h-3.5 w-1.5 rounded-full bg-[#d0f438]" aria-hidden="true" />
          {vertical.title}
        </p>

        {/* Pillars */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {vertical.items.map((item) => {
            const Icon = ACCELERATOR_ICONS[item.id];
            return (
              <Link
                key={item.id}
                href={item.href}
                title={item.description}
                className="group relative flex min-h-[150px] flex-col overflow-hidden rounded-t-[18px] rounded-b-[6px] bg-gradient-to-b from-[#f1fbcc] via-[#f8fde6] to-white p-3 ring-1 ring-inset ring-[#c7e35a]/60 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[230px] sm:p-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#0b1020] text-[#d0f438] shadow-[0_10px_20px_-10px_rgba(11,16,32,0.8)] sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="mt-3 font-display text-[13px] font-semibold leading-tight text-gray-900 sm:text-[15px]">
                  {item.name}
                </span>
                <span className="mt-1.5 block text-[11.5px] leading-snug text-gray-600">{item.description}</span>
                <span
                  className="absolute inset-x-3 bottom-0 h-1 rounded-full bg-[#d0f438] opacity-70 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        {/* Foundation */}
        <div className="relative mt-2.5 overflow-hidden rounded-[18px] bg-[#0b1020] p-4 sm:mt-3 sm:p-5">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_0%,rgba(42,67,184,0.55),transparent_70%)]"
            aria-hidden="true"
          />
          <p className="relative flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#b7c6ff]">
            <span className="h-1.5 w-4 rounded-full bg-[#8fa6ff]" aria-hidden="true" />
            {horizontal.title}
          </p>
          <div className="relative mt-3 flex flex-wrap gap-2">
            {horizontal.items.map((item) => {
              const Icon = ACCELERATOR_ICONS[item.id];
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  title={item.description}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] py-1.5 pl-1.5 pr-3 text-[12px] font-semibold text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/[0.14] sm:text-[13px]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2a43b8] text-white">
                    <Icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  {item.name}
                </Link>
              );
            })}
          </div>
          <p className="relative mt-3 text-[11.5px] text-white/55">{horizontal.body}</p>
        </div>
      </div>
      <figcaption className="sr-only">
        {vertical.title}: {vertical.body} {horizontal.title}: {horizontal.body}
      </figcaption>
    </figure>
  );
}
