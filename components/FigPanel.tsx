"use client";

import AsciiArt, { type Variant } from "./AsciiArt";

/**
 * A terminal-chromed figure container hosting an animated procedural
 * line-art canvas. Used everywhere we want a "spec / preview" plate.
 */
export default function FigPanel({
  n,
  variant = "rects",
  seed,
  className = "",
}: {
  n: number;
  variant?: Variant;
  seed?: number;
  className?: string;
}) {
  return (
    <div className={`fig-chrome ${className}`}>
      <div className="fig-header">
        <span aria-hidden>&gt;_</span>
        <span>[ FIG. {n} ]</span>
        <span aria-hidden>≡</span>
      </div>
      <div className="fig-body">
        <DotGrid />
        <AsciiArt variant={variant} seed={seed ?? n * 7} />
      </div>
    </div>
  );
}

function DotGrid() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
      <defs>
        <pattern id="dg" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="11" r="0.7" fill="rgba(180,200,240,0.18)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#dg)" />
    </svg>
  );
}
