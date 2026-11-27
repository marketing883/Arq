import Link from "next/link";

// Staging-only control for comparing hero picture options in review.
export const HERO_OPTIONS = [
  { id: "a", label: "A · Orbit" },
  { id: "b", label: "B · Pillars" },
  { id: "c", label: "C · Gallery" },
] as const;

export type HeroOption = (typeof HERO_OPTIONS)[number]["id"];

export function parseHeroOption(value: string | string[] | undefined): HeroOption {
  const v = Array.isArray(value) ? value[0] : value;
  return HERO_OPTIONS.some((o) => o.id === v) ? (v as HeroOption) : "a";
}

export default function HeroOptionSwitcher({ active }: { active: HeroOption }) {
  return (
    <nav
      aria-label="Hero picture options (staging review)"
      className="fixed bottom-5 left-5 z-[60] flex items-center gap-1 rounded-full bg-[#0b1020]/95 p-1 text-[12px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(11,16,32,0.8)] ring-1 ring-white/10 backdrop-blur"
    >
      <span className="px-2.5 text-white/60">Hero</span>
      {HERO_OPTIONS.map((o) => (
        <Link
          key={o.id}
          href={`/new-home?hero=${o.id}`}
          scroll={false}
          className={`rounded-full px-3 py-1.5 transition-colors ${
            active === o.id ? "bg-[#d0f438] text-[#0b1020]" : "hover:bg-white/10"
          }`}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}
