import FigPanel from "@/components/FigPanel";
import { Hero, SectionHeader, Card, Eyebrow, SmartLink, ArrowR } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "Compute | AxonDAO",
  description: "GPU compute for research and AI workloads. V100 through AxonOS grants. B200 enterprise capacity through direct, quote-based requests.",
};

export default function ComputePage() {
  return (
    <>
      <Hero
        eyebrow="AxonDAO compute"
        h1={
          <>
            <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>GPU</span>{" "}
            compute for research and AI workloads.
          </>
        }
        body="V100 access through AxonOS grants today, public rental coming soon. B200 enterprise capacity through direct, quote-based requests. Built with Oracle Cloud Infrastructure. NVIDIA Inception Program participant."
        primaryCta={{ label: "Request compute access", href: "/contact?interest=compute" }}
      />

      {/* Compute routes */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Compute routes"
            title="Two paths. Different needs."
            body="Research teams get fast access and simple onboarding. Enterprise teams get capacity planning and direct conversations. We separate these paths so the intake process matches the workload."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <Card
              eyebrow="Research access"
              title="V100 through AxonOS"
              body="For labs, DeSci teams, students, and builders. Grant-led access today. Public rental coming through AxonOS. Simple onboarding, no enterprise procurement."
              bullets={[
                "Grant-led access now",
                "AxonOS-connected workflow",
                "Public rental waitlist open",
              ]}
              cta={{ label: "Apply for research access", href: "/research" }}
            />
            <Card
              eyebrow="Enterprise capacity"
              title="B200 by direct quote"
              body="For larger AI and scientific workloads. Direct conversations, capacity planning, procurement-safe terms. Quote-based, token-optional, enterprise-grade infrastructure."
              bullets={[
                "Quote-based pricing",
                "Token-optional paths",
                "Direct support and routing",
              ]}
              cta={{ label: "Request enterprise quote", href: "/contact?interest=compute-enterprise" }}
              highlight
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Infrastructure split */}
      <RevealOnScroll><section className="relative px-6 py-24 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            <Eyebrow>Infrastructure</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3 max-w-[680px]" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              Secure GPU infrastructure for institutions and researchers.
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
              We run GPU compute on Oracle Cloud Infrastructure, built for health AI and scientific workloads. Encryption-by-default. Customer-managed keys. US-based regions. Institutional teams get direct conversations, procurement flexibility, and capacity planning — no token-first workflows, no self-serve confusion.
            </p>
            <ul className="mt-7 space-y-3 max-w-[680px]">
              {[
                "Oracle Cloud Infrastructure",
                "NVIDIA Inception Program",
                "V100: grant-led researcher access through AxonOS",
                "B200: enterprise capacity through direct quote-based requests",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3 text-[14.5px]" style={{ color: "var(--text-2)" }}>
                  <span className="feed-bullet shrink-0 mt-[7px]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <SmartLink href="/contact?interest=compute" className="btn-outline mt-8 inline-flex">
              Request compute <ArrowR />
            </SmartLink>
          </div>
          <aside className="lg:pl-10 lg:border-l border-[var(--hair-2)]">
            <Eyebrow mint>STREAM · LIVE</Eyebrow>
            <div className="mt-2"><FigPanel n={3} variant="bars" /></div>
            <h3 className="font-display font-light tracking-[-0.01em] mt-8" style={{ fontSize: "24px", color: "var(--text)" }}>
              How access works
            </h3>
            <p className="mt-4 text-[15px] leading-[1.6]" style={{ color: "var(--text-2)" }}>
              Tell us what you are building, what hardware you need, your timeline, and whether you are looking for researcher access or enterprise capacity. We review workload fit and route you to the right next step.
            </p>
          </aside>
        </div>
      </section></RevealOnScroll>

      {/* Use cases */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="Use cases" title="Compute for real workloads." body="Organizations evaluate or request capacity for:" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              "AI model training and inference",
              "BioAI and health AI workloads",
              "Research infrastructure",
              "Scientific computing",
              "Data-heavy experimentation",
              "DeSci ecosystem collaboration",
              "Institution-to-researcher compute access programs",
            ].map((use) => (
              <li key={use} className="border border-[var(--hair-2)] px-5 py-4 text-[14.5px]" style={{ color: "var(--text)" }}>
                <span className="feed-bullet" style={{ marginRight: 10 }} />
                {use}
              </li>
            ))}
          </ul>
        </div>
      </section></RevealOnScroll>
    </>
  );
}
