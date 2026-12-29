"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * V5 inview reveal — own copy of the IntersectionObserver idea (v6/Reveal),
 * re-skinned for the Incubator skeleton: the hidden start state is only added
 * once JS mounts, so no-JS and crawlers always see the content, and
 * reduced-motion skips the hide entirely. Reveals once, then unobserves.
 */
export default function V5Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("v5-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add("v5-in");
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}