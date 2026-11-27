import Link from "next/link";
import { acceleratorsSection } from "./content";
import { ACCELERATOR_ICONS } from "./icons";

// A static picture of all eleven accelerators at one glance. Vertical
// accelerators are columns (each goes deep into one industry); horizontal
// accelerators are bands that run across every column (shared across
// industries). Deliberately not animated: the point is to read it at once.
export default function AcceleratorMatrix() {
  const { vertical, horizontal } = acceleratorsSection;

  return (
    <figure className="relative overflow-hidden rounded-[22px] bg-[#0b1020] p-5 shadow-[0_40px_90px_-40px_rgba(11,16,32,0.75)] ring-1 ring-white/5 sm:p-6">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(208,244,56,0.10),transparent_70%),radial-gradient(50%_60%_at_0%_100%,rgba(40,80,220,0.22),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Axis legend */}
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[10.5px] font-semibold uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-2 text-[#d0f438]">
          <span className="inline-block h-3 w-1.5 rounded-full bg-[#d0f438]" aria-hidden="true" />
          {vertical.title}
        </span>
        <span className="inline-flex items-center gap-2 text-[#8fa6ff]">
          <span className="inline-block h-1.5 w-4 rounded-full bg-[#8fa6ff]" aria-hidden="true" />
          {horizontal.title}
        </span>
      </div>

      <div className="relative grid grid-cols-[minmax(118px,0.95fr)_repeat(4,minmax(0,1fr))] grid-rows-[auto_repeat(7,34px)] gap-x-2 sm:grid-cols-[minmax(150px,1.1fr)_repeat(4,minmax(0,1fr))] sm:grid-rows-[auto_repeat(7,38px)]">
        {/* Horizontal bands: span the full width, behind the columns */}
        {horizontal.items.map((item, i) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          return (
            <div
              key={item.id}
              className="col-span-5 col-start-1 flex items-center"
              style={{ gridRow: i + 2 }}
            >
              <div className="relative flex h-[26px] w-full items-center rounded-full bg-gradient-to-r from-[#2a43b8]/70 via-[#2a43b8]/35 to-[#2a43b8]/15 ring-1 ring-inset ring-[#8fa6ff]/25 sm:h-[28px]">
                <Link
                  href={item.href}
                  className="relative z-20 flex items-center gap-1.5 truncate pl-2.5 pr-2 text-[11.5px] font-semibold text-white hover:text-[#d0f438] sm:text-[12.5px]"
                  title={item.description}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#b7c6ff]" strokeWidth={1.75} aria-hidden="true" />
                  {item.name}
                </Link>
              </div>
            </div>
          );
        })}

        {/* Vertical columns: one per industry, drawn over the bands */}
        {vertical.items.map((item, i) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          return (
            <div
              key={item.id}
              className="relative z-10 row-span-8 row-start-1 flex flex-col items-center rounded-[14px] bg-gradient-to-b from-[#d0f438]/22 via-[#d0f438]/[0.07] to-[#d0f438]/[0.03] px-1 pb-2 pt-3 ring-1 ring-inset ring-[#d0f438]/35 backdrop-blur-[1.5px]"
              style={{ gridColumn: i + 2 }}
            >
              <Link
                href={item.href}
                className="group flex flex-col items-center gap-2 text-center"
                title={item.description}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#d0f438] text-[#0b1020] sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span className="font-display text-[11.5px] font-semibold leading-tight text-white [writing-mode:vertical-rl] group-hover:text-[#d0f438] sm:text-[13.5px]">
                  {item.name}
                </span>
              </Link>
            </div>
          );
        })}

        {/* Spacer so the header row has height for the column labels */}
        <div className="col-start-1 row-start-1 h-[118px] sm:h-[132px]" aria-hidden="true" />
      </div>

      <figcaption className="relative mt-4 flex flex-wrap justify-between gap-x-6 gap-y-1 text-[11.5px] leading-snug text-white/55">
        <span>{vertical.body}</span>
        <span>{horizontal.body}</span>
      </figcaption>
    </figure>
  );
}
