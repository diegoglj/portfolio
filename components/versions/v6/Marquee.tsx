"use client";

import { useState } from "react";

/**
 * V6 marquee (Integrated Bio's `block-marquee-text` move): fluid giant text
 * on a continuous loop, with the reference's pause/play control so the
 * motion is accessible. Under reduced-motion the CSS stops the loop and the
 * control hides itself.
 */
export default function Marquee({ text }: { text: string }) {
  const [paused, setPaused] = useState(false);
  const unit = `${text}${text}${text}`;

  return (
    <div className="v6-marquee" data-paused={paused ? "" : undefined}>
      <div className="v6-marquee-track" aria-hidden="true">
        <span>{unit}</span>
        <span>{unit}</span>
      </div>
      <button
        type="button"
        className="v6-marquee-toggle"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Reanudar marquesina" : "Pausar marquesina"}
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