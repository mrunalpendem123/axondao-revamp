import FigPanel from "@/components/FigPanel";
import MegaText from "@/components/MegaText";
import {
  Hero, SectionHeader, Card, SmartLink, ArrowR, ArrowUR, Eyebrow, PlusGrid,
} from "@/components/ui";
import { RevealOnScroll, AmbientPulses, TickerMarquee } from "@/components/motion";

/* ────────────────────────────────────────────────────────────
   Homepage / — exact spec content
   ──────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <Hero
        eyebrow="Decentralized AI infrastructure"
        h1={
          <>
            The AI powered <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em", letterSpacing: "0.02em" }}>DeSci</span>{" "}
            infrastructure platform connecting researchers and compute.
          </>
        }
        body="Decentralized AI infrastructure, GPU compute, research workflows, user-controlled data, and ecosystem coordination — one connected system, built for health AI and scientific workloads."
        primaryCta={{ label: "Explore compute", href: "/compute" }}
        secondaryCta={{ label: "How it works", href: "#layers" }}
      />

      {/* Partner / ecosystem strip — factual, spec-grounded only */}
      <RevealOnScroll>
        <section className="px-6 -mt-12 mb-10">
          <div className="max-w-[1380px] mx-auto flex flex-wrap items-center gap-4">
            <span className="stat-pill"><span>NVIDIA</span><span className="stat-value">INCEPTION</span></span>
            <span className="stat-pill"><span>Oracle</span><span className="stat-value">CLOUD INFRA</span></span>
            <span className="stat-pill"><span>Hardware</span><span className="stat-value">V100 · B200</span></span>
            <span className="stat-pill"><span>Ecosystem</span><span className="stat-value">CureRING · A+Voice · AxonOS · AxonGPU</span></span>
          </div>
        </section>
      </RevealOnScroll>

      {/* Marquee strip — spec-grounded keywords only */}
      <TickerMarquee
        className="py-3 border-y border-[var(--hair)]"
        items={[
          <span key="t1" className="font-mono text-[12px] tracking-[0.18em] uppercase px-6" style={{ color: "var(--text-mute)" }}>GPU · COMPUTE · V100 · B200 · ORACLE CLOUD · NVIDIA INCEPTION</span>,
          <span key="t2" className="font-mono text-[12px] tracking-[0.18em] uppercase px-6" style={{ color: "var(--mint)" }}>DeSci · CureRING · A+Voice · AxonOS · AxonGPU</span>,
          <span key="t3" className="font-mono text-[12px] tracking-[0.18em] uppercase px-6" style={{ color: "var(--text-mute)" }}>GOVERNANCE · UTILITY · TRANSPARENCY · METHODOLOGY</span>,
          <span key="t4" className="font-mono text-[12px] tracking-[0.18em] uppercase px-6" style={{ color: "var(--orange)" }}>HEALTH AI · BIOAI · SCIENTIFIC WORKLOADS · RESEARCHER ACCESS</span>,
        ]}
      />

      {/* ── How it works — 4 layers ──────────────────────────── */}
      <RevealOnScroll><section id="layers" className="relative px-6 py-24 border-t border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="How it works" title="One ecosystem. Four connected layers." mint />

          <div className="grid lg:grid-cols-[1fr_300px] gap-12">
            <div className="space-y-px border-y border-[var(--hair-2)]">
              {[
                { n: "01", title: "Compute infrastructure", body: "GPU capacity for AI and scientific workloads. V100 access through AxonOS for researchers. B200 capacity through direct enterprise requests. Built with Oracle Cloud Infrastructure." },
                { n: "02", title: "Research and data",      body: "DeSci coordination built around practical infrastructure. User-controlled health data via CureRING. Voice biomarker research through A+Voice. Compute pathways for scientific teams." },
                { n: "03", title: "Interface and workflow", body: "AxonOS is where users, researchers, and compute access come together. Consent workflows, signal visibility, compute management — one interface instead of disconnected tools." },
                { n: "04", title: "Coordination and transparency", body: "AXGT supports governance and eligible utility across the ecosystem. The public dashboard tracks compute activity, buyback records, and burn transactions with methodology visible." },
              ].map((layer) => (
                <article key={layer.n} className="grid grid-cols-[80px_1fr] gap-8 py-8 border-t border-[var(--hair)]">
                  <div className="font-mono text-[11px] tracking-[0.16em]" style={{ color: "var(--orange)" }}>{layer.n}</div>
                  <div>
                    <h3 className="font-display font-light tracking-[-0.01em]" style={{ fontSize: "26px", color: "var(--text)" }}>{layer.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.55] max-w-[640px]" style={{ color: "var(--text-2)" }}>{layer.body}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="space-y-6">
              <div>
                <Eyebrow mint>STACK · LIVE</Eyebrow>
                <div className="mt-2"><FigPanel n={1} variant="lattice" /></div>
              </div>
              <div>
                <Eyebrow>SIGNAL · MESH</Eyebrow>
                <div className="mt-2"><FigPanel n={2} variant="constellation" /></div>
              </div>
            </aside>
          </div>
        </div>
      </section></RevealOnScroll>

      {/* ── Infrastructure ──────────────────────────────────── */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <PlusGrid />
        <AmbientPulses count={6} />
        <div className="relative max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Infrastructure"
            title="GPU compute for science and AI."
            body="Oracle Cloud Infrastructure. NVIDIA Inception Program. V100 for researchers through AxonOS grants. B200 for institutions through direct, quote-based requests."
          />
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              eyebrow="Infrastructure"
              title="Oracle Cloud + NVIDIA"
              body="Secure GPU infrastructure built with Oracle Cloud Infrastructure. NVIDIA Inception Program participant. Designed for health AI and scientific workloads."
            />
            <Card
              eyebrow="Access"
              title="Two clear paths"
              body="Research teams get V100 through AxonOS grants. Enterprise teams get B200 through direct quote-based requests. No confusing marketplace, no token-first gatekeeping."
            />
            <Card
              eyebrow="Transparency"
              title="Activity you can verify"
              body="The public dashboard tracks compute usage, GPU revenue, buyback records, and burn transactions — with methodology, source data, and update cadence visible."
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* ── Who you are ─────────────────────────────────────── */}
      <RevealOnScroll><section className="relative px-6 py-24 border-t border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="Who you are" title="Three ways into the ecosystem." />
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              eyebrow="Researchers"
              title="Compute for science that needs to run."
              body="Apply for V100 grants through AxonOS today. Join the rental waitlist for broader access. No enterprise procurement needed."
              cta={{ label: "Research path", href: "/research" }}
            />
            <Card
              eyebrow="Institutions"
              title="Enterprise GPU capacity with direct support."
              body="B200 capacity through quote-based intake. Token-optional. Built for AI labs, biotech, and organizations with larger workloads."
              cta={{ label: "Institution path", href: "/compute" }}
              highlight
            />
            <Card
              eyebrow="Community"
              title="Understand how the ecosystem fits together."
              body="Products, compute, governance, and transparency — how the layers connect. Clear explanations, no hype, no making the token the story."
              cta={{ label: "Explore the ecosystem", href: "/research" }}
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* ── Why DeSci — split feature ───────────────────────── */}
      <RevealOnScroll><section className="relative px-6 py-24 border-t border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14 items-start">
          <div>
            <Eyebrow>Why DeSci</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[640px]" style={{ fontSize: "clamp(34px, 4.4vw, 60px)", color: "var(--text)", fontWeight: 200 }}>
              Compute has a <span className="font-pixel" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.78em" }}>purpose</span> here.
            </h2>
            <p className="mt-5 max-w-[640px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              We are not another generic GPU marketplace. Our infrastructure exists to support health AI, scientific workloads,
              and researcher access. DeSci is how we organize that work — around participation, transparency, and shared
              infrastructure people can actually use.
            </p>
            <ul className="mt-7 space-y-3 max-w-[640px]">
              {[
                "GPU infrastructure for scientific workloads, not commodity rental",
                "User-controlled health data via CureRING",
                "AXGT coordinates governance and utility — not speculation",
                "Public dashboard tracks activity with methodology visible",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-2)" }}>
                  <span className="feed-bullet shrink-0 mt-[7px]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <SmartLink href="/research" className="btn-outline mt-8 inline-flex">
              Research and products <ArrowR />
            </SmartLink>
          </div>

          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow>Aside</Eyebrow>
            <h3 className="font-display font-light tracking-[-0.01em] mt-3" style={{ fontSize: "26px", color: "var(--text)" }}>
              Infrastructure with a mission
            </h3>
            <p className="mt-4 text-[15px] leading-[1.6]" style={{ color: "var(--text-2)" }}>
              Without DeSci, we are just a GPU vendor. With DeSci, the infrastructure supports science that needs compute, data, and coordination.
            </p>
            <div className="mt-8"><FigPanel n={7} variant="orbits" /></div>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* ── Final CTA ───────────────────────────────────────── */}
      <RevealOnScroll><section className="relative px-6 py-28 border-t border-[var(--hair-2)]">
        <div className="max-w-[1100px] mx-auto">
          <Eyebrow mint>Choose a path</Eyebrow>
          <h2 className="font-display font-light leading-[1.02] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "var(--text)", fontWeight: 200 }}>
            Start with the path that fits your work.
          </h2>
          <p className="mt-5 max-w-[720px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
            Whether you are running research workloads, evaluating enterprise GPU capacity, or exploring the AxonDAO ecosystem.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SmartLink href="/compute" className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
              Get compute access <ArrowR />
            </SmartLink>
            <SmartLink href="/research" className="btn-outline">
              Explore research <ArrowR />
            </SmartLink>
          </div>
        </div>
      </section></RevealOnScroll>

      <div className="-mt-4"><MegaText text="AXONDAO" /></div>
    </>
  );
}
