import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import V6Nav from "@/components/v6/V6Nav";
import V6Footer from "@/components/v6/V6Footer";
import Hero from "@/components/home-new/Hero";
import { Accelerators, Capabilities, Introducing } from "@/components/home-new/Sections";
import Fabric from "@/components/home-new/Fabric";
import WhyArqai from "@/components/home-new/WhyArqai";
import { Closing, HowWeWork } from "@/components/home-new/HowWeWork";
import HeroOptionSwitcher, { parseHeroOption } from "@/components/home-new/HeroOptionSwitcher";
import "@/components/v6/v6.css";

// Draft of the new homepage for review on the staging site only.
// It is never indexed, is not in the sitemap, and returns 404 on any host
// other than preview.* (or localhost in development), so deploying this
// branch to the live site cannot expose it.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "New homepage (staging draft) | ArqAI Labs" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

function isStagingHost() {
  const h = headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").toLowerCase();
  if (host.startsWith("preview.")) return true;
  if (process.env.NODE_ENV !== "production" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return true;
  return false;
}

export default function NewHomePage({ searchParams }: { searchParams: { hero?: string | string[] } }) {
  if (!isStagingHost()) notFound();
  const heroOption = parseHeroOption(searchParams.hero);
  return (
    <main className="w-full">
      <V6Nav />
      <Hero option={heroOption} />
      <Introducing />
      <Accelerators />
      <Capabilities />
      <Fabric />
      <WhyArqai />
      <HowWeWork />
      <Closing />
      <V6Footer />
      <HeroOptionSwitcher active={heroOption} />
    </main>
  );
}
