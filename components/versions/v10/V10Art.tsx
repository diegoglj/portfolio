/* V10 Blueprint — propio line-art SVG.
   Inspiration: the template's blueprint plates (halftone curves, wireframe
   globes, dimension ticks, collaborator cursors). Every glyph below is
   drawn from scratch here — no template assets, no copied code. */

type ArtProps = { className?: string };

/* 4-point sparkle, like the template's inline ✦ */
export function GlyphStar({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 1.2c1.15 6.3 4.35 9.5 10.65 10.65C16.35 13 13.15 16.2 12 22.5 10.85 16.2 7.65 13 1.35 11.85 7.65 10.7 10.85 7.5 12 1.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* interlocked rings — the template's ⊚ mark */
export function GlyphRings({ className }: ArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 50 28"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <circle cx="17" cy="14" r="11.5" />
      <circle cx="33" cy="14" r="11.5" />
    </svg>
  );
}

/* almond eye with iris — the template's inline eye */
export function GlyphEye({ className }: ArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 50 28"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M2 14C10 4.5 40 4.5 48 14 40 23.5 10 23.5 2 14Z" />
      <circle cx="25" cy="14" r="6.4" />
      <circle cx="25" cy="14" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* Figma-style pointer for the fake collaborator cursors */
export function CursorArrow({ className }: ArtProps) {
  return (
    <svg className={className} viewBox="0 0 20 24" aria-hidden="true" focusable="false">
      <path
        d="M2 1.5 16.4 12 9.9 13.2 13.4 20.6 10.6 22 7.2 14.6 2 18.2Z"
        fill="currentColor"
        stroke="#fff"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/* wireframe globe — own geometry: circle + meridians + parallels */
export function GlobeWire({ className }: ArtProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="60" cy="60" r="55" />
      <ellipse cx="60" cy="60" rx="18" ry="55" />
      <ellipse className="v10-amb" cx="60" cy="60" rx="38" ry="55" strokeDasharray="5 4" />
      <ellipse cx="60" cy="60" rx="55" ry="18" />
      <ellipse cx="60" cy="60" rx="55" ry="38" />
      <path d="M5 60h110" strokeDasharray="2 5" />
      <path d="M60 3v6M60 111v6M3 60h6M111 60h6" />
    </svg>
  );
}

/* halftone sphere — dot rings with a light falloff from upper-left.
   Deterministic: same output every render, no randomness. */
export function HalftoneSphere({ className }: ArtProps) {
  const dots: { x: number; y: number; r: number }[] = [];
  for (let ring = 0; ring < 9; ring++) {
    const r = 9 + ring * 5.6;
    const count = Math.max(6, Math.round(r * 0.85));
    for (let k = 0; k < count; k++) {
      const a = (k / count) * Math.PI * 2 + ring * 0.35;
      const x = 60 + r * Math.cos(a);
      const y = 60 + r * Math.sin(a) * 0.96;
      const d = Math.hypot(x - 44, y - 44);
      const rad = Math.max(0.5, Math.min(2.6, 2.7 - d / 34));
      dots.push({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, r: Math.round(rad * 10) / 10 });
    }
  }
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="currentColor" />
      ))}
    </svg>
  );
}

/* blueprint plate line-art: halftone gesture curve, crosshairs,
   dimension arrow and leader line to a node — own composition. */
export function PlateArt({ className }: ArtProps) {
  const dots: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i <= 44; i++) {
    const t = i / 44;
    /* quadratic bézier (40,262) → (180,110) → (344,182) */
    const x = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 180 + t * t * 344;
    const y = (1 - t) * (1 - t) * 262 + 2 * (1 - t) * t * 110 + t * t * 182;
    const r = 1.1 + 1.1 * Math.abs(Math.sin(t * 9.7));
    dots.push({ x: Math.round(x), y: Math.round(y), r: Math.round(r * 10) / 10 });
  }
  return (
    <svg
      className={className}
      viewBox="0 0 396 363"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="currentColor" stroke="none" />
      ))}
      {/* crosshairs */}
      <path d="M112 142v20M102 152h20" />
      <path d="M246 84v16M238 92h16" />
      {/* dimension arrow */}
      <path d="M296 52h84M296 48v8M380 48v8" />
      {/* leader line to node */}
      <path d="M312 118h64" />
      <rect x="376" y="114" width="8" height="8" />
      {/* rotation gesture arc */}
      <path d="M52 96a34 34 0 0 0 6 52" strokeDasharray="3 4" />
      <path d="M58 148l-8-4m8 4-2-9" />
    </svg>
  );
}

