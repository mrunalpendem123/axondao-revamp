/**
 * Plus-glyph grid pattern — soft "+" symbols tiled across the background
 * to give the page a graph-paper / schematic feel.
 */
export default function PlusGrid({ size = 220, color = "rgba(180, 200, 240, 0.35)" }: { size?: number; color?: string }) {
  const half = size / 2;
  const a = 6;
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
      <defs>
        <pattern id={`plus-${size}`} width={size} height={size} patternUnits="userSpaceOnUse">
          <path
            d={`M ${half - a} ${half} L ${half + a} ${half} M ${half} ${half - a} L ${half} ${half + a}`}
            stroke={color}
            strokeWidth="1"
            fill="none"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#plus-${size})`} />
    </svg>
  );
}
