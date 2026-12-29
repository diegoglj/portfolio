"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
 * Neural field — a field of nodes (neurons) wired k-NN (dependencies) that
 * behaves as a spring system: each node is pulled to its home position, and
 * the cursor displaces nearby nodes with a falloff force. The field settles
 * back with damping — physics, not animation.
 *
 * Parameterized so it can back the hero (fewer nodes, gold tint, ambient
 * drift) or run as the /lab experiment (denser, teal, interactive).
 */

interface NeuralFieldProps {
  nodeCount?: number;
  /* Static tint override. When omitted, the field runs the color ramp:
     the monochrome page stays black/white and this animation is the
     only color presence (client direction, Dec 2026). */
  pointColor?: number;
  edgeColor?: number;
  pointOpacity?: number;
  edgeOpacity?: number;
  className?: string;
  /* Ambient camera drift + pointer parallax on/off (hero: on, lab: on) */
  ambient?: boolean;
}

const DEFAULTS = {
  nodeCount: 110,
  kNearest: 3,
  fieldRadius: 3.1,
  spring: 0.022,
  damping: 0.9,
  cursorRadius: 2.3,
  cursorForce: 0.05,
};

/* Color ramp: slow cycle ice → violet → amber → sea, ~26s per lap.
   Edges run half a cycle offset from the points for depth. */
const CYCLE = 26;
const POINT_STOPS = [0x9dc0ff, 0xc9a8ff, 0xffcf8f, 0x86d9cf].map(
  (h) => new THREE.Color(h)
);
const EDGE_STOPS = [0x5f74d8, 0x8a5fd8, 0xd89a4a, 0x3f9a8d].map(
  (h) => new THREE.Color(h)
);

