"use client";

/**
 * Mega extruded text at the bottom of the page.
 * Renders huge outlined text with horizontal stripe-fall lines descending
 * from each letter — the "DEVELOPERS" treatment from stripe.dev.
 *
 * Uses SVG so the stripes can mask precisely through the text glyphs.
 */
export default function MegaText({ text = "AXONDAO" }: { text?: string }) {
  return (
    <div className="relative w-full overflow-hidden" aria-hidden>
      <svg viewBox="0 0 1600 700" className="w-full block" preserveAspectRatio="xMidYMin meet">
        <defs>
          {/* Mask: only show stripes where the text glyphs ARE NOT — so the
              effect is text on top, stripes falling from below the text. */}
          <mask id="stripes-below">
            <rect width="100%" height="100%" fill="white" />
            <text
              x="50%" y="200"
              textAnchor="middle"
              fontFamily="'Brutal Type', sans-serif"
              fontWeight="700"
              fontSize="240"
              fill="black"
              letterSpacing="-6"
            >
              {text}
            </text>
          </mask>

          <linearGradient id="stripe-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(207,213,224,0.85)" />
            <stop offset="1" stopColor="rgba(207,213,224,0)" />
          </linearGradient>

          {/* Pattern of horizontal stripes */}
          <pattern id="hstripes" width="1600" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="3" x2="1600" y2="3" stroke="url(#stripe-fade)" strokeWidth="0.7" />
          </pattern>
        </defs>

        {/* Stripes column dropping from the text downward — clipped by the negative-text mask */}
        <g mask="url(#stripes-below)">
          {/* Many horizontal lines descending */}
          {Array.from({ length: 250 }).map((_, i) => {
            const y = 200 + i * 2;
            const opacity = Math.max(0, 1 - i / 250);
            return (
              <line key={i}
                x1="0" y1={y} x2="1600" y2={y}
                stroke="rgba(207,213,224,0.55)"
                strokeWidth="0.45"
                opacity={opacity}
              />
            );
          })}
        </g>

        {/* The text itself — thin outlined */}
        <text
          x="50%" y="200"
          textAnchor="middle"
          fontFamily="'Brutal Type', sans-serif"
          fontWeight="700"
          fontSize="240"
          fill="none"
          stroke="rgba(207,213,224,0.85)"
          strokeWidth="1.2"
          letterSpacing="-6"
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
