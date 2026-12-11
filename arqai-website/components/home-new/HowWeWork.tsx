import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Hammer, Rocket, RefreshCw, Target } from "lucide-react";
import { closing, howWeWork } from "./content";
import { Eyebrow, H2, SECTION, TextCta } from "./Sections";

const STEP_ICONS = [Target, Hammer, Rocket, RefreshCw];

export function HowWeWork() {
  const { assessment } = howWeWork;
  return (
    <section className="bg-[#f5f6f8]">
      <div className={SECTION}>
        <div className="max-w-3xl">
          <Eyebrow>{howWeWork.eyebrow}</Eyebrow>
          <h2 className={`${H2} mt-4 text-gray-900`}>{howWeWork.heading}</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-gray-600">{howWeWork.intro}</p>
        </div>

        {/* One step after the other: Strategy -> Build -> Deploy -> Run and Evolve */}
        <ol className="mt-14 flex flex-col items-stretch gap-3 lg:flex-row lg:items-stretch lg:gap-0">
          {howWeWork.steps.map((step, i) => {
            const Icon = STEP_ICONS[i];
            const last = i === howWeWork.steps.length - 1;
            return (
              <li key={step.no} className="flex flex-col items-center lg:flex-1 lg:flex-row">
                <div
                  className={`relative h-full w-full rounded-[20px] border p-7 ${
                    last ? "border-[#2a43b8] bg-[#2a43b8] text-white shadow-[0_30px_60px_-30px_rgba(42,67,184,0.8)]" : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-[12px] ${
                        last ? "bg-[#d0f438] text-[#0b1020]" : "bg-[#0b1020] text-[#d0f438]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className={`font-display text-[30px] font-semibold ${last ? "text-white/30" : "text-gray-200"}`}>
                      {step.no}
                    </span>
                  </div>
                  <h3 className={`mt-6 font-display text-[21px] font-semibold ${last ? "text-white" : "text-gray-900"}`}>
                    {step.title}
                  </h3>
                  <p className={`mt-2.5 text-[15px] leading-relaxed ${last ? "text-white/80" : "text-gray-600"}`}>
                    {step.body}
                  </p>
                </div>
                {!last && (
                  <span
                    className="z-10 my-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d0f438] text-[#0b1020] shadow-[0_10px_24px_-10px_rgba(120,150,10,0.9)] lg:-mx-3 lg:my-0"
                    aria-hidden="true"
                  >
                    <ArrowRight className="hidden h-5 w-5 lg:block" strokeWidth={2.2} />
                    <ArrowDown className="h-5 w-5 lg:hidden" strokeWidth={2.2} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {/* Blind-Spot Assessment */}
        <div className="mt-20 overflow-hidden rounded-[24px] bg-[#0b1020] text-white">
          <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_100%_0%,rgba(208,244,56,0.12),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative">
              <h3 className="font-display text-[clamp(24px,2.8vw,40px)] font-semibold leading-[1.08] tracking-tight text-white">
                {assessment.heading}{" "}
                <br />
                <span className="whitespace-nowrap">{assessment.headingEnd}</span>
              </h3>
              <p className="mt-4 font-display text-[clamp(18px,1.6vw,22px)] font-medium leading-snug text-[#d0f438]">
                {assessment.subheading}
              </p>
              {assessment.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-[16px] leading-relaxed text-white/70">
                  {p}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link
                  href={assessment.primaryCta.href}
                  className="inline-block rounded-[12px] bg-[#d0f438] px-7 py-3.5 text-[15.5px] font-semibold text-gray-900 shadow-[0_18px_40px_-18px_rgba(208,244,56,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
                >
                  {assessment.primaryCta.label}
                </Link>
                <TextCta href={assessment.secondaryCta.href} label={assessment.secondaryCta.label} dark />
              </div>
            </div>
            <div className="relative rounded-[18px] border border-white/10 bg-white/[0.04] p-7">
              <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-white">{assessment.listTitle}</p>
              <ul className="mt-5 space-y-3.5">
                {assessment.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15.5px] leading-snug text-white/80">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d0f438] text-[#0b1020]">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-[15.5px] leading-relaxed text-white/70">
                {assessment.closing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CLOSING_VIDEO = "/v5/assets/ufsUXNNTVPKgg5ZhfzY4DHtmrKY.mp4";
const CLOSING_POSTER = "/v5/assets/pR0DzH2JNZa0vnz4l8WJLxvUKA.jpg";

export function Closing() {
  return (
    <section className="relative flex min-h-[62vh] items-center justify-center overflow-hidden bg-[#06080f]" id="contact">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={CLOSING_POSTER}
        aria-hidden="true"
      >
        <source src={CLOSING_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[#06080f]/80" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_30%,rgba(208,244,56,0.10),transparent_65%)]"
        aria-hidden="true"
      />
      <div className="noise-overlay absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="font-display text-[clamp(30px,4vw,56px)] font-semibold leading-[1.08] tracking-tight text-white">
          {closing.heading}
        </h2>
        {closing.paragraphs.map((p) => (
          <p key={p} className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-white/70">
            {p}
          </p>
        ))}
        <p className="mt-8 font-display text-[20px] font-semibold text-white">{closing.kicker}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={closing.primaryCta.href}
            className="inline-block rounded-[12px] bg-[#d0f438] px-10 py-4 text-[16px] font-semibold text-gray-900 shadow-[0_20px_50px_-20px_rgba(208,244,56,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105"
          >
            {closing.primaryCta.label}
          </Link>
          <Link
            href={closing.secondaryCta.href}
            className="inline-block rounded-[12px] border border-white/20 px-10 py-4 text-[16px] font-semibold text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
          >
            {closing.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
