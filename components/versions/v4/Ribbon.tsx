"use client";

import { useState } from "react";

/**
 * V4 hero ribbon: the reference's soft strip crossing the hero, alive by
 * alternating between its two tones (green ↔ salmon). The tone cycle is a
 * continuous animation, so it carries a pause control (same pattern as
 * v6's Marquee). Under reduced-motion the CSS freezes the ribbon in its
 * green state and the control hides itself.
 */
export default function Ribbon() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="v4-ribbon" data-paused={paused ? "" : undefined}>
      <div className="v4-ribbon-strip" aria-hidden="true">
        <span className="v4-ribbon-tone v4-ribbon-green" />
        <span className="v4-ribbon-tone v4-ribbon-salmon" />
      </div>
      <button
        type="button"
        className="v4-ribbon-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar cinta" : "Pausar cinta"}
      >
        {paused ? (
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
            <path d="M0 0 L10 6 L0 12 Z" />
          </svg>
        ) : (
          <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
            <rect x="0" y="0" width="3.5" height="12" />
            <rect x="6.5" y="0" width="3.5" height="12" />
          </svg>
        )}
      </button>
    </div>
  );
}