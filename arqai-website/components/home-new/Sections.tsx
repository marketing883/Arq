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
  TrendingUp,
  Network,
  TestTube,
  UserCheck,
  Scale,
} from "lucide-react";
import { acceleratorsSection, capabilities, introducing } from "./content";
import Spotlight from "./accelerator-options/Spotlight";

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
/* 02. Introducing ArqAI: copy runs the full width, outcomes as cards */
/* ------------------------------------------------------------------ */

const OUTCOME_ICONS = [Zap, Lightbulb, TrendingUp, Network, Scale];

// "ArqAI" in brand blue and "meaningful business transformation" on a lemon
// yellow highlight. The words come from the lead itself, so the copy stays
// exactly as written.
function ColouredLead() {
  const { lead, leadBrand, leadHighlight } = introducing;
  const b = lead.indexOf(leadBrand);
  const h = lead.indexOf(leadHighlight);
  if (b !== 0 || h < 0) return <>{lead}</>;
  return (
    <>
      <span className="font-semibold text-[#2a43b8]">{leadBrand}</span>
      {lead.slice(leadBrand.length, h)}
      <mark className="rounded-[6px] bg-[#e6f88a] px-1.5 py-0.5 text-gray-900 [box-decoration-break:clone]">
        {leadHighlight}
      </mark>
      {lead.slice(h + leadHighlight.length)}
    </>
  );
}

export function Introducing() {
  return (
    <section id="introducing-arqai" className="scroll-mt-24 border-t border-gray-100 bg-white">
      <div className={SECTION}>
        <h2 className={`${H2} text-gray-900`}>{introducing.heading}</h2>
        <p className="mt-6 font-display text-[clamp(20px,1.9vw,26px)] font-medium leading-snug text-gray-800">
          <ColouredLead />
        </p>
        <div className="mt-6 grid gap-6 text-[17px] leading-relaxed text-gray-600 md:grid-cols-2 md:gap-12">
          {introducing.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <h3 className="mt-14 text-[13px] font-bold uppercase tracking-[0.14em] text-gray-900">
          {introducing.listTitle}
        </h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {introducing.outcomes.map((o, i) => {
            const Icon = OUTCOME_ICONS[i];
            return (
              <li
                key={o.title}
                className="group rounded-[18px] border border-gray-100 bg-gray-50/70 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-200 hover:bg-white hover:shadow-[0_24px_50px_-30px_rgba(11,16,32,0.35)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#0b1020] text-[#d0f438] transition-colors duration-300 group-hover:bg-[#2a43b8] group-hover:text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <p className="mt-5 font-display text-[18px] font-semibold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-[#2a43b8]">{o.title}</p>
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
/* 03. AI Accelerators: names in two groups, the chosen one in a spotlight */
/* ------------------------------------------------------------------ */

export function Accelerators() {
  const s = acceleratorsSection;
  return (
    <section id="ai-accelerators" className="scroll-mt-24 bg-[#f5f6f8]">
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
        <div className="mt-8">
          <Spotlight />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-12">
          <p className="rounded-[18px] border-l-4 border-[#d0f438] bg-white p-6 text-[16.5px] leading-relaxed text-gray-700 shadow-[0_18px_40px_-30px_rgba(11,16,32,0.35)]">
            <strong className="font-semibold text-gray-900">{s.deployment.title}</strong> {s.deployment.body}
          </p>
          <p className="text-[16.5px] leading-relaxed text-gray-600 lg:pt-6">{s.closing}</p>
        </div>
        <div className="mt-6">
          <TextCta href={s.cta.href} label={s.cta.label} />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 04. Capabilities: eight cards, all visible at once */
/* ------------------------------------------------------------------ */

const CAPABILITY_ICONS = [Compass, Bot, Plug, TestTube, UserCheck, ShieldCheck, Workflow, Gauge];

export function Capabilities() {
  return (
    <section className="bg-white">
      <div className={SECTION}>
        <Eyebrow>{capabilities.eyebrow}</Eyebrow>
        {/* Heading and paragraph start on the same line (review call, Dec 11) */}
        <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start lg:gap-16">
          <h2 className={`${H2} text-gray-900`}>{capabilities.heading}</h2>
          <div className="space-y-4 text-[16.5px] leading-relaxed text-gray-600 lg:pt-2">
            {capabilities.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.items.map((c, i) => {
            const Icon = CAPABILITY_ICONS[i];
            return (
              <li key={c.title} className="group relative bg-white p-7 transition-colors duration-300 hover:bg-[#fbfcf4]">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[12px] border border-gray-200 text-gray-900 transition-colors duration-300 group-hover:border-[#2a43b8] group-hover:bg-[#2a43b8] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[13px] font-semibold text-gray-300">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-[19px] font-semibold leading-snug text-gray-900 transition-colors duration-300 group-hover:text-[#2a43b8]">{c.title}</h3>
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

