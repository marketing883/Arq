import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import OrbitVisual from "./hero-options/OrbitVisual";
import { hero } from "./content";

const TAG_TINTS = [
  "bg-[#f6fcd8] ring-[#e4f3a0]", // pale lemon
  "bg-[#ecf99f] ring-[#d6ee62]", // lemon
  "bg-[#cdef57] ring-[#b4dc2c]", // green
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_85%_10%,rgba(208,244,56,0.16),transparent_60%),radial-gradient(60%_60%_at_0%_100%,rgba(40,80,220,0.08),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-28 md:px-8 md:pt-32 lg:grid-cols-[1fr_1.02fr] lg:gap-14 lg:pb-24">
        <div>
          <h1 className="font-display font-semibold tracking-tight text-gray-900">
            <span className="block text-[clamp(36px,4.4vw,60px)] leading-[1.04]">{hero.heading}</span>{" "}
            {/* Half the size of the title */}
            <span className="mt-3 block text-[clamp(18px,2.2vw,30px)] leading-[1.2] text-gray-700">{hero.subheading}</span>
          </h1>
          <p className="mt-6 text-[18px] leading-relaxed text-gray-700">{hero.paragraphs[0]}</p>
          <p className="mt-4 text-[16px] leading-relaxed text-gray-600">{hero.paragraphs[1]}</p>

          {/* The three promises, above the buttons, in pale lemon, lemon and green */}
          <ul className="mt-7 flex flex-wrap gap-2.5 text-[13.5px] font-semibold text-[#0b1020]">
            {hero.tagline
              .split(". ")
              .map((part) => part.replace(/\.$/, ""))
              .map((part, i) => (
                <li
                  key={part}
                  className={`inline-flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 ring-1 ring-inset ${TAG_TINTS[i % TAG_TINTS.length]}`}
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0b1020] text-[#d0f438]">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {part}.
                </li>
              ))}
          </ul>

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

        </div>

        <OrbitVisual />
      </div>
    </section>
  );
}
