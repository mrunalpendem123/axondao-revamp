"use client";

import { useEffect, useRef } from "react";

const STROKE = "rgba(200, 220, 245, 0.65)";
const STROKE_DIM = "rgba(200, 220, 245, 0.30)";

type Renderer = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) => void;

export type Variant =
  | "rects" | "triangles" | "fan" | "feather" | "spiral" | "mandala"
  | "helix" | "waves" | "lissajous" | "flow" | "orbits" | "constellation"
  | "lattice" | "ripple" | "starburst" | "scan" | "bars" | "wireframe";

/**
 * Animated procedural line-art canvas. Each variant has its own renderer
 * driven by requestAnimationFrame.
 */
export default function AsciiArt({
  variant = "rects",
  seed = 7,
}: {
  variant?: Variant;
  seed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;

    // Measure via getBoundingClientRect — picks up CSS aspect-ratio after layout.
    // Only set the canvas BUFFER size; let CSS (w-full h-full) own the display size.
    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.round(rect.width);
      const nh = Math.round(rect.height);
      if (nw <= 0 || nh <= 0) return false;
      if (nw === W && nh === H) return true;
      W = nw; H = nh;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(canvas);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const renderer = makeRenderer(variant, seed);

    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      // Retry measure each frame if still unsized (covers aspect-ratio late layout)
      if (W === 0 || H === 0) measure();
      if (W > 0 && H > 0) {
        const t = (now - start) / 1000;
        ctx.clearRect(0, 0, W, H);
        ctx.strokeStyle = STROKE;
        ctx.fillStyle = STROKE;
        ctx.lineWidth = 1;
        ctx.lineCap = "square";
        renderer(ctx, W, H, t);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [variant, seed]);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />;
}

/* ─── PRNG ────────────────────────────────────────────────── */
function mulberry32(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─── Renderer factory ───────────────────────────────────── */
function makeRenderer(variant: Variant, seed: number): Renderer {
  switch (variant) {
    case "rects":         return makeRects(seed);
    case "triangles":     return makeTriangles(seed);
    case "fan":           return makeFan(seed);
    case "feather":       return makeFeather(seed);
    case "spiral":        return makeSpiral(seed);
    case "mandala":       return makeMandala(seed);
    case "helix":         return makeHelix(seed);
    case "waves":         return makeWaves(seed);
    case "lissajous":     return makeLissajous(seed);
    case "flow":          return makeFlow(seed);
    case "orbits":        return makeOrbits(seed);
    case "constellation": return makeConstellation(seed);
    case "lattice":       return makeLattice(seed);
    case "ripple":        return makeRipple(seed);
    case "starburst":     return makeStarburst(seed);
    case "scan":          return makeScan(seed);
    case "bars":          return makeBars(seed);
    case "wireframe":     return makeWireframe(seed);
    default:              return makeRects(seed);
  }
}

/* ─── rects — rotating + drifting rectangles ─────────────── */
function makeRects(seed: number): Renderer {
  const rng = mulberry32(seed);
  const N = 20;
  const rects = Array.from({ length: N }, () => ({
    ox: (rng() - 0.5) * 0.45,
    oy: (rng() - 0.5) * 0.45,
    w:  0.18 + rng() * 0.38,
    h:  0.020 + rng() * 0.045,
    a0: rng() * Math.PI * 2,
    av: (rng() - 0.5) * 0.25,
    drift: 0.4 + rng() * 1.2,
    phase: rng() * Math.PI * 2,
    alpha: 0.5 + rng() * 0.5,
  }));
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h);
    for (const r of rects) {
      const x = cx + r.ox * scale + Math.sin(t * r.drift * 0.35 + r.phase) * (scale * 0.045);
      const y = cy + r.oy * scale + Math.cos(t * r.drift * 0.28 + r.phase * 1.3) * (scale * 0.045);
      const a = r.a0 + t * r.av;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.globalAlpha = r.alpha;
      ctx.strokeRect(-r.w * scale * 0.5, -r.h * scale * 0.5, r.w * scale, r.h * scale);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── triangles — 4 triangles rotating with pulsing inner lines ───── */
function makeTriangles(_seed: number): Renderer {
  const tris = [
    { cx: 0.27, cy: 0.42, r: 0.17, dir:  1 },
    { cx: 0.73, cy: 0.42, r: 0.17, dir: -1 },
    { cx: 0.50, cy: 0.72, r: 0.14, dir:  1 },
    { cx: 0.50, cy: 0.20, r: 0.10, dir: -1 },
  ];
  return (ctx, w, h, t) => {
    const scale = Math.min(w, h);
    for (let i = 0; i < tris.length; i++) {
      const tr = tris[i];
      const cx = tr.cx * w, cy = tr.cy * h, r = tr.r * scale;
      const rot = t * 0.20 * tr.dir;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      for (let k = 0; k <= 3; k++) {
        const a = rot + (k / 3) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (let k = 0; k < 3; k++) {
        const a1 = rot + (k / 3) * Math.PI * 2 - Math.PI / 2;
        const a2 = rot + ((k + 1) / 3) * Math.PI * 2 - Math.PI / 2;
        for (let j = 1; j <= 9; j++) {
          const ratio = j / 10;
          ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 1.6 - j * 0.42 + i);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a1) * r * ratio, cy + Math.sin(a1) * r * ratio);
          ctx.lineTo(cx + Math.cos(a2) * r * ratio, cy + Math.sin(a2) * r * ratio);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── fan — radial half-fan from bottom ──────────────────── */
function makeFan(seed: number): Renderer {
  const N = 90;
  const rng = mulberry32(seed);
  const lens = Array.from({ length: N }, () => 0.7 + rng() * 0.3);
  const phases = Array.from({ length: N }, () => rng() * Math.PI * 2);
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h * 0.88;
    const scale = Math.min(w, h);
    const rot = Math.sin(t * 0.18) * 0.2;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI - Math.PI + rot;
      const pulse = 1 + Math.sin(t * 1.4 + phases[i]) * 0.08;
      const len = lens[i] * scale * pulse * 1.05;
      ctx.globalAlpha = 0.30 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.0 + phases[i] * 1.4));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── feather — bending fronds ──────────────────────────── */
function makeFeather(_seed: number): Renderer {
  const N = 34;
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h * 0.78;
    const scale = Math.min(w, h);
    const len = scale * 0.62;
    const rot = Math.sin(t * 0.22) * 0.14;
    for (let i = 0; i < N; i++) {
      const a = -Math.PI + (i / (N - 1)) * Math.PI + rot;
      const curl = Math.sin(t * 0.7 + i * 0.32) * 10;
      const mx = cx + Math.cos(a) * len * 0.55;
      const my = cy + Math.sin(a) * len * 0.55;
      const ex = cx + Math.cos(a) * len;
      const ey = cy + Math.sin(a) * len;
      ctx.globalAlpha = 0.45 + 0.35 * Math.sin(t * 0.6 + i * 0.4);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(mx + curl, my - curl * 0.8, ex, ey);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── spiral — Archimedean rotating ──────────────────────── */
function makeSpiral(_seed: number): Renderer {
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h) * 0.6;
    const rot = t * 0.42;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    for (let i = 0; i < 240; i++) {
      const a = i * 0.16 + rot;
      const r = (0.02 + i * 0.005) * scale;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r * 0.86;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

/* ─── mandala — concentric rings + sector dots ───────────── */
function makeMandala(_seed: number): Renderer {
  const sectors = 18;
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h);
    const rot = t * 0.07;
    for (let s = 0; s < sectors; s++) {
      const a = rot + (s / sectors) * Math.PI * 2;
      for (let r0 = 0.07; r0 < 0.46; r0 += 0.03) {
        const x = cx + Math.cos(a) * r0 * scale;
        const y = cy + Math.sin(a) * r0 * scale;
        ctx.globalAlpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 - r0 * 11 + s * 0.5));
        ctx.beginPath();
        ctx.arc(x, y, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let r0 = 0.08; r0 < 0.46; r0 += 0.05) {
      ctx.globalAlpha = 0.25 + 0.20 * Math.sin(t * 1.2 - r0 * 9);
      ctx.beginPath();
      ctx.arc(cx, cy, r0 * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── helix — DNA-style double helix ─────────────────────── */
function makeHelix(_seed: number): Renderer {
  return (ctx, w, h, t) => {
    const cx = w / 2;
    const N = 90;
    const amp = w * 0.25;
    const yMin = h * 0.10, yMax = h * 0.90;
    const rot = t * 1.0;
    let px1 = 0, py1 = 0, px2 = 0, py2 = 0;
    for (let i = 0; i < N; i++) {
      const tn = i / (N - 1);
      const y = yMin + tn * (yMax - yMin);
      const phase = tn * Math.PI * 4 + rot;
      const x1 = cx + Math.cos(phase) * amp;
      const x2 = cx + Math.cos(phase + Math.PI) * amp;
      if (i > 0) {
        ctx.globalAlpha = 0.7;
        ctx.beginPath(); ctx.moveTo(px1, py1); ctx.lineTo(x1, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px2, py2); ctx.lineTo(x2, y); ctx.stroke();
      }
      if (i % 4 === 0) {
        ctx.globalAlpha = 0.35;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
        ctx.globalAlpha = 0.8;
        ctx.beginPath(); ctx.arc(x1, y, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x2, y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
      px1 = x1; py1 = y; px2 = x2; py2 = y;
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── waves — drifting sine layers ───────────────────────── */
function makeWaves(_seed: number): Renderer {
  const layers = 6;
  return (ctx, w, h, t) => {
    for (let l = 0; l < layers; l++) {
      const phase = l * 0.6 + t * (0.35 + l * 0.08);
      const amp = Math.min(w, h) * 0.04 + l * 3;
      const yCenter = h * 0.18 + l * (h * 0.12);
      ctx.globalAlpha = 0.65 - l * 0.08;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const x = (i / 220) * w;
        const y =
          yCenter +
          Math.sin(i * 0.060 + phase) * amp +
          Math.cos(i * 0.130 + phase * 0.7) * amp * 0.4;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── lissajous — morphing parametric curve ──────────────── */
function makeLissajous(_seed: number): Renderer {
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const amp = Math.min(w, h) * 0.36;
    const a = 3 + Math.sin(t * 0.18) * 0.6;
    const b = 5 + Math.cos(t * 0.13) * 0.8;
    const delta = t * 0.32;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    for (let i = 0; i <= 700; i++) {
      const tn = (i / 700) * Math.PI * 2;
      const x = cx + Math.sin(a * tn + delta) * amp;
      const y = cy + Math.sin(b * tn) * amp;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

/* ─── flow — particles riding a wandering vector field ───── */
function makeFlow(seed: number): Renderer {
  const rng = mulberry32(seed);
  const N = 70;
  const particles = Array.from({ length: N }, () => ({
    x: rng(),
    y: rng(),
    history: [] as [number, number][],
  }));
  return (ctx, w, h, t) => {
    for (const p of particles) {
      const angle = Math.sin(p.x * 4 + t * 0.3) * Math.cos(p.y * 3 - t * 0.2) * Math.PI;
      const speed = 0.0010;
      p.x += Math.cos(angle) * speed;
      p.y += Math.sin(angle) * speed;
      if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1;
      if (p.y < 0) p.y += 1; if (p.y > 1) p.y -= 1;
      p.history.push([p.x * w, p.y * h]);
      if (p.history.length > 28) p.history.shift();
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      for (let i = 0; i < p.history.length; i++) {
        const [hx, hy] = p.history[i];
        if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── orbits — planetary system ──────────────────────────── */
function makeOrbits(_seed: number): Renderer {
  const planets = [
    { r: 0.12, speed: 1.20, size: 2.0 },
    { r: 0.22, speed: 0.80, size: 1.5 },
    { r: 0.32, speed: 0.50, size: 2.6 },
    { r: 0.42, speed: 0.35, size: 1.8 },
  ];
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h);
    ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    for (const p of planets) {
      const r = p.r * scale;
      ctx.globalAlpha = 0.30;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      const a = t * p.speed;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(px, py, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── constellation — random dots, twinkling, with thin links ───── */
function makeConstellation(seed: number): Renderer {
  const rng = mulberry32(seed);
  const N = 28;
  const nodes = Array.from({ length: N }, () => ({
    x: 0.08 + rng() * 0.84,
    y: 0.08 + rng() * 0.84,
    phase: rng() * Math.PI * 2,
  }));
  // pre-compute neighbour pairs
  const links: [number, number][] = [];
  for (let i = 0; i < N; i++) {
    let best = -1, bd = Infinity;
    for (let j = i + 1; j < N; j++) {
      const d = (nodes[i].x - nodes[j].x) ** 2 + (nodes[i].y - nodes[j].y) ** 2;
      if (d < bd) { bd = d; best = j; }
    }
    if (best >= 0) links.push([i, best]);
  }
  return (ctx, w, h, t) => {
    for (const [a, b] of links) {
      ctx.globalAlpha = 0.18 + 0.15 * Math.sin(t + a);
      ctx.beginPath();
      ctx.moveTo(nodes[a].x * w, nodes[a].y * h);
      ctx.lineTo(nodes[b].x * w, nodes[b].y * h);
      ctx.stroke();
    }
    for (const n of nodes) {
      const tw = 0.5 + 0.5 * Math.sin(t * 1.5 + n.phase);
      ctx.globalAlpha = 0.4 + tw * 0.5;
      ctx.beginPath();
      ctx.arc(n.x * w, n.y * h, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── lattice — animated mesh grid ───────────────────────── */
function makeLattice(seed: number): Renderer {
  const cols = 9, rows = 7;
  const rng = mulberry32(seed);
  const phases: number[] = [];
  for (let i = 0; i < cols * rows; i++) phases.push(rng() * Math.PI * 2);
  return (ctx, w, h, t) => {
    const px = w / (cols - 1);
    const py = h / (rows - 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const a = 0.25 + 0.45 * Math.sin(t * 0.9 + phases[i]);
        ctx.globalAlpha = a;
        if (c < cols - 1) {
          ctx.beginPath(); ctx.moveTo(c * px, r * py); ctx.lineTo((c + 1) * px, r * py); ctx.stroke();
        }
        if (r < rows - 1) {
          ctx.beginPath(); ctx.moveTo(c * px, r * py); ctx.lineTo(c * px, (r + 1) * py); ctx.stroke();
        }
      }
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const tw = 0.5 + 0.5 * Math.sin(t * 1.4 + phases[i]);
        ctx.globalAlpha = tw;
        ctx.beginPath(); ctx.arc(c * px, r * py, 1.1, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };
}

/* ─── ripple — radar: expanding rings + sweep arm + crosshair ──────── */
function makeRipple(_seed: number): Renderer {
  const N = 6;
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const maxR = Math.min(w, h) * 0.45;

    /* expanding rings */
    for (let i = 0; i < N; i++) {
      const phase = ((i / N) + t * 0.22) % 1;
      const r = phase * maxR;
      const alpha = Math.pow(1 - phase, 1.6) * 0.95;
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.lineWidth = 1;

    /* outer dashed boundary */
    ctx.globalAlpha = 0.32;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    /* radar sweep arm with fading trail */
    const sweepA = t * 1.4;
    const arcSteps = 36;
    for (let i = 0; i < arcSteps; i++) {
      const a = sweepA - (i / arcSteps) * 0.75;
      const alpha = Math.pow(1 - i / arcSteps, 2) * 0.85;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
      ctx.stroke();
    }

    /* pulsing center */
    const pulse = 0.6 + 0.4 * Math.sin(t * 3);
    ctx.globalAlpha = pulse;
    ctx.beginPath();
    ctx.arc(cx, cy, 4 * pulse, 0, Math.PI * 2);
    ctx.fill();

    /* crosshair */
    ctx.globalAlpha = 0.25;
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy); ctx.lineTo(cx + 18, cy);
    ctx.moveTo(cx, cy - 18); ctx.lineTo(cx, cy + 18);
    ctx.stroke();

    ctx.globalAlpha = 1;
  };
}

/* ─── starburst — pulsing radial rays ────────────────────── */
function makeStarburst(seed: number): Renderer {
  const N = 84;
  const rng = mulberry32(seed);
  const phases = Array.from({ length: N }, () => rng() * Math.PI * 2);
  const lens = Array.from({ length: N }, () => 0.35 + rng() * 0.55);
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h) * 0.5;
    for (let i = 0; i < N; i++) {
      const angle = (i / N) * Math.PI * 2;
      const pulse = 0.6 + 0.4 * Math.sin(t * 1.6 + phases[i]);
      const len = lens[i] * scale * pulse;
      ctx.globalAlpha = 0.30 + 0.55 * Math.sin(t * 2 + phases[i] * 1.4);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * 6, cy + Math.sin(angle) * 6);
      ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  };
}

/* ─── scan — CRT scanlines moving top→bottom ─────────────── */
function makeScan(_seed: number): Renderer {
  const N = 9;
  return (ctx, w, h, t) => {
    for (let i = 0; i < N; i++) {
      const phase = ((i / N) + t * 0.30) % 1;
      const y = phase * h;
      const alpha = (phase < 0.5 ? phase * 2 : (1 - phase) * 2) * 0.7;
      ctx.globalAlpha = alpha;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      ctx.globalAlpha = alpha * 0.45;
      ctx.beginPath(); ctx.moveTo(0, y + 1.5); ctx.lineTo(w, y + 1.5); ctx.stroke();
    }
    /* faint corner brackets */
    ctx.globalAlpha = 0.45;
    const c = 14;
    ctx.beginPath();
    ctx.moveTo(4, 4 + c); ctx.lineTo(4, 4); ctx.lineTo(4 + c, 4);
    ctx.moveTo(w - 4 - c, 4); ctx.lineTo(w - 4, 4); ctx.lineTo(w - 4, 4 + c);
    ctx.moveTo(4, h - 4 - c); ctx.lineTo(4, h - 4); ctx.lineTo(4 + c, h - 4);
    ctx.moveTo(w - 4 - c, h - 4); ctx.lineTo(w - 4, h - 4); ctx.lineTo(w - 4, h - 4 - c);
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

/* ─── bars — equalizer ───────────────────────────────────── */
function makeBars(seed: number): Renderer {
  const N = 20;
  const rng = mulberry32(seed);
  const phases = Array.from({ length: N }, () => rng() * Math.PI * 2);
  const freqs  = Array.from({ length: N }, () => 0.6 + rng() * 1.8);
  return (ctx, w, h, t) => {
    const totalSlots = N * 1.6;
    const slot = w / totalSlots;
    const barW = slot * 0.8;
    const gap  = slot * 0.6;
    const baseY = h * 0.86;
    const maxBarH = h * 0.66;
    const startX = (w - (N * (barW + gap) - gap)) / 2;
    for (let i = 0; i < N; i++) {
      const x = startX + i * (barW + gap);
      const lvl = (0.25 + 0.75 * Math.abs(Math.sin(t * freqs[i] + phases[i]))) * maxBarH;
      ctx.globalAlpha = 0.85;
      ctx.strokeRect(x, baseY - lvl, barW, lvl);
      /* cap */
      ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.moveTo(x, baseY - lvl); ctx.lineTo(x + barW, baseY - lvl); ctx.stroke();
    }
    /* baseline */
    ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.moveTo(0, baseY); ctx.lineTo(w, baseY); ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

/* ─── wireframe — rotating projected cube ────────────────── */
function makeWireframe(_seed: number): Renderer {
  const verts: [number, number, number][] = [
    [-1,-1,-1],[ 1,-1,-1],[ 1, 1,-1],[-1, 1,-1],
    [-1,-1, 1],[ 1,-1, 1],[ 1, 1, 1],[-1, 1, 1],
  ];
  const edges: [number, number][] = [
    [0,1],[1,2],[2,3],[3,0],
    [4,5],[5,6],[6,7],[7,4],
    [0,4],[1,5],[2,6],[3,7],
  ];
  return (ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2;
    const scale = Math.min(w, h) * 0.28;
    const rotY = t * 0.45;
    const rotX = Math.sin(t * 0.4) * 0.8;
    const proj = verts.map(([x, y, z]) => {
      const cy_ = Math.cos(rotY), sy = Math.sin(rotY);
      let x1 = x * cy_ - z * sy;
      let z1 = x * sy + z * cy_;
      const cx_ = Math.cos(rotX), sx = Math.sin(rotX);
      let y1 = y * cx_ - z1 * sx;
      let z2 = y * sx + z1 * cx_;
      const persp = 3 / (3 + z2);
      return [cx + x1 * scale * persp, cy + y1 * scale * persp, z2] as [number, number, number];
    });
    for (const [a, b] of edges) {
      const avgZ = (proj[a][2] + proj[b][2]) / 2;
      ctx.globalAlpha = 0.4 + (1 - avgZ / 2) * 0.4;
      ctx.beginPath();
      ctx.moveTo(proj[a][0], proj[a][1]);
      ctx.lineTo(proj[b][0], proj[b][1]);
      ctx.stroke();
    }
    for (const [x, y, z] of proj) {
      ctx.globalAlpha = 0.5 + (1 - z / 2) * 0.4;
      ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}
