"use client";

import { useCallback, useEffect, useRef } from "react";

const CHARS = "!<>-_\\/[]{}~=+*^?#_";

interface HoverScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
}

/* Scramble-decode text on hover (and once on mount), echoing terminal
   decode output. Writes straight to the span's textContent through a
   ref — a 60fps decode never re-renders the React tree. */
export function HoverScrambleText({
  text,
  className = "",
  duration = 300,
}: HoverScrambleTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef(0);

  const scramble = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const frame = (t: number) => {
      const solved = Math.floor(((t - start) / duration) * text.length);
      if (solved >= text.length) {
        el.textContent = text;
        return;
      }
      el.textContent = text
        .split("")
        .map((c, i) => (c === " " || i < solved ? c : CHARS[(Math.random() * CHARS.length) | 0]))
        .join("");
      rafRef.current = requestAnimationFrame(frame);
    };
    rafRef.current = requestAnimationFrame(frame);
  }, [text, duration]);

  const settle = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    if (spanRef.current) spanRef.current.textContent = text;
  }, [text]);

  /* Hover triggers, attached to the closest interactive parent so the
     scramble fires even when the pointer is over padding. */
  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;
    const parent = el.closest("a, button") || el.parentElement;
    if (!parent) return;
    parent.addEventListener("mouseenter", scramble);
    parent.addEventListener("mouseleave", settle);
    return () => {
      parent.removeEventListener("mouseenter", scramble);
      parent.removeEventListener("mouseleave", settle);
      cancelAnimationFrame(rafRef.current);
    };
  }, [scramble, settle]);

  /* One decode pass on mount so section text lands "detected". */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    scramble();
  }, [scramble]);

  return (
    <span ref={spanRef} className={className}>
      {text}
    </span>
  );
}