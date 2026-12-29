"use client";

/* V3 Studio controls — the only client JS on the route:
   1. ShortcutKeys: wired kbd hints (S/P/R/C jump to sections),
      Raycast-launcher move. Buttons also work by click.
   2. MotionPause: explicit pause for every looping animation
      (status dot pulse, terminal cursor), on top of
      prefers-reduced-motion. */

import { useEffect, useState } from "react";

const TARGETS = [
  { key: "s", href: "#skills", label: "stack" },
  { key: "p", href: "#process", label: "ships" },
  { key: "r", href: "#releases", label: "releases" },
  { key: "c", href: "#contact", label: "contact" },
] as const;

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

export function ShortcutKeys() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      const hit = TARGETS.find((t) => t.key === event.key.toLowerCase());
      if (!hit) return;
      event.preventDefault();
      scrollTo(hit.href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <p className="v3-shortcuts" aria-label="Atajos de teclado">
      <span className="v3-short-label">shortcuts</span>
      {TARGETS.map((t) => (
        <button
          key={t.key}
          type="button"
          className="v3-kbd"
          onClick={() => scrollTo(t.href)}
        >
          <kbd>{t.key.toUpperCase()}</kbd>
          <span>{t.label}</span>
        </button>
      ))}
    </p>
  );
}

export function MotionPause() {
  const [off, setOff] = useState(false);

  useEffect(() => {
    if (off) {
      document.documentElement.dataset.v3Motion = "off";
    } else {
      delete document.documentElement.dataset.v3Motion;
    }
  }, [off]);

  useEffect(
    () => () => {
      delete document.documentElement.dataset.v3Motion;
    },
    [],
  );

  return (
    <button
      type="button"
      className="v3-motion"
      aria-pressed={off}
      onClick={() => setOff((v) => !v)}
    >
      motion: {off ? "off" : "on"}
    </button>
  );
}
