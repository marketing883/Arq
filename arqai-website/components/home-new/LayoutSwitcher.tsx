import Link from "next/link";
import type { AcceleratorLayout } from "./Sections";

// Staging-only control for comparing the accelerator section layouts in review.
const OPTIONS: { id: AcceleratorLayout; label: string }[] = [
  { id: "1", label: "1 · Split panels" },
  { id: "2", label: "2 · Spotlight" },
  { id: "3", label: "3 · Glow grid" },
];

export function parseAcceleratorLayout(value: string | string[] | undefined): AcceleratorLayout {
  const v = Array.isArray(value) ? value[0] : value;
  return OPTIONS.some((o) => o.id === v) ? (v as AcceleratorLayout) : "1";
}

export default function LayoutSwitcher({ active }: { active: AcceleratorLayout }) {
  return (
    <nav
      aria-label="Accelerator section layouts (staging review)"
      className="fixed bottom-5 left-5 z-[60] flex max-w-[calc(100vw-40px)] items-center gap-1 overflow-x-auto rounded-full bg-[#0b1020]/95 p-1 text-[12px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(11,16,32,0.8)] ring-1 ring-white/10 backdrop-blur"
    >
      <span className="shrink-0 px-2.5 text-white/60">Accelerators</span>
      {OPTIONS.map((o) => (
        <Link
          key={o.id}
          href={`/new-home?acc=${o.id}#ai-accelerators`}
          className={`shrink-0 rounded-full px-3 py-1.5 transition-colors ${
            active === o.id ? "bg-[#d0f438] text-[#0b1020]" : "hover:bg-white/10"
          }`}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}
