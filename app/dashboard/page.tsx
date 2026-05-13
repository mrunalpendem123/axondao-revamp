import FigPanel from "@/components/FigPanel";
import { Hero, SectionHeader, Card, Eyebrow, SmartLink, ArrowR } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "Dashboard | AxonDAO",
  description: "Transparency starts with methodology. Compute activity, validated GPU revenue, buyback records, and burn transactions — with methodology and source data visible.",
};

export default function DashboardPage() {
  return (
    <>
      <Hero
        eyebrow="Dashboard"
        h1={
          <>
            Transparency starts with <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>methodology</span>.
          </>
        }
        body="We are building a public dashboard to track compute activity, validated GPU revenue, buyback records, AXGT burn transactions, methodology, and transaction history. The goal is simple: give the ecosystem a clearer view of what the infrastructure is doing."
        primaryCta={{ label: "View dashboard", href: "https://dashboard.axondao.io" }}
        secondaryCta={{ label: "Governance context", href: "/axgt" }}
      />

      {/* What we report */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="What we report" title="Definitions, data, and sources." />
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              eyebrow="Methodology"
              title="Definitions before numbers."
              body="We publish definitions, data sources, update cadence, and correction policy before any operational records become public claims."
            />
            <Card
              eyebrow="Records"
              title="Sourced and reconciled."
              body="Compute usage, validated GPU revenue, buyback records, and burn transactions appear with timestamps, source references, and reconciliation context."
              highlight
            />
            <Card
              eyebrow="Safety"
              title="Neutral language only."
              body='We use factual labels like "sent to burn address." No holder-value, price, returns, yield, buy-pressure, or revenue-share language. AXGT is governance and utility infrastructure.'
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Approach */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Eyebrow>Approach</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[680px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              Clear, sourced, and careful.
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              Transparency means clear definitions, verified data, and honest reporting. We publish methodology before metrics, definitions before claims, and source data before conclusions. This is infrastructure reporting — not token marketing.
            </p>
          </div>
          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow mint>BURN · LEDGER</Eyebrow>
            <div className="mt-2"><FigPanel n={42} variant="ripple" /></div>
            <div className="mt-6">
              <Eyebrow>USAGE · STREAM</Eyebrow>
              <div className="mt-2"><FigPanel n={17} variant="waves" /></div>
            </div>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* What to expect */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="What to expect"
            title="When live data goes public."
            body='Operational records — compute usage, GPU revenue, buyback records — appear only with source, timestamp, status, and reconciliation context. We use factual labels: "sent to burn address," "validated GPU revenue." No holder-value, price, returns, yield, buy-pressure, or revenue-share language.'
          />
        </div>
      </section></RevealOnScroll>

      {/* Final CTA */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <div className="max-w-[1100px] mx-auto">
          <Eyebrow mint>Open it</Eyebrow>
          <h2 className="font-display font-light leading-[1.02] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "var(--text)", fontWeight: 200 }}>
            Infrastructure is measurable.
          </h2>
          <p className="mt-5 max-w-[720px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
            The dashboard is our commitment to making infrastructure activity visible — methodology over marketing, data over claims.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SmartLink href="https://dashboard.axondao.io" className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
              Open dashboard <ArrowR />
            </SmartLink>
            <SmartLink href="/contact?interest=dashboard" className="btn-outline">
              Contact about dashboard <ArrowR />
            </SmartLink>
          </div>
        </div>
      </section></RevealOnScroll>
    </>
  );
}
