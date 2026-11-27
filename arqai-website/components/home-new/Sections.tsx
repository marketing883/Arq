import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Compass,
  Gauge,
  Plug,
  ShieldCheck,
  Workflow,
  Zap,
  Lightbulb,
  Timer,
  TrendingUp,
} from "lucide-react";
import { acceleratorsSection, capabilities, introducing, type AcceleratorEntry } from "./content";
import { ACCELERATOR_ICONS } from "./icons";

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.18em] ${
        dark ? "text-[#d0f438]" : "text-gray-500"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#d0f438]" aria-hidden="true" />
      {children}
    </p>
  );
}

export function TextCta({ href, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[15.5px] font-semibold transition-colors ${
        dark ? "text-white hover:text-white/80" : "text-gray-900 hover:text-gray-600"
      }`}
    >
      {label}
      <ArrowUpRight
        className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
          dark ? "text-[#d0f438]" : "text-[#9bbf2e]"
        }`}
        aria-hidden="true"
      />
    </Link>
  );
}

export const SECTION = "mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28";
export const H2 = "font-display text-[clamp(30px,3.6vw,50px)] font-semibold leading-[1.06] tracking-tight";

/* ------------------------------------------------------------------ */
/* 02. Introducing ArqAI: copy runs the full width, outcomes as cards  */
/* ------------------------------------------------------------------ */

const OUTCOME_ICONS = [Zap, Lightbulb, Timer, TrendingUp];

