"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import NeuralField from "./NeuralField";
import { HoverScrambleText } from "./ui/HoverScrambleText";
import { TerminalHighlight } from "./ui/TerminalHighlight";
import { NAME, ROLE, EYEBROW, TAGLINE_HEAD, TAGLINE_HL, HERO_CTA, CONTACT } from "@/lib/data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* Hero — a 300vh runway with a viewport-height sticky shell.
   The name splits into per-character spans (display face 800, gold on
   hover); a gold neural field breathes behind it. Dual CTAs (editorial
   move) sit under the tagline. Scrolling scrubs the exit: characters
   lift away from the center and the field dims as the statement takes
   over. */

const WORDS = NAME.split(" ");

export default function Hero() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const fieldWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Entrance — timed, not scrubbed */
      const entrance = gsap.timeline();
      entrance
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
        )
        .fromTo(
          ".hero-char",
          { yPercent: 26, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.055, ease: "power4.out" },
          "-=0.35",
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.5",
        )
        .fromTo(".hero-scroll-cue", { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.3");

      /* Runway scrub — fixed ends, immediateRender off so the entrance
         and the exit never fight over the same characters. */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runwayRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
      tl.fromTo(
        ".hero-char",
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -38,
          opacity: 0,
          stagger: { each: 0.02, from: "center" },
          ease: "power2.in",
          immediateRender: false,
        },
        0.45,
      );
      tl.fromTo(
        ".hero-sub",
        { opacity: 1 },
        { opacity: 0, ease: "power2.in", immediateRender: false },
        0.3,
      );
      tl.fromTo(
        fieldWrapRef.current,
        { opacity: 1 },
        { opacity: 0.08, ease: "none", immediateRender: false },
        0,
      );
      tl.fromTo(
        ".hero-scroll-cue",
        { opacity: 1 },
        { opacity: 0, ease: "none", immediateRender: false },
        0,
      );
    });
  }, { scope: runwayRef });

  return (
    <div ref={runwayRef} className="hero-runway">
      <div className="hero-sticky">
        <div ref={fieldWrapRef} className="hero-field">
          <NeuralField
            nodeCount={400}
            pointColor={0xc9a852}
            edgeColor={0x8a7440}
            pointOpacity={0.45}
            edgeOpacity={0.16}
            className="h-full w-full"
          />
        </div>

        <div className="hero-inner">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            {EYEBROW}
          </span>

          <h1 className="hero-name-split" aria-label={NAME}>
            {WORDS.map((word, wi) => (
              <span key={word} className="hero-char-group" aria-hidden="true">
                {[...word].map((ch, ci) => (
                  <span key={`${word}-${ci}`} className="hero-char">
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="hero-sub">
            <p className="hero-role">
              <HoverScrambleText text={ROLE} />
            </p>
            <p className="hero-tagline">
              {TAGLINE_HEAD} <TerminalHighlight>{TAGLINE_HL}</TerminalHighlight>.
            </p>
            <div className="hero-cta-row">
              <a
                className="cta-btn cta-primary"
                href={`mailto:${CONTACT.email}`}
                data-cursor-label="EMAIL"
              >
                {HERO_CTA.primary}
              </a>
              <a className="cta-btn" href="#skills" data-cursor-label="STACK">
                {HERO_CTA.ghost} ↓
              </a>
            </div>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span className="bar" />
          <span>scroll</span>
        </div>
      </div>
    </div>
  );
}