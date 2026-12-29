"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { SKILLS } from "@/lib/data";

/* matter-js is the heaviest client dependency and the pit sits below
   the fold — load it only when the section nears the viewport, and
   hold the layout height with a placeholder so nothing shifts. */
const GravityPit = dynamic(() => import("../GravityPit"), { ssr: false });

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section-wrap" id="skills" ref={ref}>
      <div className="section-label">
        <span className="num">02</span>
        <span>Stack</span>
        <span className="rule" aria-hidden="true" />
      </div>

      <p className="intro-para" data-skew>
        El stack real, no el aspiracional — 34 keywords curadas del graph de
        LinkedIn. Arrástralo: la física lo suelta y el reset lo devuelve a
        orden. Los últimos tres son el legado: Fortran, CFD y modelado
        matemático de la UIS.
      </p>

      {near ? (
        <GravityPit pills={SKILLS} />
      ) : (
        <div className="gravity-pit" aria-hidden="true" />
      )}
    </section>
  );
}