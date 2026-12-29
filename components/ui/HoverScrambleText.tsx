"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "!<>-_\\/[]{}~=+*^?#_";

interface HoverScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
}

/* Scramble-decode text on hover (and once on mount): characters resolve
   left-to-right over `duration` ms, echoing terminal decode output. */
export function HoverScrambleText({ text, className = "", duration = 300 }: HoverScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const frameRef = useRef<number>(0);
  const startRef = useRef<number>(0);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    /* Attach to the closest interactive parent so the scramble triggers even
       when the user hovers the padding of a link/button. */
    const parent = el.closest("a, button") || el.parentElement;
    if (!parent) return;

    const scramble = () => {
      startRef.current = performance.now();
      const frame = (t: number) => {
        const solved = Math.floor(((t - startRef.current) / duration) * text.length);
        if (solved >= text.length) {
          setDisplayText(text);
          return;
        }
        setDisplayText(
          text
            .split("")
            .map((c, i) => (c === " " || i < solved ? c : CHARS[(Math.random() * CHARS.length) | 0]))
            .join(""),
        );
        frameRef.current = requestAnimationFrame(frame);
      };
      frameRef.current = requestAnimationFrame(frame);
    };

    const onEnter = () => scramble();
    const onLeave = () => {
      cancelAnimationFrame(frameRef.current);
      setDisplayText(text);
    };

    parent.addEventListener("mouseenter", onEnter);
    parent.addEventListener("mouseleave", onLeave);
    return () => {
      parent.removeEventListener("mouseenter", onEnter);
      parent.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frameRef.current);
    };
  }, [text, duration]);

  /* One decode pass on mount so hero/section text lands "detected". */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const start = performance.now();
    const frame = (t: number) => {
      const solved = Math.floor(((t - start) / duration) * text.length);
      if (solved >= text.length) {
        setDisplayText(text);
        return;
      }
      setDisplayText(
        text
          .split("")
          .map((c, i) => (c === " " || i < solved ? c : CHARS[(Math.random() * CHARS.length) | 0]))
          .join(""),
      );
      frameRef.current = requestAnimationFrame(frame);
    };
    frameRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(frameRef.current);
  }, [text, duration]);

  return (
    <span ref={spanRef} className={className}>
      {displayText}
    </span>
  );
}
