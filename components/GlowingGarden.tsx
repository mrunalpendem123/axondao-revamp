"use client";

import { useEffect, useRef } from "react";

/**
 * A dense, glowing magical garden filling the bottom half of the hero.
 * Three depth layers (back/mid/front), 60+ plants of varying species, mossy
 * ground that rises into the scene, floating spore particles, soft fog.
 *
 * Each plant is procedurally laid out so the silhouette feels organic and
 * varies on each layout pass.
 */

type Kind =
  | "dandelion-lg" | "dandelion-md" | "dandelion-sm"
  | "daisy"        | "daisy-cluster"
  | "bell"
  | "fern"         | "fern-tall"
  | "grass"        | "grass-tall"
  | "reed"
  | "orange-bloom"
  | "mushroom"
  | "thistle";

interface PlantSpec { x: number; h: number; kind: Kind; scale: number; }

function buildLayer(seed: number, count: number, yBase: number, hRange: [number, number], kinds: Kind[]): PlantSpec[] {
  const rng = mulberry32(seed);
  return Array.from({ length: count }).map(() => ({
    x: rng() * 1600,
    h: hRange[0] + rng() * (hRange[1] - hRange[0]),
    kind: kinds[Math.floor(rng() * kinds.length)],
    scale: 0.78 + rng() * 0.6,
  })).map(p => ({ ...p, y: yBase } as any));
}
function mulberry32(seed: number) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function GlowingGarden() {
  // Three depth layers — far plants are blurred + smaller + dimmer
  const back  = buildLayer(101, 28, 920, [110, 220], ["grass","grass-tall","reed","fern","dandelion-sm","daisy"]);
  const mid   = buildLayer(202, 26, 940, [220, 380], ["dandelion-md","fern","fern-tall","bell","daisy","grass-tall","reed","thistle"]);
  const front = buildLayer(303, 22, 960, [320, 520], ["dandelion-lg","dandelion-md","daisy-cluster","fern-tall","orange-bloom","thistle","bell","mushroom","reed"]);

  return (
    <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none overflow-hidden">
      {/* warm grow-light glow from below */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%]"
        style={{
          background:
            "radial-gradient(ellipse 65% 100% at 50% 100%, rgba(126,166,255,0.28) 0%, rgba(78,195,212,0.14) 28%, rgba(169,139,255,0.10) 50%, transparent 75%)",
        }}
      />
      {/* mid teal pool */}
      <div
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 50% 100%, rgba(50,140,170,0.30) 0%, rgba(40,60,90,0.18) 40%, transparent 80%)",
          filter: "blur(8px)",
        }}
      />

      {/* SVG canvas — taller viewBox so plants have vertical room */}
      <svg
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 w-full h-full"
        aria-hidden
      >
        <defs>
          <filter id="g-bloom" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.6" result="b1" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="g-bloom-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="g-far" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <radialGradient id="g-flower-white" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="60%"  stopColor="#cfe0f5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7ea6ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="g-flower-orange" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffd8a0" stopOpacity="0.95" />
            <stop offset="60%"  stopColor="#e89554" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#a14a1a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="g-flower-violet" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#e2d4ff" stopOpacity="0.85" />
            <stop offset="60%"  stopColor="#a98bff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5a3aa8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="g-stem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="rgba(180,210,235,0.6)" />
            <stop offset="100%" stopColor="rgba(40,70,100,0.05)" />
          </linearGradient>
          <linearGradient id="g-stem-dim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="rgba(140,180,210,0.4)" />
            <stop offset="100%" stopColor="rgba(40,70,100,0.05)" />
          </linearGradient>
        </defs>

        {/* mossy ground — three layered mounds rising into the scene */}
        <ellipse cx="800"  cy="1060" rx="1100" ry="220" fill="#0d1828" opacity="0.85" />
        <ellipse cx="800"  cy="1030" rx="980"  ry="170" fill="#142235" opacity="0.9" />
        <ellipse cx="800"  cy="1000" rx="850"  ry="120" fill="#1a2a44" opacity="0.85" />
        <ellipse cx="800"  cy="985"  rx="780"  ry="80"  fill="url(#g-flower-white)" opacity="0.10" filter="url(#g-bloom-soft)" />

        {/* dense moss/grass tufts blanketing the ground */}
        {Array.from({ length: 220 }).map((_, i) => {
          const x = (i * 8 + ((i * 37) % 13)) % 1600;
          const baseY = 990 + ((i * 17) % 25);
          const h = 18 + ((i * 19) % 50);
          const sway = ((i * 11) % 9) - 4;
          return (
            <path
              key={`gr-${i}`}
              d={`M ${x} ${baseY} Q ${x + sway} ${baseY - h * 0.6} ${x + sway * 1.5} ${baseY - h}`}
              stroke="rgba(140,180,210,0.42)"
              strokeWidth={0.8}
              fill="none"
              filter="url(#g-bloom)"
            />
          );
        })}

        {/* fungal glow specks scattered along the ground */}
        {Array.from({ length: 36 }).map((_, i) => {
          const x = (i * 47 + 23) % 1600;
          const y = 985 + ((i * 13) % 22);
          const r = 1 + ((i * 7) % 3);
          const col = i % 5 === 0 ? "#ffd58a" : i % 5 === 1 ? "#a98bff" : "#cfe0f5";
          return <circle key={`s-${i}`} cx={x} cy={y} r={r} fill={col} opacity="0.85" filter="url(#g-bloom-soft)" />;
        })}

        {/* BACK LAYER — far plants, blurred, smaller */}
        <g filter="url(#g-far)" opacity="0.62">
          {back.map((p, i) => <Plant key={`b-${i}`} {...p} dim />)}
        </g>

        {/* MID LAYER */}
        <g opacity="0.92">
          {mid.map((p, i) => <Plant key={`m-${i}`} {...p} />)}
        </g>

        {/* FRONT LAYER — large, sharp, brightest */}
        <g>
          {front.map((p, i) => <Plant key={`f-${i}`} {...p} />)}
        </g>

        {/* fog drift at base */}
        <ellipse cx="800" cy="960" rx="900" ry="36" fill="#7ea6ff" opacity="0.18" filter="url(#g-bloom-soft)" />
        <ellipse cx="500" cy="980" rx="500" ry="22" fill="#a98bff" opacity="0.12" filter="url(#g-bloom-soft)" />
        <ellipse cx="1150" cy="970" rx="540" ry="26" fill="#4ec3d4" opacity="0.10" filter="url(#g-bloom-soft)" />
      </svg>

      {/* floating spores canvas overlay */}
      <Spores />
    </div>
  );
}

