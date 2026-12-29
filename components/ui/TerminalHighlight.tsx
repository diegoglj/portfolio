"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface TerminalHighlightProps {
  children: React.ReactNode;
  color?: string;
  delay?: number;
  animate?: boolean;
}

/* A gold "terminal plate" that wipes in behind inline text — the phrase reads
   as selected output in a terminal. The cloned inline background gives every
   wrapped line its own plate, so long statements wrap without crossing the
   highlight. */
export function TerminalHighlight({
  children,
  color = "#F5F5F5",
  delay = 0,
  animate = true,
}: TerminalHighlightProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const highlight = containerRef.current;
    if (!highlight) return;

    if (!animate) {
      gsap.set(highlight, { backgroundSize: "100% 100%", color: "#0B0B0B" });
      return;
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ delay });
      tl.fromTo(
        highlight,
        { backgroundSize: "0% 100%", color: "inherit" },
        {
          backgroundSize: "100% 88%",
          color: "#0B0B0B",
          duration: 0.7,
          ease: "power3.out",
        },
      );
    });
  }, { scope: containerRef });

  return (
    <span
      ref={containerRef}
      className="terminal-highlight"
      style={{ "--terminal-highlight-color": color } as React.CSSProperties}
    >
      {children}
    </span>
  );
}
