"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
 * Neural field — experiment 01.
 * A field of nodes (neurons) wired k-NN (dependencies) that behaves as a
 * spring system: each node is pulled to its home position, and the cursor
 * displaces nearby nodes with a falloff force. The field settles back
 * with damping — physics, not animation.
 */

const NODE_COUNT = 110;
const K_NEAREST = 3;
const FIELD_RADIUS = 3.1;
const SPRING = 0.022; // pull toward home per frame
const DAMPING = 0.9; // velocity decay per frame
const CURSOR_RADIUS = 2.3;
const CURSOR_FORCE = 0.05;

export default function Lab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    // ---- node state: home (rest), pos (current), vel ----
    const home = new Float32Array(NODE_COUNT * 3);
    const pos = new Float32Array(NODE_COUNT * 3);
    const vel = new Float32Array(NODE_COUNT * 3);

    // Fibonacci sphere, flattened into a lens — reads as a neural sheet,
    // not a ball.
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      home[i * 3] = Math.cos(theta) * r * FIELD_RADIUS;
      home[i * 3 + 1] = y * r * FIELD_RADIUS * 0.6;
      home[i * 3 + 2] = Math.sin(theta) * r * FIELD_RADIUS * 0.55;
      pos[i * 3] = home[i * 3];
      pos[i * 3 + 1] = home[i * 3 + 1];
      pos[i * 3 + 2] = home[i * 3 + 2];
    }

    // ---- k-NN edges (static topology on home positions) ----
    const edgeSet = new Set<string>();
    const edgePairs: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      const dists: { j: number; d: number }[] = [];
      for (let j = 0; j < NODE_COUNT; j++) {
        if (j === i) continue;
        const dx = home[i * 3] - home[j * 3];
        const dy = home[i * 3 + 1] - home[j * 3 + 1];
        const dz = home[i * 3 + 2] - home[j * 3 + 2];
        dists.push({ j, d: dx * dx + dy * dy + dz * dz });
      }
      dists.sort((a, b) => a.d - b.d);
      for (let k = 0; k < K_NEAREST; k++) {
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
      color: 0x2dd4bf,
      size: 0.075,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(pointGeo, pointMat));

    // ---- edges geometry (positions refreshed every frame) ----
    const edgePos = new Float32Array(edgePairs.length * 6);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePos, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.32,
    });
    scene.add(new THREE.LineSegments(edgeGeo, edgeMat));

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
      // cursor world point on the z=0 plane
      const cx = mouse.active ? mouse.x * 4.6 : 0;
      const cy = mouse.active ? mouse.y * 2.9 : 0;

      for (let i = 0; i < NODE_COUNT; i++) {
        const ix = i * 3;
        // spring toward home
        vel[ix] += (home[ix] - pos[ix]) * SPRING;
        vel[ix + 1] += (home[ix + 1] - pos[ix + 1]) * SPRING;
        vel[ix + 2] += (home[ix + 2] - pos[ix + 2]) * SPRING;

        // cursor displacement with falloff
        if (mouse.active) {
          const dx = pos[ix] - cx;
          const dy = pos[ix + 1] - cy;
          const dz = pos[ix + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < CURSOR_RADIUS * CURSOR_RADIUS && d2 > 0.0001) {
            const d = Math.sqrt(d2);
            const f = (1 - d / CURSOR_RADIUS) * CURSOR_FORCE;
            vel[ix] += (dx / d) * f;
            vel[ix + 1] += (dy / d) * f;
            vel[ix + 2] += (dz / d) * f;
          }
        }

        vel[ix] *= DAMPING;
        vel[ix + 1] *= DAMPING;
        vel[ix + 2] *= DAMPING;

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

      // gentle camera drift + mouse parallax
      t += 0.016;
      camera.position.x += (Math.sin(t * 0.22) * 0.5 + (mouse.active ? mouse.x * 0.6 : 0) - camera.position.x) * 0.03;
      camera.position.y += (Math.cos(t * 0.17) * 0.3 + (mouse.active ? mouse.y * 0.35 : 0) - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(step);
    }

    if (reduced) {
      // static render: one frame, no loop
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
  }, []);

  return (
    <main className="relative h-screen w-full overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* overlay copy */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            neural field&ensp;//&ensp;experiment 01
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Juan Diego<span className="text-accent">.</span>
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            110 nodos, spring physics, aristas k-NN. Mueve el cursor: el campo
            lo percibe y se settle de vuelta. Física, no animación.
          </p>
        </div>

        <div className="pointer-events-auto flex items-center justify-between font-mono text-xs text-muted">
          <span className="text-accent">three.js · r3f-free · 60fps</span>
          <a
            href="/"
            className="rounded-full border border-border px-4 py-2 transition-colors hover:border-accent/40 hover:text-foreground"
          >
            ← volver al landing
          </a>
        </div>
      </div>
    </main>
  );
}