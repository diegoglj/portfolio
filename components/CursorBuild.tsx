"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/* Ghost-cursor "interface construction":
   - On entry: once the hero entrance settles, an autonomous cursor
     traces construction strokes around the header rule, the hero
     eyebrow, the name underline and the primary CTA — then the
     strokes fade and the interface stands on its own.
   - On scroll: each section label's hairline rule is redrawn by the
     cursor as the section enters the viewport (once per section).

   The native cursor AND the detection reticle yield (.build-active)
   while a stroke is being traced, so only one pointer exists at a
   time. Disabled for coarse pointers and reduced motion. */

const SVG_NS = "http://www.w3.org/2000/svg";
const HALF = 11; // half the 22px cursor box — centers it on a point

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

    const linePath = (x1: number, y1: number, x2: number, y2: number) =>
      `M ${x1} ${y1} L ${x2} ${y2}`;

    const rectPath = (x: number, y: number, w: number, h: number) =>
      `M ${x} ${y} H ${x + w} V ${y + h} H ${x} Z`;

    /* ── Entry sequence ─────────────────────────────────────────── */
    const header = document.querySelector(".site-header");
    const eyebrow = document.querySelector(".hero-eyebrow");
    const name = document.querySelector(".hero-name-split");
    const cta = document.querySelector(".hero-cta-row .cta-primary");
    if (!header || !eyebrow || !name || !cta) return;

    const hr = header.getBoundingClientRect();
    const er = eyebrow.getBoundingClientRect();
    const nr = name.getBoundingClientRect();
    const cr = cta.getBoundingClientRect();
    const vw = window.innerWidth;

    busy = true;
    gsap.set(cursor, { x: -60, y: -60 });

    const tl = gsap.timeline({
      delay: 1.2, // let the hero entrance settle first
      onComplete: () => {
        strokes.forEach((p) => p.remove());
        strokes.length = 0;
        setActive(false);
        busy = false;
      },
    });

    tl.call(() => setActive(true));

    /* One step: glide the cursor to the stroke start, then trace it. */
    const step = (
      x: number,
      y: number,
      d: string,
      len: number,
      moveDur = 0.35,
      drawDur = 0.5,
    ) => {
      tl.to(cursor, { x: x - HALF, y: y - HALF, duration: moveDur, ease: "power2.inOut" });
      const p = addStroke(d, len);
      tl.to(p, { strokeDashoffset: 0, duration: drawDur, ease: "power2.out" }, "-=0.28");
    };

    /* 1 — hairline under the header */
    const hY = hr.bottom + 8;
    step(24, hY, linePath(24, hY, vw - 24, hY), vw - 48, 0.45, 0.55);

    /* 2 — frame the availability eyebrow */
    step(
      er.left,
      er.top,
      rectPath(er.left, er.top, er.width, er.height),
      2 * (er.width + er.height),
    );

    /* 3 — underline the name */
    const nY = nr.bottom + 12;
    step(nr.left, nY, linePath(nr.left, nY, nr.left + nr.width, nY), nr.width, 0.4, 0.6);

    /* 4 — frame the primary CTA */
    step(
      cr.left,
      cr.top,
      rectPath(cr.left, cr.top, cr.width, cr.height),
      2 * (cr.width + cr.height),
    );

    /* hold, dissolve, exit */
    tl.to({}, { duration: 0.5 });
    tl.to(strokes, {
      opacity: 0,
      duration: 0.45,
      ease: "power1.out",
      stagger: 0.05,
    });
    tl.to(cursor, { x: vw + 60, y: -60, duration: 0.5, ease: "power2.in" }, "<");
    tl.call(() => setActive(false));

    /* ── Scroll draws: section rules traced as they enter view ──── */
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
            x: r.left - HALF,
            y: y - HALF,
            duration: 0.25,
            ease: "power2.inOut",
          });
          tl2.to(p, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" }, "-=0.1");
          tl2.to({}, { duration: 0.35 }); // hold before dissolving
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll(".section-label").forEach((el) => io.observe(el));

    return () => {
      tl.kill();
      io.disconnect();
      strokes.forEach((p) => p.remove());
      setActive(false);
      busy = false;
    };
  }, []);

  return (
    <>
      <svg ref={svgRef} className="build-overlay" aria-hidden="true" />
      <div ref={cursorRef} className="ghost-cursor" aria-hidden="true">
        <span className="gc-corner gc-tl" />
        <span className="gc-corner gc-tr" />
        <span className="gc-corner gc-bl" />
        <span className="gc-corner gc-br" />
        <span className="gc-dot" />
        <span className="gc-label">BUILD</span>
      </div>
    </>
  );
}