export default function NeuralField({
  nodeCount = DEFAULTS.nodeCount,
  pointColor,
  edgeColor,
  pointOpacity = 0.9,
  edgeOpacity = 0.32,
  className = "",
  ambient = true,
}: NeuralFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animated = pointColor === undefined;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      /* No WebGL context (headless, ancient browsers): the field is
         decorative — hide silently instead of throwing into the console. */
      canvas.style.display = "none";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    // ---- node state: home (rest), pos (current), vel ----
    const home = new Float32Array(nodeCount * 3);
    const pos = new Float32Array(nodeCount * 3);
    const vel = new Float32Array(nodeCount * 3);

    // Fibonacci sphere, flattened into a lens — reads as a neural sheet,
    // not a ball.
    const golden = Math.PI * (3 - Math.sqrt(5));
    const R = DEFAULTS.fieldRadius;
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      home[i * 3] = Math.cos(theta) * r * R;
      home[i * 3 + 1] = y * r * R * 0.6;
      home[i * 3 + 2] = Math.sin(theta) * r * R * 0.55;
      pos[i * 3] = home[i * 3];
      pos[i * 3 + 1] = home[i * 3 + 1];
      pos[i * 3 + 2] = home[i * 3 + 2];
    }

    // ---- k-NN edges (static topology on home positions) ----
    const edgeSet = new Set<string>();
    const edgePairs: [number, number][] = [];
    for (let i = 0; i < nodeCount; i++) {
      const dists: { j: number; d: number }[] = [];
      for (let j = 0; j < nodeCount; j++) {
        if (j === i) continue;
        const dx = home[i * 3] - home[j * 3];
        const dy = home[i * 3 + 1] - home[j * 3 + 1];
        const dz = home[i * 3 + 2] - home[j * 3 + 2];
        dists.push({ j, d: dx * dx + dy * dy + dz * dz });
      }
      dists.sort((a, b) => a.d - b.d);
      for (let k = 0; k < Math.min(DEFAULTS.kNearest, nodeCount - 1); k++) {
        const j = dists[k].j;
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          edgePairs.push([Math.min(i, j), Math.max(i, j)]);
        }
      }
    }

    // ---- points geometry ----
    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const pointMat = new THREE.PointsMaterial({
      color: pointColor ?? POINT_STOPS[0].getHex(),
      size: 0.075,
      transparent: true,
      opacity: pointOpacity,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(pointGeo, pointMat));

    // ---- edges geometry (positions refreshed every frame) ----
    const edgePos = new Float32Array(edgePairs.length * 6);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePos, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: edgeColor ?? EDGE_STOPS[0].getHex(),
      transparent: true,
      opacity: edgeOpacity,
    });
    scene.add(new THREE.LineSegments(edgeGeo, edgeMat));

    /* color ramp helper: interpolate the stops over CYCLE seconds */
    const tmp = new THREE.Color();
    function ramp(stops: THREE.Color[], time: number, target: THREE.Color) {
      const n = stops.length;
      const x = (time / CYCLE) * n;
      const i = Math.floor(x) % n;
      target.copy(stops[i]).lerp(stops[(i + 1) % n], x - Math.floor(x));
    }

    // ---- cursor state (NDC → world plane) ----
    const mouse = { x: 0, y: 0, active: false };
    function onPointer(e: PointerEvent) {
      const el = canvasRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
    }
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });

    function resize() {
      const el = canvasRef.current;
      if (!el) return;
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // ---- simulation ----
    let raf = 0;
    let t = 0;

    function step() {
      const cx = mouse.active ? mouse.x * 4.6 : 0;
      const cy = mouse.active ? mouse.y * 2.9 : 0;

      for (let i = 0; i < nodeCount; i++) {
        const ix = i * 3;
        // spring toward home
        vel[ix] += (home[ix] - pos[ix]) * DEFAULTS.spring;
        vel[ix + 1] += (home[ix + 1] - pos[ix + 1]) * DEFAULTS.spring;
        vel[ix + 2] += (home[ix + 2] - pos[ix + 2]) * DEFAULTS.spring;

        // cursor displacement with falloff
        if (mouse.active) {
          const dx = pos[ix] - cx;
          const dy = pos[ix + 1] - cy;
          const dz = pos[ix + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < DEFAULTS.cursorRadius * DEFAULTS.cursorRadius && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const f = (1 - d / DEFAULTS.cursorRadius) * DEFAULTS.cursorForce;
            vel[ix] += (dx / d) * f;
            vel[ix + 1] += (dy / d) * f;
            vel[ix + 2] += (dz / d) * f;
          }
        }

        vel[ix] *= DEFAULTS.damping;
        vel[ix + 1] *= DEFAULTS.damping;
        vel[ix + 2] *= DEFAULTS.damping;

        pos[ix] += vel[ix];
        pos[ix + 1] += vel[ix + 1];
        pos[ix + 2] += vel[ix + 2];
      }

      pointGeo.attributes.position.needsUpdate = true;

      for (let e = 0; e < edgePairs.length; e++) {
        const [a, b] = edgePairs[e];
        const o = e * 6;
        edgePos[o] = pos[a * 3];
        edgePos[o + 1] = pos[a * 3 + 1];
        edgePos[o + 2] = pos[a * 3 + 2];
        edgePos[o + 3] = pos[b * 3];
        edgePos[o + 4] = pos[b * 3 + 1];
        edgePos[o + 5] = pos[b * 3 + 2];
      }
      edgeGeo.attributes.position.needsUpdate = true;

      // the color animation: only color presence on the monochrome page
      if (animated) {
        const time = performance.now() / 1000;
        ramp(POINT_STOPS, time, tmp);
        pointMat.color.copy(tmp);
        ramp(EDGE_STOPS, time + CYCLE / 2, tmp);
        edgeMat.color.copy(tmp);
      }

      // gentle camera drift + mouse parallax
      if (ambient) {
        t += 0.016;
        camera.position.x +=
          (Math.sin(t * 0.22) * 0.5 + (mouse.active ? mouse.x * 0.6 : 0) - camera.position.x) * 0.03;
        camera.position.y +=
          (Math.cos(t * 0.17) * 0.3 + (mouse.active ? mouse.y * 0.35 : 0) - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      raf = requestAnimationFrame(step);
    }

    if (reduced) {
      // static render: one frame, no loop
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerleave", onLeave);
      pointGeo.dispose();
      edgeGeo.dispose();
      pointMat.dispose();
      edgeMat.dispose();
      renderer.dispose();
    };
  }, [nodeCount, pointColor, edgeColor, pointOpacity, edgeOpacity, ambient]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
