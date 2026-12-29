import React from "react";
import assets from "./assets.json";
import "./style.css";

/** Each strip is a repeated set of six original showcase images.
 * Motion is deliberately independent of pointer state, as on the source. */
function ShowcaseStrip({ start, reverse = false }: { start: number; reverse?: boolean }) {
  const cards = assets.slice(start, start + 6);
  return (
    <div className="showcase-strip">
      <div className={`ticker ${reverse ? "ticker-reverse" : ""}`}>
        {[0, 1, 2].map((copy) => (
          <div className="card-set" key={copy} aria-hidden={copy !== 1}>
            {cards.map((asset, i) => (
              <div
                className={`site-card ${(start === 0 ? i % 2 === 0 : i % 2 === 1) ? "wide" : "narrow"}`}
                key={i}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- verbatim capture: plain <img> on assets.21st.dev, no optimizer wrapper */}
                <img
                  src={`https://assets.21st.dev/42nd/studio/d9c6aee35f02cd306a8b4d22659706bbdd888772e3ca72a8a8b8af444c7d082d/assets/${start + i}.${start + i === 5 ? "jpg" : "png"}`}
                  alt={asset.alt}
                  style={{ objectPosition: asset.position }}
                  draggable="false"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <main>
      <section className="shipped-section" aria-labelledby="shipped-title">
        <header className="section-header">
          <h2 id="shipped-title">Shipped with Framer</h2>
          <a className="gallery-link" href="https://www.framer.com/community/gallery/">
            See Framer sites
          </a>
        </header>
        <div className="gallery">
          <ShowcaseStrip start={0} />
          <ShowcaseStrip start={6} reverse />
        </div>
      </section>
    </main>
  );
}
