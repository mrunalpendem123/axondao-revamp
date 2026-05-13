# AxonDAO website — revamp

**Live:** [axondao-revamp.vercel.app](https://axondao-revamp.vercel.app)

A multi-page Next.js 14 + Tailwind v4 build of the AxonDAO marketing site, structured around the spec in `website-copy-structure-flows-handoff.md`. Stripe-dev / terminal-console aesthetic with animated procedural figures, Brutal Type, and a pixel-orange highlight word per page.

---

## Routes

| Path | What it covers |
|---|---|
| `/`           | Platform overview — 4-layer "How it works", Infrastructure, Who you are, Why DeSci, Final CTA |
| `/compute`    | Two-path GPU compute (V100 research grants vs B200 enterprise quote), Infrastructure split, Use cases |
| `/axonos`     | Interface layer (GPU-native research environment), For researchers, Roadmap |
| `/research`   | Four products (CureRING, A+Voice, AxonOS, AxonGPU), Compute access, Workloads |
| `/axgt`       | Governance & utility token — What AXGT does, Utility, Compute, Staking, Governance, Disclosure |
| `/dashboard`  | Methodology-first transparency reporting |
| `/contact`    | 7 routing cards + mailto-backed form with `?interest=` preselect |

---

## Stack

- **Next.js 14** (App Router, static-prerendered everywhere except the client islands)
- **Tailwind v4** via `@tailwindcss/postcss`
- **Brutal Type** (woff2, bundled in `/public/fonts`)
- **Pixelify Sans** (Google Fonts) for the pixel highlight word
- **three.js + @react-three/fiber + @react-three/drei** — present from earlier work; not used in current pages
- Procedural animated figure panels rendered to `<canvas>` (18 variants)

---

## Project layout

```
app/
  layout.tsx          # Root layout — fonts, ScrollProgress, Nav, Footer
  globals.css         # Design tokens, @font-face, animations
  page.tsx            # /
  compute/page.tsx
  axonos/page.tsx
  research/page.tsx
  axgt/page.tsx
  dashboard/page.tsx
  contact/page.tsx

components/
  Nav.tsx             # Bracketed keyboard-shortcut top nav
  Footer.tsx          # Platform + Connect groups, AXGT disclosure
  ui.tsx              # Hero, SectionHeader, Card, SplitFeature, Eyebrow, SmartLink, PlusGrid
  motion.tsx          # ScrollProgress, RevealOnScroll, AnimatedNumber, LiveClock, TickerMarquee, AmbientPulses
  FigPanel.tsx        # Terminal-chromed canvas figure
  AsciiArt.tsx        # 18 animated procedural variants
  MegaText.tsx        # Outlined giant text with stripe drop
  ContactForm.tsx     # Client form: ?interest= preselect → mailto submit + gtag event
  CellHero.tsx        # (unused) three.js cell from earlier iteration
  GlowingGarden.tsx   # (unused) SVG garden from earlier iteration

public/
  fonts/              # Brutal Type woff2 (ExtraLight → Black)
  marks/              # avoice / canabit / pheal / psylosys SVGs
  axgt-mark.png
```

---

## Design system

| Token | Value |
|---|---|
| `--bg`       | `#071324` (deep navy) |
| `--text`     | `#cfd5e0` |
| `--mint`     | `#4ec3d4` (links, system color) |
| `--orange`   | `#f5a623` (pixel highlight word, counters) |
| `--violet`   | `#a98bff` (tag accent) |
| `--font-display`, `--font-mono`, `--font-body` | Brutal Type |
| `--font-pixel` | Pixelify Sans (only for the orange highlight word) |

**Chrome conventions**

- Nav items: `[X] LABEL` where X is a one-letter keyboard hint
- Eyebrows: `/ SLASH LABEL` (mono, uppercase, mint when emphasised)
- Figure panels: `[ FIG. N ]` header with `>_` and `≡` corners
- Tags: violet rectangular pills with mono uppercase text
- CTAs: outlined mint pills with a shimmer sweep on hover

---

## Animations

- **ScrollProgress** — gradient top bar fills as you scroll
- **RevealOnScroll** — sections fade-up via IntersectionObserver
- **AnimatedNumber** — counts 0 → target on enter
- **LiveClock** — ticking UTC time chip in the nav
- **TickerMarquee** — horizontal scrolling keyword strip
- **AmbientPulses** — faint pulsing dots scattered across decorative sections
- **Pixel-word** — drop-shadow glow + scanline sweep + occasional RGB glitch
- **Globe** — slow 360° rotation
- **FIG variants (18)** — rects, triangles, fan, feather, spiral, mandala, helix, waves, lissajous, flow, orbits, constellation, lattice, ripple (radar), starburst, scan, bars, wireframe

---

## Run

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
```

---

## Deploy

Vercel project: `axondao-revamp` (team scope: `mrunalpendem123-gmailcoms-projects`).

```bash
npx vercel deploy --prod --yes
```

Deployment protection is disabled — public reads.

---

## Content governance

All copy is sourced from `website-copy-structure-flows-handoff.md`. Notable guardrails honoured:

- **AXGT** — only described as governance and utility infrastructure. Required disclosure paragraph rendered verbatim on `/axgt`. No price / yield / returns / holder-value / buy-pressure language anywhere.
- **Compute** — V100 stays grant-led, B200 stays quote-based and token-optional. No certification claims.
- **AxonOS** — strong technical claims softened to the spec's recommended phrasing ("designed for direct GPU access", "GPU-native research environment", "available in AxonOS demo environments", "performance details subject to published technical documentation").
- **A+Voice** — research-stage framing. "Not validated diagnosis."
- **Dashboard** — methodology-first. Neutral labels only ("sent to burn address", "validated GPU revenue").
- **Contact form** — privacy warning preserved verbatim ("do not send sensitive health data, patient data, …").

The current site contains no fabricated metrics (no fake node counts, block times, holder counts, etc.). Partner / hardware / ecosystem references are spec-grounded: NVIDIA Inception, Oracle Cloud Infrastructure, V100, B200, CureRING, A+Voice, AxonOS, AxonGPU.
