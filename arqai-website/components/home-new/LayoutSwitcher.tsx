import Link from "next/link";
import type { AcceleratorLayout } from "./Sections";
import type { HeroBackground } from "./Hero";

// Staging-only control for comparing options in review: the hero background
// and the accelerator section layout.
const ACC: { id: AcceleratorLayout; label: string }[] = [
  { id: "1", label: "1 · Split" },
  { id: "2", label: "2 · Spotlight" },
  { id: "3", label: "3 · Glow" },
];
const BG: { id: HeroBackground; label: string }[] = [
  { id: "curves", label: "White curves" },
  { id: "lines", label: "Blue lines" },
];

export function parseAcceleratorLayout(value: string | string[] | undefined): AcceleratorLayout {
  const v = Array.isArray(value) ? value[0] : value;
  return ACC.some((o) => o.id === v) ? (v as AcceleratorLayout) : "1";
}

export function parseHeroBackground(value: string | string[] | undefined): HeroBackground {
  const v = Array.isArray(value) ? value[0] : value;
  return BG.some((o) => o.id === v) ? (v as HeroBackground) : "lines";
}

function Pill({ href, on, children }: { href: string; on: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={`shrink-0 rounded-full px-3 py-1.5 transition-colors ${on ? "bg-[#d0f438] text-[#0b1020]" : "hover:bg-white/10"}`}
    >
      {children}
    </Link>
  );
}

export default function LayoutSwitcher({ acc, bg }: { acc: AcceleratorLayout; bg: HeroBackground }) {
  return (
    <nav
      aria-label="Review options (staging only)"
      className="fixed bottom-5 left-5 z-[60] flex max-w-[calc(100vw-40px)] flex-col gap-1 rounded-[20px] bg-[#0b1020]/95 p-1.5 text-[12px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(11,16,32,0.8)] ring-1 ring-white/10 backdrop-blur"
    >
      <div className="flex items-center gap-1 overflow-x-auto">
        <span className="w-[92px] shrink-0 px-2 text-white/60">Hero image</span>
        {BG.map((o) => (
          <Pill key={o.id} href={`/new-home?bg=${o.id}&acc=${acc}`} on={bg === o.id}>
            {o.label}
          </Pill>
        ))}
      </div>
      <div className="flex items-center gap-1 overflow-x-auto">
        <span className="w-[92px] shrink-0 px-2 text-white/60">Accelerators</span>
        {ACC.map((o) => (
          <Pill key={o.id} href={`/new-home?bg=${bg}&acc=${o.id}`} on={acc === o.id}>
            {o.label}
          </Pill>
        ))}
      </div>
    </nav>
  );
}
