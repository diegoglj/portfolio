"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/* Figma-style multiplayer build: a named ghost cursor ("DIEGO") walks
   the page placing interface items. On entry, each hero element gets a
   selection frame with corner handles while it settles into place — the
   read is "someone is adding these items to the canvas". On scroll, each
   section's hairline rule is traced as it enters view.

   The native cursor AND the detection reticle yield (.build-active)
   while a stroke is being traced, so only one pointer exists at a time.
   Disabled for coarse pointers and reduced motion. */

const SVG_NS = "http://www.w3.org/2000/svg";
const CURSOR_NAME = "DIEGO";
/* Arrow tip sits at (1,1) of the 14×18 svg — offset so the tip lands
   exactly on the target point. */
const TIP = 1;

export default function CursorBuild() {
  const svgRef = useRef<SVGSVGElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const svg = svgRef.current;
    const cursor = cursorRef.current;
    if (!svg || !cursor) return;

    let busy = false; // load sequence or a scroll draw is running
    const strokes: SVGPathElement[] = [];
    const handles: SVGRectElement[] = [];

    const setActive = (on: boolean) => {
      document.documentElement.classList.toggle("build-active", on);
      cursor.classList.toggle("is-on", on);
    };

    const addStroke = (d: string, length: number) => {
      const p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      p.setAttribute("class", "build-stroke");
      p.setAttribute("stroke-dasharray", `${length}`);
      p.setAttribute("stroke-dashoffset", `${length}`);
      svg.appendChild(p);
      strokes.push(p);
      return p;
    };

    const addHandle = (x: number, y: number) => {
      const r = document.createElementNS(SVG_NS, "rect");
      r.setAttribute("x", `${x - 2.5}`);
      r.setAttribute("y", `${y - 2.5}`);
      r.setAttribute("width", "5");
      r.setAttribute("height", "5");
      r.setAttribute("class", "build-handle");
      r.setAttribute("opacity", "0");
      svg.appendChild(r);
      handles.push(r);
      return r;
    };

    const linePath = (x1: number, y1: number, x2: number, y2: number) =>
      `M ${x1} ${y1} L ${x2} ${y2}`;

    const rectPath = (x: number, y: number, w: number, h: number) =>
      `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;

    /* ── Selection frame: gold rect + corner handles + settle pulse ── */
    const frame = (el: Element, tl: gsap.core.Timeline) => {
      const r = el.getBoundingClientRect();
      const pad = 6;
      const x = r.left - pad;
      const y = r.top - pad;
      const w = r.width + pad * 2;
      const h = r.height + pad * 2;

      const rect = addStroke(rectPath(x, y, w, h), 2 * (w + h));
      const hs = [
        addHandle(x, y),
        addHandle(x + w, y),
        addHandle(x, y + h),
        addHandle(x + w, y + h),
      ];

      tl.to(cursor, { x: x - TIP, y: y - TIP, duration: 0.3, ease: "power2.inOut" });
      tl.to(rect, { strokeDashoffset: 0, duration: 0.28, ease: "power2.out" }, "-=0.15");
      tl.to(hs, { opacity: 1, duration: 0.14, stagger: 0.03 }, "-=0.1");
      /* the item "lands" as the frame confirms it */
      tl.fromTo(
        el,
        { opacity: 0.55, scale: 0.99 },
        { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" },
        "<",
      );
      tl.to({}, { duration: 0.35 });
      tl.to([rect, ...hs], { opacity: 0, duration: 0.25, ease: "power1.out" });
      tl.call(() => {
        rect.remove();
        hs.forEach((hEl) => hEl.remove());
      });
    };

    /* ── Entry sequence: DIEGO places the hero items ─────────────── */
    const targets = [".hero-eyebrow", ".hero-name-split", ".hero-cta-row"]
      .map((s) => document.querySelector(s))
      .filter((el): el is Element => el !== null);
    if (!targets.length) return;

    busy = true;
    gsap.set(cursor, { x: -60, y: -60 });

    const tl = gsap.timeline({
      delay: 1.6, // let the hero entrance finish first
      onComplete: () => {
        strokes.forEach((p) => p.remove());
        handles.forEach((h) => h.remove());
        strokes.length = 0;
        handles.length = 0;
        setActive(false);
        busy = false;
      },
    });

    tl.call(() => setActive(true));
    for (const el of targets) frame(el, tl);
    tl.to(cursor, {
      x: window.innerWidth + 60,
      y: -60,
      duration: 0.45,
      ease: "power2.in",
    });
    tl.call(() => setActive(false));

    /* ── Scroll draws: section rules traced as they enter view ────── */
    const drawn = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || busy || drawn.has(entry.target)) continue;
          const rule = (entry.target as HTMLElement).querySelector(".rule");
          if (!rule) continue;
          const r = rule.getBoundingClientRect();
          if (r.width < 4) continue;
          drawn.add(entry.target);

          const y = r.top + r.height / 2;
          busy = true;
          setActive(true);

          const p = addStroke(linePath(r.left, y, r.right, y), r.right - r.left);
          const tl2 = gsap.timeline({
            onComplete: () => {
              gsap.to(p, {
                opacity: 0,
                duration: 0.3,
                onComplete: () => {
                  p.remove();
                  const i = strokes.indexOf(p);
                  if (i >= 0) strokes.splice(i, 1);
                },
              });
              setActive(false);
              busy = false;
            },
          });
          tl2.to(cursor, {
            x: r.left - TIP,
            y: y - TIP,
            duration: 0.25,
            ease: "power2.inOut",
          });
          tl2.to(p, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" }, "-=0.1");
          tl2.to({}, { duration: 0.35 });
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll(".section-label").forEach((el) => io.observe(el));

    return () => {
      tl.kill();
      io.disconnect();
      strokes.forEach((p) => p.remove());
      handles.forEach((h) => h.remove());
      setActive(false);
      busy = false;
    };
  }, []);

  return (
    <>
      <svg ref={svgRef} className="build-overlay" aria-hidden="true" />
      <div ref={cursorRef} className="ghost-cursor" aria-hidden="true">
        <svg className="gc-arrow" viewBox="0 0 14 18" width="14" height="18">
          <path d="M1 1 L1 14.6 L4.4 11.6 L6.6 17 L9.3 15.9 L7.1 10.6 L11.6 10.6 Z" />
        </svg>
        <span className="gc-flag">{CURSOR_NAME}</span>
      </div>
    </>
  );
}