function Plant({ x, h, kind, scale, dim }: { x: number; h: number; kind: Kind; scale: number; dim?: boolean }) {
  const baseY = 980;
  const topY = baseY - h * scale;
  const stem = dim ? "url(#g-stem-dim)" : "url(#g-stem)";
  const stroke = dim ? "rgba(140,180,210,0.45)" : "rgba(200,225,245,0.7)";
  const filter = dim ? undefined : "url(#g-bloom)";

  switch (kind) {
    case "dandelion-lg":
    case "dandelion-md":
    case "dandelion-sm": {
      const r = kind === "dandelion-lg" ? 38 * scale : kind === "dandelion-md" ? 26 * scale : 18 * scale;
      const fil = Math.floor(28 * scale + 4);
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + r} stroke={stem} strokeWidth={1.1 * scale} />
          {Array.from({ length: fil }).map((_, i) => {
            const a = (i / fil) * Math.PI * 2;
            const x2 = x + Math.cos(a) * r;
            const y2 = topY + Math.sin(a) * r;
            return <line key={i} x1={x} y1={topY} x2={x2} y2={y2} stroke={stroke} strokeWidth={0.5} filter={filter} />;
          })}
          {Array.from({ length: fil }).map((_, i) => {
            const a = (i / fil) * Math.PI * 2;
            const x2 = x + Math.cos(a) * r;
            const y2 = topY + Math.sin(a) * r;
            return <circle key={`s${i}`} cx={x2} cy={y2} r={1.1 * scale} fill="white" opacity={0.9} filter={filter} />;
          })}
        </g>
      );
    }
    case "daisy": {
      const petals = 8;
      const pr = 9 * scale;
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + 6} stroke={stem} strokeWidth={1.1 * scale} />
          {Array.from({ length: petals }).map((_, i) => {
            const a = (i / petals) * Math.PI * 2;
            const px = x + Math.cos(a) * pr;
            const py = topY + Math.sin(a) * pr;
            return <ellipse key={i} cx={px} cy={py} rx={5 * scale} ry={2.6 * scale} fill="rgba(245,250,255,0.88)" transform={`rotate(${(a * 180) / Math.PI} ${px} ${py})`} filter={filter} />;
          })}
          <circle cx={x} cy={topY} r={2.4 * scale} fill="#ffd58a" filter={filter} />
        </g>
      );
    }
    case "daisy-cluster": {
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + 16} stroke={stem} strokeWidth={1.1 * scale} />
          {[[-12, 10], [12, 4], [0, -8], [-6, -2], [8, -12]].map(([dx, dy], j) => {
            const cx = x + dx * scale, cy = topY + dy * scale;
            const pr = 6 * scale;
            return (
              <g key={j}>
                {Array.from({ length: 6 }).map((_, i) => {
                  const a = (i / 6) * Math.PI * 2;
                  const px = cx + Math.cos(a) * pr;
                  const py = cy + Math.sin(a) * pr;
                  return <ellipse key={i} cx={px} cy={py} rx={3.2 * scale} ry={1.7 * scale} fill="rgba(245,250,255,0.88)" transform={`rotate(${(a * 180) / Math.PI} ${px} ${py})`} filter={filter} />;
                })}
                <circle cx={cx} cy={cy} r={1.5 * scale} fill="#ffd58a" filter={filter} />
              </g>
            );
          })}
        </g>
      );
    }
    case "bell": {
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + 10} stroke={stem} strokeWidth={1.1 * scale} />
          {[[-6, 0, 0.9], [6, -6, 0.9], [-3, -12, 0.85], [0, -20, 0.8]].map(([dx, dy, op], i) => (
            <path
              key={i}
              d={`M ${x + Number(dx) * scale} ${topY + Number(dy) * scale} q -5 6 0 12 q 5 -6 0 -12 z`}
              fill="url(#g-flower-violet)"
              opacity={op as number}
              filter={filter}
              transform={`scale(${scale * 0.9} ${scale * 0.9})`}
            />
          ))}
        </g>
      );
    }
    case "orange-bloom": {
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + 8} stroke={stem} strokeWidth={1.1 * scale} />
          <circle cx={x} cy={topY} r={11 * scale} fill="url(#g-flower-orange)" filter={filter} />
          <circle cx={x} cy={topY} r={4 * scale} fill="#ffba6a" opacity={0.95} />
          {/* petals */}
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            const px = x + Math.cos(a) * 7 * scale;
            const py = topY + Math.sin(a) * 7 * scale;
            return <ellipse key={i} cx={px} cy={py} rx={4 * scale} ry={2 * scale} fill="#f6a35a" transform={`rotate(${(a * 180) / Math.PI} ${px} ${py})`} filter={filter} />;
          })}
        </g>
      );
    }
    case "fern":
    case "fern-tall": {
      const leaves = kind === "fern-tall" ? 10 : 8;
      return (
        <g>
          <path d={`M ${x} ${baseY} Q ${x + 8 * scale} ${topY + h * 0.4 * scale} ${x + 4 * scale} ${topY}`} stroke={stem} strokeWidth={1.1 * scale} fill="none" />
          {Array.from({ length: leaves }).map((_, i) => {
            const t = (i + 1) / (leaves + 1);
            const sx = x + 8 * scale * t - 4 * scale * t * t;
            const sy = baseY - h * scale * t;
            const ll = 22 * scale * (1 - t * 0.55);
            return (
              <g key={i}>
                <path d={`M ${sx} ${sy} Q ${sx - ll * 0.4} ${sy - 3 * scale} ${sx - ll} ${sy - 5 * scale}`} stroke={stroke} strokeWidth={0.7 * scale} fill="none" filter={filter} />
                <path d={`M ${sx} ${sy} Q ${sx + ll * 0.4} ${sy - 3 * scale} ${sx + ll} ${sy - 5 * scale}`} stroke={stroke} strokeWidth={0.7 * scale} fill="none" filter={filter} />
              </g>
            );
          })}
        </g>
      );
    }
    case "grass":
    case "grass-tall": {
      const blades = kind === "grass-tall" ? 8 : 5;
      return (
        <g>
          {Array.from({ length: blades }).map((_, i) => {
            const dx = (i - blades / 2) * 4 * scale;
            const bend = (i - blades / 2) * 2;
            return (
              <path
                key={i}
                d={`M ${x + dx} ${baseY} Q ${x + dx + bend * scale} ${topY + h * 0.4 * scale} ${x + dx + bend * 1.4 * scale} ${topY}`}
                stroke={stroke}
                strokeWidth={0.9 * scale}
                fill="none"
                filter={filter}
                opacity={0.85 - i * 0.05}
              />
            );
          })}
        </g>
      );
    }
    case "reed": {
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY} stroke={stem} strokeWidth={1.1 * scale} />
          <ellipse cx={x} cy={topY + 10 * scale} rx={3 * scale} ry={14 * scale} fill="rgba(200,170,140,0.7)" filter={filter} />
        </g>
      );
    }
    case "mushroom": {
      const my = baseY - 10 * scale;
      return (
        <g>
          <rect x={x - 3 * scale} y={my} width={6 * scale} height={14 * scale} rx={2} fill="rgba(230,230,225,0.8)" filter={filter} />
          <ellipse cx={x} cy={my} rx={12 * scale} ry={6 * scale} fill="rgba(220,180,150,0.9)" filter={filter} />
          <circle cx={x - 3 * scale} cy={my - 1 * scale} r={1.4 * scale} fill="white" opacity={0.85} />
          <circle cx={x + 3 * scale} cy={my - 2 * scale} r={1.1 * scale} fill="white" opacity={0.85} />
          {/* glow */}
          <ellipse cx={x} cy={my + 8 * scale} rx={20 * scale} ry={6 * scale} fill="rgba(255,210,150,0.25)" filter="url(#g-bloom-soft)" />
        </g>
      );
    }
    case "thistle": {
      return (
        <g>
          <line x1={x} y1={baseY} x2={x} y2={topY + 8} stroke={stem} strokeWidth={1.2 * scale} />
          <path d={`M ${x - 8 * scale} ${topY + 8 * scale} q 8 -20 16 0 z`} fill="rgba(60,80,110,0.85)" filter={filter} />
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1={x - 6 * scale + i * 2 * scale} y1={topY}
              x2={x - 8 * scale + i * 2 * scale + (i % 2 ? 2 : -2)} y2={topY - 8 * scale}
              stroke="rgba(220,200,255,0.6)"
              strokeWidth={0.8}
              filter={filter}
            />
          ))}
        </g>
      );
    }
  }
  return null;
}

/* Floating spore particles */
function Spores() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    const resize = () => {
      const p = c.parentElement!;
      w = p.clientWidth; h = p.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; phase: number; color: string };
    const N = 100;
    const colors = ["220, 235, 250", "255, 220, 170", "200, 220, 255", "230, 210, 255"];
    const ps: P[] = Array.from({ length: N }).map(() => ({
      x: Math.random(),
      y: 0.3 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.00008,
      vy: -0.00004 - Math.random() * 0.00012,
      r: 0.6 + Math.random() * 1.8,
      a: 0.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx + Math.sin(t * 0.4 + p.phase) * 0.0003;
        p.y += p.vy;
        if (p.y < -0.1) { p.y = 1.05; p.x = Math.random(); }
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        const flicker = 0.55 + 0.45 * Math.sin(t * 1.1 + p.phase * 1.5);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.color}, ${p.a * flicker})`;
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}