/* project plate art — six deterministic variants, own geometry */
export function CardArt({ variant, className }: { variant: number; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
  } as const;
  switch (variant % 6) {
    case 0: {
      /* node graph */
      const nodes = [
        [42, 62],
        [92, 38],
        [140, 82],
        [98, 132],
        [190, 58],
        [222, 122],
        [160, 152],
      ];
      const edges = [
        [0, 1],
        [0, 2],
        [1, 2],
        [2, 3],
        [2, 4],
        [4, 5],
        [3, 6],
        [6, 5],
      ];
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false" {...common}>
          {edges.map(([a, b], i) => (
            <path key={i} d={`M${nodes[a][0]} ${nodes[a][1]}L${nodes[b][0]} ${nodes[b][1]}`} />
          ))}
          {nodes.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4.5 : 2.6} fill="var(--v10-paper)" />
          ))}
          <path d="M244 30v14M237 37h14" />
        </svg>
      );
    }
    case 1: {
      /* circuit traces */
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false" {...common}>
          <path d="M12 44h72v62h70v-46h94" />
          <path d="M30 164h96v-42" />
          <path d="M154 60v-24h64" />
          <circle cx="84" cy="44" r="2.6" />
          <circle cx="84" cy="106" r="2.6" />
          <circle cx="154" cy="106" r="2.6" />
          <circle cx="126" cy="122" r="2.6" />
          <rect x="238" y="32" width="9" height="9" />
          <path d="M20 190h236" strokeDasharray="2 5" />
        </svg>
      );
    }
    case 2: {
      /* waveform + axis */
      const pts: string[] = [];
      for (let x = 10; x <= 266; x += 6) {
        const y = 104 + Math.sin(x / 16) * 40 * Math.sin(x / 260 + 0.4);
        pts.push(`${x},${Math.round(y * 10) / 10}`);
      }
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false" {...common}>
          <path d="M10 104h256" strokeDasharray="2 5" />
          <polyline points={pts.join(" ")} strokeWidth="1.4" />
          <path d="M10 30v14M10 37h10M266 160v-14m-10 7h10" />
        </svg>
      );
    }
    case 3: {
      /* contour rings */
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false" {...common}>
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              cx="138"
              cy="104"
              rx={26 + i * 22}
              ry={15 + i * 13}
              transform="rotate(-8 138 104)"
              strokeDasharray={i === 2 ? "4 4" : undefined}
            />
          ))}
          <path d="M138 96v16M130 104h16" />
        </svg>
      );
    }
    case 4: {
      /* dot matrix with modulated radius */
      const dots: { x: number; y: number; r: number }[] = [];
      for (let i = 0; i < 12; i++) {
        for (let j = 0; j < 8; j++) {
          const r = 0.8 + 1.7 * Math.abs(Math.sin((i * 7 + j * 13) / 9));
          dots.push({ x: 16 + i * 22, y: 18 + j * 24, r: Math.round(r * 10) / 10 });
        }
      }
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false">
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="currentColor" />
          ))}
        </svg>
      );
    }
    default: {
      /* cluster + leader */
      return (
        <svg className={className} viewBox="0 0 276 207" aria-hidden="true" focusable="false" {...common}>
          <circle cx="76" cy="86" r="27" />
          <circle cx="152" cy="58" r="15" />
          <circle cx="202" cy="124" r="31" strokeDasharray="4 4" />
          <circle cx="112" cy="152" r="11" />
          <path d="M76 86 34 34" />
          <rect x="28" y="28" width="8" height="8" />
          <path d="M202 124h48" />
          <path d="M232 60v14M225 67h14" />
        </svg>
      );
    }
  }
}