export function Introducing() {
  return (
    <section id="introducing-arqai" className="scroll-mt-24 border-t border-gray-100 bg-white">
      <div className={SECTION}>
        <Eyebrow>{introducing.eyebrow}</Eyebrow>
        <h2 className={`${H2} mt-4 text-gray-900`}>{introducing.heading}</h2>
        <p className="mt-6 font-display text-[clamp(20px,1.9vw,26px)] font-medium leading-snug text-gray-800">
          {introducing.lead}
        </p>
        <div className="mt-6 grid gap-6 text-[17px] leading-relaxed text-gray-600 md:grid-cols-2 md:gap-12">
          {introducing.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <h3 className="mt-14 text-[13px] font-bold uppercase tracking-[0.14em] text-gray-900">
          {introducing.listTitle}
        </h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {introducing.outcomes.map((o, i) => {
            const Icon = OUTCOME_ICONS[i];
            return (
              <li
                key={o.title}
                className="group rounded-[18px] border border-gray-100 bg-gray-50/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-200 hover:bg-white hover:shadow-[0_24px_50px_-30px_rgba(11,16,32,0.35)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#0b1020] text-[#d0f438]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-[19px] font-semibold text-gray-900">{o.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{o.body}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <TextCta href={introducing.cta.href} label={introducing.cta.label} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03. AI Accelerators: icon + name, description pops up on hover      */
/* ------------------------------------------------------------------ */

function AcceleratorTile({ item, kind }: { item: AcceleratorEntry; kind: "vertical" | "horizontal" }) {
  const Icon = ACCELERATOR_ICONS[item.id];
  const accent =
    kind === "vertical"
      ? "bg-[#d0f438] text-[#0b1020]"
      : "bg-[#2a43b8] text-white";
  return (
    <li className="group relative">
      <Link
        href={item.href}
        className="flex h-full flex-col items-center rounded-[18px] border border-gray-200/80 bg-white px-4 py-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-300 hover:shadow-[0_24px_50px_-30px_rgba(11,16,32,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a43b8]"
        aria-describedby={`acc-desc-${item.id}`}
      >
        <span className={`flex h-12 w-12 items-center justify-center rounded-[14px] ${accent}`}>
          <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
        </span>
        <span className="mt-4 font-display text-[17px] font-semibold text-gray-900">{item.name}</span>
        {/* Touch screens have no hover, so the description shows inline there */}
        <span className="mt-1.5 text-[13.5px] leading-snug text-gray-500 [@media(hover:hover)]:hidden">
          {item.description}
        </span>
      </Link>
      {/* Hover / keyboard-focus pop-up on pointer devices */}
      <div
        id={`acc-desc-${item.id}`}
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-full z-30 mt-2 hidden w-[240px] -translate-x-1/2 translate-y-1 rounded-[14px] bg-[#0b1020] p-4 text-left opacity-0 shadow-[0_24px_50px_-20px_rgba(11,16,32,0.6)] transition-all duration-200 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)]:block"
      >
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-[#0b1020]" aria-hidden="true" />
        <span className="relative block text-[11px] font-bold uppercase tracking-[0.14em] text-[#d0f438]">
          {item.name}
        </span>
        <span className="relative mt-1.5 block text-[14px] leading-snug text-white/85">{item.description}</span>
      </div>
    </li>
  );
}

function AcceleratorGroup({
  title,
  body,
  items,
  kind,
}: {
  title: string;
  body: string;
  items: AcceleratorEntry[];
  kind: "vertical" | "horizontal";
}) {
  return (
    <div>
      <div className="flex items-start gap-3">
        <span
          className={`mt-1.5 inline-block rounded-full ${
            kind === "vertical" ? "h-5 w-2 bg-[#d0f438]" : "h-2 w-5 bg-[#2a43b8]"
          }`}
          aria-hidden="true"
        />
        <div>
          <h4 className="font-display text-[22px] font-semibold text-gray-900">{title}</h4>
          <p className="mt-1 text-[15.5px] text-gray-600">{body}</p>
        </div>
      </div>
      <ul
        className={`mt-6 grid gap-4 grid-cols-2 sm:grid-cols-3 ${
          kind === "vertical" ? "lg:grid-cols-4" : "lg:grid-cols-4 xl:grid-cols-7"
        }`}
      >
        {items.map((item) => (
          <AcceleratorTile key={item.id} item={item} kind={kind} />
        ))}
      </ul>
    </div>
  );
}

export function Accelerators() {
  const s = acceleratorsSection;
  return (
    <section className="bg-[#f5f6f8]">
      <div className={SECTION}>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h2 className={`${H2} mt-4 text-gray-900`}>{s.heading}</h2>
            <p className="mt-6 font-display text-[clamp(20px,1.9vw,26px)] font-medium leading-snug text-gray-800">
              {s.lead}
            </p>
          </div>
          <div className="space-y-4 text-[16.5px] leading-relaxed text-gray-600">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <h3 className="mt-16 font-display text-[clamp(22px,2.2vw,30px)] font-semibold text-gray-900">
          {s.approachesTitle}
        </h3>
        <div className="mt-8 space-y-12">
          <AcceleratorGroup title={s.vertical.title} body={s.vertical.body} items={s.vertical.items} kind="vertical" />
          <AcceleratorGroup
            title={s.horizontal.title}
            body={s.horizontal.body}
            items={s.horizontal.items}
            kind="horizontal"
          />
        </div>

        <p className="mt-12 max-w-3xl text-[16.5px] leading-relaxed text-gray-600">{s.closing}</p>
        <div className="mt-6">
          <TextCta href={s.cta.href} label={s.cta.label} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04. Capabilities: six cards, all visible at once                    */
/* ------------------------------------------------------------------ */

const CAPABILITY_ICONS = [Compass, Bot, Plug, ShieldCheck, Workflow, Gauge];

export function Capabilities() {
  return (
    <section className="bg-white">
      <div className={SECTION}>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>{capabilities.eyebrow}</Eyebrow>
            <h2 className={`${H2} mt-4 text-gray-900`}>{capabilities.heading}</h2>
          </div>
          <div className="space-y-4 text-[16.5px] leading-relaxed text-gray-600">
            {capabilities.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.items.map((c, i) => {
            const Icon = CAPABILITY_ICONS[i];
            return (
              <li key={c.title} className="group relative bg-white p-7 transition-colors duration-300 hover:bg-[#fbfcf4] md:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-gray-200 text-gray-900 transition-colors duration-300 group-hover:border-[#0b1020] group-hover:bg-[#0b1020] group-hover:text-[#d0f438]">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[13px] font-semibold text-gray-300">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-[20px] font-semibold text-gray-900">{c.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-gray-600">{c.body}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10">
          <TextCta href={capabilities.cta.href} label={capabilities.cta.label} />
        </div>
      </div>
    </section>
  );
}

