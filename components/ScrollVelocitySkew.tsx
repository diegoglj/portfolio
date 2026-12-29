"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/* ─────────────────────────────────────────────────────────────
   ScrollVelocitySkew — global polish layer.

   Fast scrolls give any [data-skew] block a tiny ±2° lean; when the
   scroll settles the block springs flat again. The lean is invisible
   to the eye but reads as physical, "weighty" motion.

   Velocity is derived from the window scroll position (px/sec) inside
   the GSAP ticker — it never touches the Lenis instance or its
   physics, and needs no ScrollTrigger internals.

   IMPORTANT — what gets [data-skew]: only transform-free, non-sticky,
   non-pinned editorial prose blocks. Never section frames, sticky
   shells, or the physics pit.
   ───────────────────────────────────────────────────────────── */

const MAX_SKEW = 2; // degrees
const SMOOTHING = 0.12; // velocity low-pass
const SETTLE = 0.02; // below this px/frame the skew springs home

export default function ScrollVelocitySkew() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-skew]"));
    if (blocks.length === 0) return;

    let lastY = window.scrollY;
    let velocity = 0; // px per frame, smoothed
    const states = blocks.map(() => ({ current: 0, target: 0 }));

    const tick = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      velocity += (delta - velocity) * SMOOTHING;

      /* Map velocity to a lean, clamped to ±MAX_SKEW degrees. */
      const lean = Math.max(-MAX_SKEW, Math.min(MAX_SKEW, velocity * 0.08));

      blocks.forEach((_, i) => {
        const s = states[i];
        s.target = Math.abs(velocity) < SETTLE ? 0 : lean;
        s.current += (s.target - s.current) * 0.15;
      });

      /* Write transforms through GSAP's cache so nothing else fights us. */
      blocks.forEach((el, i) => {
        gsap.set(el, { skewX: states[i].current });
      });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      blocks.forEach((el) => gsap.set(el, { skewX: 0 }));
    };
  }, []);

  return null;
}
