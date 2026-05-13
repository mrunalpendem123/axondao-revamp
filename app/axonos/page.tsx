import FigPanel from "@/components/FigPanel";
import { Hero, SectionHeader, Card, Eyebrow, SmartLink, ArrowR } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "AxonOS | AxonDAO",
  description: "A full Linux desktop with GPU-native containers. Compute grants in closed beta. Public access coming with mainnet migration.",
};

export default function AxonOSPage() {
  return (
    <>
      <Hero
        eyebrow="AxonOS"
        h1={
          <>
            The <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>interface</span> layer for AxonDAO.
          </>
        }
        body="A GPU-native research environment in your browser, designed for direct GPU access. CUDA, ROCm, and oneAPI tooling available in AxonOS demo environments. Closed beta with compute grants. Public access and paid customers coming with mainnet migration. Performance details subject to published technical documentation."
        primaryCta={{ label: "Apply for beta access", href: "/contact?interest=axonos" }}
        secondaryCta={{ label: "Try the demo", href: "https://demo.axonos.io" }}
      />

      {/* What AxonOS does */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="What AxonOS does"
            title="A GPU-native research environment."
            body="AxonOS is designed for direct GPU access through a research-focused desktop. Forked from DeSciOS, with JupyterLab, RStudio, bioinformatics tools, and AI assistant available in the demo environment. Performance details subject to published technical documentation."
          />
          <div className="grid md:grid-cols-3 gap-6">
            <Card
              eyebrow="Compute"
              title="Designed for direct GPU access."
              body="CUDA, ROCm, and oneAPI tooling available in the demo environment. Manage V100 and B200 access from one interface. Performance details subject to published technical documentation."
            />
            <Card
              eyebrow="Data"
              title="Control your signals."
              body="Connect CureRING. View biometric data with full consent controls. Decide what you share and for what purpose."
            />
            <Card
              eyebrow="Research"
              title="A scientific research desktop."
              body="Integrated environment with scientific tooling, accessible through your browser in AxonOS demo environments."
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* For researchers — split */}
      <RevealOnScroll><section className="relative px-6 py-24 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Eyebrow>For researchers</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[680px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              Compute grants through AxonOS.
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              The current beta is focused on getting researchers access to compute. Apply for a V100 grant, manage your workload through AxonOS, and help us build the interface that will support paid customers at scale.
            </p>
            <ul className="mt-7 space-y-3 max-w-[680px]">
              {[
                "V100 compute access through AxonOS grants",
                "GPU-native research environment with scientific tooling",
                "Help shape the platform before public launch",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-2)" }}>
                  <span className="feed-bullet shrink-0 mt-[7px]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <SmartLink href="/contact?interest=axonos" className="btn-outline mt-8 inline-flex">
              Apply for beta access <ArrowR />
            </SmartLink>
          </div>
          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow mint>DESKTOP · STREAM</Eyebrow>
            <div className="mt-2"><FigPanel n={11} variant="scan" /></div>
            <h3 className="font-display font-light tracking-[-0.01em] mt-8" style={{ fontSize: "24px", color: "var(--text)" }}>
              Try the demo
            </h3>
            <p className="mt-4 text-[15px] leading-[1.6]" style={{ color: "var(--text-2)" }}>
              See what the AxonOS environment looks like — a GPU-native research desktop with scientific tools, accessible through your browser.
            </p>
            <SmartLink href="https://demo.axonos.io" className="btn-outline mt-6 inline-flex">
              Launch demo <ArrowR />
            </SmartLink>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* Roadmap */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeader
            eyebrow="Roadmap"
            title="From beta to public infrastructure."
            body="Closed beta with researcher grants now. Public access and paid customers next. Mainnet with full ecosystem interface, AXGT payments, and staking utility (pending review) after that."
          />
        </div>
      </section></RevealOnScroll>
    </>
  );
}
