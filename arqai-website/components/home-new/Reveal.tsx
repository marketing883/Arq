"use client";

import { useEffect, useRef, useState } from "react";

// Fades a block up as it scrolls into view. The content renders visible on
// the server (so search engines and no-JS visitors see everything); only
// blocks that start below the fold are hidden after hydration and revealed
// when they enter the viewport. Reduced-motion users get no animation.
export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen

    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={
        state === "static"
          ? undefined
          : `transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              state === "hidden" ? "translate-y-10 opacity-0" : "translate-y-0 opacity-100"
            }`
      }
    >
      {children}
    </div>
  );
}
