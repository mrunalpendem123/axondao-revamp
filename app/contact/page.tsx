import ContactForm from "@/components/ContactForm";
import { Hero, SectionHeader, Card, Eyebrow, SmartLink, ArrowR } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "Contact | AxonDAO",
  description: "Reach out for compute access, enterprise GPU capacity, research collaboration, ecosystem questions, or partnership conversations.",
};

const CARDS: { eyebrow: string; title: string; body: string; cta: { label: string; href: string }; highlight?: boolean }[] = [
  { eyebrow: "Compute",     title: "V100 researcher grant",     body: "V100 access through AxonOS grants for research teams. Tell us about your project.",
    cta: { label: "Apply for V100 grant",       href: "/contact?interest=compute-research#form" }, highlight: true },
  { eyebrow: "Compute",     title: "V100 public rental",        body: "Join the waitlist for self-service V100 rental access through AxonOS. Coming soon.",
    cta: { label: "Join rental waitlist",       href: "/contact?interest=compute-rental#form" } },
  { eyebrow: "Enterprise",  title: "B200 enterprise capacity",  body: "B200 capacity through direct, quote-based requests. Token-optional procurement.",
    cta: { label: "Request enterprise quote",   href: "/contact?interest=compute-enterprise#form" } },
  { eyebrow: "Research",    title: "Research collaboration",    body: "DeSci teams, scientists, labs working on BioAI or health AI workflows.",
    cta: { label: "Start research conversation",href: "/contact?interest=research#form" } },
  { eyebrow: "AxonOS",      title: "AxonOS beta access",        body: "Apply for closed beta, compute grants, or early access to the AxonOS interface.",
    cta: { label: "Apply for beta",             href: "/contact?interest=axonos#form" } },
  { eyebrow: "Ecosystem",   title: "Governance and AXGT",       body: "Questions about governance, utility, dashboard, or ecosystem participation.",
    cta: { label: "Ask ecosystem question",     href: "/contact?interest=ecosystem#form" } },
  { eyebrow: "Partnership", title: "Partnerships",              body: "Organizations interested in working with AxonDAO across compute, research, or infrastructure.",
    cta: { label: "Discuss partnership",        href: "/contact?interest=partnership#form" } },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        eyebrow="Contact AxonDAO"
        h1={
          <>
            Talk to <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>us</span>.
          </>
        }
        body="Reach out for compute access, enterprise GPU capacity, research collaboration, ecosystem questions, or partnership conversations."
        primaryCta={{ label: "Skip to form", href: "#form" }}
      />

      {/* What do you need? */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="What do you need?" title="Pick the closest path." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {CARDS.map((c) => (
              <Card
                key={c.title}
                eyebrow={c.eyebrow}
                title={c.title}
                body={c.body}
                cta={c.cta}
                highlight={c.highlight}
              />
            ))}
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Form */}
      <RevealOnScroll><section id="form" className="relative px-6 py-24 scroll-mt-32">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-14">
          <div>
            <Eyebrow mint>Send us the details</Eyebrow>
            <h2 className="font-display font-light leading-[1.05] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(30px, 3.8vw, 52px)", color: "var(--text)", fontWeight: 200 }}>
              The more specific you are, the faster we route your request.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.6] max-w-[480px]" style={{ color: "var(--text-2)" }}>
              For compute requests, include the workload, hardware target, timeline, and whether you are looking for researcher access or enterprise capacity.
            </p>
          </div>
          <ContactForm />
        </div>
      </section></RevealOnScroll>

      {/* Final CTA */}
      <RevealOnScroll><section className="relative px-6 py-24 border-t border-[var(--hair-2)]">
        <div className="max-w-[1100px] mx-auto">
          <Eyebrow>Next</Eyebrow>
          <h2 className="font-display font-light leading-[1.02] tracking-[-0.02em] mt-3" style={{ fontSize: "clamp(34px, 4.6vw, 64px)", color: "var(--text)", fontWeight: 200 }}>
            What happens next.
          </h2>
          <p className="mt-5 max-w-[720px] text-[16px] leading-[1.55]" style={{ color: "var(--text-2)" }}>
            We review the request, route it to the right path, and follow up with the next step. Compute-related requests may need more detail on workload size, timeline, and capacity requirements.
          </p>
          <div className="mt-8">
            <SmartLink href="/compute" className="btn-outline" style={{ background: "rgba(78,195,212,0.08)" }}>
              Explore compute <ArrowR />
            </SmartLink>
          </div>
        </div>
      </section></RevealOnScroll>
    </>
  );
}
