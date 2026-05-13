import FigPanel from "@/components/FigPanel";
import { Hero, SectionHeader, Card, Eyebrow, SmartLink, ArrowR } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "Governance | AxonDAO",
  description: "AXGT is the governance and utility token of AxonDAO. Coordination, eligible utility, and transparency — not investment framing.",
};

export default function GovernancePage() {
  return (
    <>
      <Hero
        eyebrow="AXGT governance and utility"
        h1={
          <>
            <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>AXGT</span> is the governance and utility token of AxonDAO.
          </>
        }
        body="AXGT coordinates governance participation and eligible utility across the ecosystem. Holders vote on protocol parameters and ecosystem proposals. Optional compute discount eligibility is available under published terms. AXGT does not need to be part of your first conversation with us — but understanding its role helps you understand the full system."
        primaryCta={{ label: "See how it fits", href: "/research" }}
        secondaryCta={{ label: "View dashboard", href: "/dashboard" }}
      />

      {/* What AXGT does */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="What AXGT does"
            title="Coordination inside the ecosystem."
            body="AXGT connects governance, eligible utility, access mechanics, and ecosystem participation across AxonDAO. As we grow our compute and research infrastructure, AXGT gives the ecosystem a shared coordination layer."
          />
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              eyebrow="Governance"
              title="Participation and coordination."
              body="AXGT supports governance participation across the AxonDAO ecosystem — infrastructure decisions, research direction, product development, and ecosystem coordination."
            />
            <Card
              eyebrow="Utility"
              title="Eligible mechanics where approved."
              body="AXGT may support eligible compute discounts, access mechanics, and ecosystem programs. Exact mechanics vary by product and rollout status. AXGT is not required for first-touch enterprise or research access."
              highlight
            />
            <Card
              eyebrow="Transparency"
              title="Activity tracked publicly."
              body="The dashboard reports compute activity, validated GPU revenue, buyback records, and burn transactions — with methodology and source data visible. AXGT is a coordination layer, not speculation."
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Utility */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Eyebrow>Utility</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[680px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              What AXGT can support.
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              Eligible uses include ecosystem governance, compute discount eligibility, access mechanics for supported products, community coordination, and research and ecosystem programs. Staking or utility-locking may be introduced if a reviewed version is launched. Exact mechanics vary by product, jurisdiction, and rollout status.
            </p>
          </div>
          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow mint>UTILITY · MESH</Eyebrow>
            <div className="mt-2"><FigPanel n={5} variant="lissajous" /></div>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* Compute */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Compute"
            title="AXGT for real compute purchases."
            body="As we open AxonOS to paid customers, AXGT becomes a practical utility token. Eligible holders may receive compute discounts, access priority, or utility mechanics tied to GPU usage. This is not a speculative loop — it is a token supporting real infrastructure customers purchasing real compute. Specific terms are published in the AXGT utility documentation and may change over time."
          />
        </div>
      </section></RevealOnScroll>

      {/* Staking */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Eyebrow>Staking</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[680px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              Utility-locking for compute access.
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              We are designing a staking model that ties AXGT directly to AxonGPU and AxonOS usage — not to speculative yields. The direction: lock AXGT to unlock compute discounts, priority access, or usage tiers on AxonOS. No yield. No revenue share. No returns framing. This is utility-locking — staking that serves a practical function in the ecosystem.
            </p>
            <ul className="mt-7 space-y-3 max-w-[680px]">
              {[
                "Lock AXGT to unlock compute discount tiers",
                "Priority access to AxonOS for stakers",
                "Usage-based utility — tied to real GPU consumption",
                "No yield, no revenue share, no return promises",
                "Pending formal review and published terms",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-2)" }}>
                  <span className="feed-bullet shrink-0 mt-[7px]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[13px] italic max-w-[680px]" style={{ color: "var(--text-mute)" }}>
              Staking mechanics are pending review. Published eligibility terms will define lock periods, discount tiers, and access criteria before launch.
            </p>
          </div>
          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow mint>LOCK · FLOW</Eyebrow>
            <div className="mt-2"><FigPanel n={13} variant="flow" /></div>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* Governance */}
      <RevealOnScroll><section className="relative px-6 py-20 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Governance"
            title="Governance helps the ecosystem make better decisions."
            body="AXGT supports governance participation across the AxonDAO ecosystem — infrastructure direction, research priorities, product development, and ecosystem coordination. The goal is practical: give contributors a way to help steer the system without turning every update into token-first messaging."
          />
        </div>
      </section></RevealOnScroll>

      {/* Disclosure */}
      <RevealOnScroll><section className="relative px-6 py-16 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto border border-[var(--hair-2)] p-8" style={{ background: "rgba(245,166,35,0.03)" }}>
          <Eyebrow>Disclosure</Eyebrow>
          <p className="mt-4 text-[14.5px] leading-[1.65] max-w-[920px]" style={{ color: "var(--text-2)" }}>
            AXGT is discussed on this site as a governance and utility token within the AxonDAO ecosystem. AXGT is not described as an investment, a claim on revenue, a source of yield, or a promise of price appreciation. Any utility or discount mechanics are subject to published eligibility terms and may change over time.
          </p>
        </div>
      </section></RevealOnScroll>

      {/* Final CTA */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <div className="max-w-[1100px] mx-auto">
          <Eyebrow mint>In context</Eyebrow>
          <h2 className="font-display font-light leading-[1.02] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "var(--text)", fontWeight: 200 }}>
            Understand AXGT in context.
          </h2>
          <p className="mt-5 max-w-[720px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
            Start with the ecosystem, then look at where AXGT supports governance, access, and eligible utility.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SmartLink href="/research" className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
              Research and products <ArrowR />
            </SmartLink>
            <SmartLink href="/dashboard" className="btn-outline">
              Open dashboard <ArrowR />
            </SmartLink>
          </div>
        </div>
      </section></RevealOnScroll>
    </>
  );
}
