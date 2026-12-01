import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import OrbitVisual from "./hero-options/OrbitVisual";
import { hero } from "./content";

export type HeroBackground = "curves" | "lines";

// Licensed Magnific stock (Freepik): "Abstract white flowing curves" and
// "Soft blue lines in wave style background", converted to WebP.
const BACKGROUNDS: Record<HeroBackground, { src: string; srcSm: string; position: string }> = {
  curves: {
    src: "/img/hero/home-bg-curves.webp",
    srcSm: "/img/hero/home-bg-curves-sm.webp",
    position: "object-[70%_80%]",
  },
  lines: {
    src: "/img/hero/home-bg-bluelines.webp",
    srcSm: "/img/hero/home-bg-bluelines-sm.webp",
    position: "object-[60%_70%]",
  },
};

export default function Hero({ background = "lines" }: { background?: HeroBackground }) {
  const bg = BACKGROUNDS[background];
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background photo, drifting very slowly */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bg.src}
          srcSet={`${bg.srcSm} 1200w, ${bg.src} 2400w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className={`kenburns h-full w-full object-cover ${bg.position}`}
        />
      </div>
      {/* Wash: keeps the copy on the left crisp, lets the image show on the right */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/75 to-transparent max-lg:bg-gradient-to-b max-lg:from-white/95 max-lg:via-white/75 max-lg:to-white/40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_78%_45%,rgba(208,244,56,0.22),transparent_65%),radial-gradient(50%_60%_at_0%_100%,rgba(40,80,220,0.10),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-28 md:px-8 md:pt-32 lg:grid-cols-[1fr_1.02fr] lg:gap-14 lg:pb-24">
        <div>
          <h1 className="font-display text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.04] tracking-tight text-gray-900">
            {hero.heading}
          </h1>
          <p className="mt-6 text-[18px] leading-relaxed text-gray-700">{hero.paragraphs[0]}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-gray-600">{hero.paragraphs[1]}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-gray-600">{hero.paragraphs[2]}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-[12px] bg-[#d0f438] px-7 py-3.5 text-[15.5px] font-semibold text-gray-900 shadow-[0_18px_40px_-18px_rgba(160,200,20,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="group inline-flex items-center gap-1.5 rounded-[12px] border border-gray-200 bg-white px-7 py-3.5 text-[15.5px] font-semibold text-gray-900 transition-colors hover:border-gray-300"
            >
              {hero.secondaryCta.label}
              <ArrowUpRight
                className="h-4 w-4 text-[#9bbf2e] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] font-medium text-gray-700">
            {hero.tagline
              .split(". ")
              .map((part) => part.replace(/\.$/, ""))
              .map((part) => (
                <li key={part} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#9bbf2e]" strokeWidth={2.4} aria-hidden="true" />
                  {part}.
                </li>
              ))}
          </ul>
        </div>

        <OrbitVisual />
      </div>
    </section>
  );
}
