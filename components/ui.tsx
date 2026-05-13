import Link from "next/link";

/* ────────────────────────────────────────────────────────────
   Atoms — shared across all pages
   ──────────────────────────────────────────────────────────── */

export function ArrowR({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ArrowUR({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M7 17L17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ChatGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M3 6h18v11H8l-5 5V6z" fill="rgba(78,195,212,0.18)" stroke="var(--mint)" strokeWidth="1.4" />
      <line x1="7" y1="10" x2="17" y2="10" stroke="var(--mint)" strokeWidth="1.4" />
      <line x1="7" y1="13" x2="13" y2="13" stroke="var(--mint)" strokeWidth="1.4" />
    </svg>
  );
}

export function GlobeGlyph() {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
      <circle cx="23" cy="23" r="21" stroke="rgba(245,166,35,0.55)" />
      <ellipse cx="23" cy="23" rx="21" ry="10" stroke="rgba(245,166,35,0.55)" />
      <ellipse cx="23" cy="23" rx="10" ry="21" stroke="rgba(245,166,35,0.55)" />
      <line x1="2" y1="23" x2="44" y2="23" stroke="rgba(245,166,35,0.55)" />
      <line x1="23" y1="2" x2="23" y2="44" stroke="rgba(245,166,35,0.55)" />
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────
   Slash-label / Eyebrow
   ──────────────────────────────────────────────────────────── */

export function Eyebrow({ children, mint = false, className = "" }: { children: React.ReactNode; mint?: boolean; className?: string }) {
  return <div className={`slash-label ${className}`} style={mint ? { color: "var(--mint)" } : undefined}>{children}</div>;
}

/* ────────────────────────────────────────────────────────────
   Hero — shared across pages
   ──────────────────────────────────────────────────────────── */

export function Hero({
  eyebrow,
  h1,
  body,
  primaryCta,
  secondaryCta,
  pixelWord,
  showGlobe = true,
  badge,
}: {
  eyebrow: string;
  h1: React.ReactNode;
  body: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  pixelWord?: string;
  showGlobe?: boolean;
  badge?: string;
}) {
  return (
    <section className="relative px-6 pt-16 pb-24 overflow-hidden">
      <PlusGrid />
      <div className="relative max-w-[1380px] mx-auto">
        {showGlobe && (
          <div className="absolute top-2 right-2 flex items-center gap-3 glyph-float">
            <div className="globe-spin">
              <GlobeGlyph />
            </div>
            <span className="globe-badge">{badge ?? "DAO"}</span>
          </div>
        )}

        <div className="hero-line">
          <Eyebrow mint>{eyebrow}</Eyebrow>
        </div>

        <h1
          className="font-display font-light leading-[0.96] tracking-[-0.025em] hero-line mt-6 max-w-[1100px]"
          style={{ fontSize: "clamp(44px, 6vw, 88px)", color: "var(--text)", fontWeight: 200, animationDelay: "0.12s" }}
        >
          {h1}
        </h1>

        <p
          className="mt-8 max-w-[820px] text-[19px] leading-[1.5] hero-line"
          style={{ color: "var(--text-2)", animationDelay: "0.32s" }}
        >
          {body}
        </p>

        {(primaryCta || secondaryCta) && (
          <div className="mt-10 flex flex-wrap items-center gap-3 hero-line" style={{ animationDelay: "0.52s" }}>
            {primaryCta && (
              <SmartLink href={primaryCta.href} className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
                {primaryCta.label} <ArrowR />
              </SmartLink>
            )}
            {secondaryCta && (
              <SmartLink href={secondaryCta.href} className="btn-outline">
                {secondaryCta.label} <ArrowR />
              </SmartLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Section header
   ──────────────────────────────────────────────────────────── */

export function SectionHeader({
  eyebrow,
  title,
  body,
  mint = false,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  body?: string;
  mint?: boolean;
}) {
  return (
    <div className="mb-12">
      {eyebrow && <Eyebrow mint={mint}>{eyebrow}</Eyebrow>}
      {title && (
        <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(34px, 4.6vw, 64px)", color: "var(--text)", fontWeight: 200 }}>
          {title}
        </h2>
      )}
      {body && (
        <p className="mt-5 max-w-[760px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
          {body}
        </p>
      )}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────
   Card — used in section grids
   ──────────────────────────────────────────────────────────── */

export function Card({
  eyebrow,
  title,
  body,
  bullets,
  cta,
  highlight = false,
}: {
  eyebrow: string;
  title: string;
  body: React.ReactNode;
  bullets?: string[];
  cta?: { label: string; href: string };
  highlight?: boolean;
}) {
  return (
    <article className="border border-[var(--hair-2)] p-7 md:p-8 flex flex-col" style={highlight ? { background: "rgba(78,195,212,0.04)", borderColor: "rgba(78,195,212,0.35)" } : undefined}>
      <Eyebrow mint={highlight}>{eyebrow}</Eyebrow>
      <h3 className="font-display font-light tracking-[-0.005em] mt-3" style={{ fontSize: "22px", color: "var(--text)" }}>
        {title}
      </h3>
      <div className="mt-3 text-[14.5px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
        {body}
      </div>
      {bullets && bullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-[13.5px]" style={{ color: "var(--text-2)" }}>
              <span className="feed-bullet shrink-0 mt-[7px]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {cta && (
        <SmartLink href={cta.href} className="btn-outline mt-6 self-start">
          {cta.label} <ArrowR />
        </SmartLink>
      )}
    </article>
  );
}

/* ────────────────────────────────────────────────────────────
   Split Feature
   ──────────────────────────────────────────────────────────── */

export function SplitFeature({
  eyebrow,
  title,
  body,
  bullets,
  asideTitle,
  asideBody,
  cta,
  figVariant = "lattice",
  figN = 4,
}: {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
  asideTitle?: string;
  asideBody?: string;
  cta?: { label: string; href: string };
  figVariant?: any;
  figN?: number;
}) {
  return (
    <section className="relative px-6 py-20 border-t border-[var(--hair)]">
      <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-12">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[640px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
            {title}
          </h2>
          <p className="mt-5 max-w-[640px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
            {body}
          </p>
          {bullets && bullets.length > 0 && (
            <ul className="mt-6 space-y-3 max-w-[640px]">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-2)" }}>
                  <span className="feed-bullet shrink-0 mt-[7px]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {cta && (
            <div className="mt-8">
              <SmartLink href={cta.href} className="btn-outline">
                {cta.label} <ArrowR />
              </SmartLink>
            </div>
          )}
        </div>
        <aside className="lg:pl-12 lg:border-l border-[var(--hair-2)]">
          {asideTitle && (
            <>
              <Eyebrow>Aside</Eyebrow>
              <h3 className="font-display font-light tracking-[-0.01em] mt-3" style={{ fontSize: "26px", color: "var(--text)" }}>
                {asideTitle}
              </h3>
            </>
          )}
          {asideBody && (
            <p className="mt-4 text-[15px] leading-[1.6]" style={{ color: "var(--text-2)" }}>
              {asideBody}
            </p>
          )}
          {/* Dynamic FIG via consumer if desired — default placeholder slot. Pages slot their own FigPanel where they want richer aside. */}
        </aside>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Final CTA
   ──────────────────────────────────────────────────────────── */

export function FinalCTA({
  title,
  body,
  primaryCta,
  secondaryCta,
}: {
  title: string;
  body: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <section className="relative px-6 py-24 border-t border-[var(--hair-2)]">
      <div className="max-w-[1100px] mx-auto">
        <h2 className="font-display font-light leading-[1.02] tracking-[-0.02em]" style={{ fontSize: "clamp(34px, 4.6vw, 64px)", color: "var(--text)", fontWeight: 200 }}>
          {title}
        </h2>
        <p className="mt-5 max-w-[720px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
          {body}
        </p>
        {(primaryCta || secondaryCta) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryCta && (
              <SmartLink href={primaryCta.href} className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
                {primaryCta.label} <ArrowR />
              </SmartLink>
            )}
            {secondaryCta && (
              <SmartLink href={secondaryCta.href} className="btn-outline">
                {secondaryCta.label} <ArrowR />
              </SmartLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   SmartLink — handles internal vs external + mailto vs anchor
   ──────────────────────────────────────────────────────────── */

export function SmartLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:");
  if (external) {
    const isMailto = href.startsWith("mailto:");
    return (
      <a href={href} className={className} style={style} target={isMailto ? undefined : "_blank"} rel={isMailto ? undefined : "noopener noreferrer"}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} style={style}>
      {children}
    </Link>
  );
}

/* ────────────────────────────────────────────────────────────
   PlusGrid — moved here so all pages can use it
   ──────────────────────────────────────────────────────────── */

export function PlusGrid({ size = 220, color = "rgba(180, 200, 240, 0.35)" }: { size?: number; color?: string }) {
  const half = size / 2;
  const a = 6;
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none plus-grid" aria-hidden style={{ position: "absolute" }}>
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
