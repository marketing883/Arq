import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { acceleratorsSection, type AcceleratorEntry } from "../content";
import { ACCELERATOR_ICONS } from "../icons";

// Option C: "Gallery". The site's own accelerator artwork, arranged as two
// labelled shelves: four tall vertical cards, then the seven horizontal ones.
// Accelerators without artwork yet get a branded gradient with their icon.
const ART: Record<string, string> = {
  arqfwa: "/img/accelerators/ArqFWA-sm.webp",
  arqloyalty: "/img/accelerators/ArqLoyalty-sm.webp",
  arqbanker: "/img/accelerators/ArqBanker-sm.webp",
  arqlaborforecast: "/img/accelerators/ArqLaborForecast-sm.webp",
  arqsupport: "/img/accelerators/ArqSupport-sm.webp",
  arqvantage: "/img/accelerators/ArqVantage-sm.webp",
};

function CardBackground({ item, kind }: { item: AcceleratorEntry; kind: "vertical" | "horizontal" }) {
  const Icon = ACCELERATOR_ICONS[item.id];
  const art = ART[item.id];
  return (
    <>
      {art ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={art}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div
          className={`absolute inset-0 ${
            kind === "vertical"
              ? "bg-[radial-gradient(90%_70%_at_70%_20%,#3a4fb8,#121a44_60%,#0b1020)]"
              : "bg-[radial-gradient(90%_120%_at_80%_0%,#2a43b8,#101736_65%)]"
          }`}
        >
          <Icon
            className="absolute -right-3 -top-2 h-[70%] w-[70%] text-white/[0.07]"
            strokeWidth={1.2}
            aria-hidden="true"
          />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-[#0b1020]/55 to-transparent" aria-hidden="true" />
    </>
  );
}

export default function GalleryVisual() {
  const { vertical, horizontal, cta } = acceleratorsSection;

  return (
    <figure className="relative mx-auto w-full max-w-[620px] rounded-[24px] bg-[#0b1020] p-4 shadow-[0_40px_90px_-40px_rgba(11,16,32,0.8)] ring-1 ring-white/5 sm:p-5">
      <div
        className="pointer-events-none absolute inset-0 rounded-[24px] bg-[radial-gradient(60%_40%_at_80%_0%,rgba(208,244,56,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      <p className="relative mb-3 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#d0f438]">
        <span className="h-3.5 w-1.5 rounded-full bg-[#d0f438]" aria-hidden="true" />
        {vertical.title}
      </p>
      <div className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {vertical.items.map((item) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.description}
              className="group relative flex h-[150px] flex-col justify-between overflow-hidden rounded-[16px] p-3 ring-1 ring-inset ring-white/10 sm:h-[200px]"
            >
              <CardBackground item={item} kind="vertical" />
              <span className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#d0f438] text-[#0b1020]">
                <Icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="relative">
                <span className="block font-display text-[15px] font-semibold text-white">{item.name}</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-white/70">{item.description}</span>
              </span>
            </Link>
          );
        })}
      </div>

      <p className="relative mb-3 mt-5 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#b7c6ff]">
        <span className="h-1.5 w-4 rounded-full bg-[#8fa6ff]" aria-hidden="true" />
        {horizontal.title}
      </p>
      <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-3">
        {horizontal.items.map((item) => {
          const Icon = ACCELERATOR_ICONS[item.id];
          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.description}
              className="group relative flex h-[58px] items-end overflow-hidden rounded-[12px] p-2.5 ring-1 ring-inset ring-white/10"
            >
              <CardBackground item={item} kind="horizontal" />
              <span className="relative flex items-center gap-1.5 text-[12.5px] font-semibold text-white">
                <Icon className="h-3.5 w-3.5 text-[#b7c6ff]" strokeWidth={2} aria-hidden="true" />
                {item.name}
              </span>
            </Link>
          );
        })}
        <Link
          href={cta.href}
          className="group relative flex h-[58px] items-center justify-center gap-1 rounded-[12px] bg-[#d0f438] sm:col-span-2 px-2 text-center text-[12px] font-semibold text-[#0b1020] transition-[filter] hover:brightness-105"
        >
          {cta.label}
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </Link>
      </div>
      <figcaption className="sr-only">
        {vertical.title}: {vertical.body} {horizontal.title}: {horizontal.body}
      </figcaption>
    </figure>
  );
}
