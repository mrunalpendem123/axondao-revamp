import FigPanel from "@/components/FigPanel";
import { Hero, SectionHeader, Card } from "@/components/ui";
import { RevealOnScroll, AmbientPulses } from "@/components/motion";

export const metadata = {
  title: "Research | AxonDAO",
  description: "Science that needs compute, data, and coordination. GPU compute through AxonOS grants. User-controlled data via CureRING and A+Voice.",
};

export default function ResearchPage() {
  return (
    <>
      <Hero
        eyebrow="Research and products"
        h1={
          <>
            Science that needs <span className="font-pixel pixel-live" style={{ color: "var(--orange)", fontWeight: 700, fontSize: "0.74em" }}>compute</span>, data, and coordination.
          </>
        }
        body="GPU compute through AxonOS grants. User-controlled data via CureRING and A+Voice. A coordination model that connects participation to real infrastructure — not speculation."
        primaryCta={{ label: "Apply for compute grant", href: "/contact?interest=research" }}
        secondaryCta={{ label: "Explore AxonOS", href: "https://os.axondao.io" }}
      />

      {/* Products */}
      <RevealOnScroll><section className="relative px-6 py-24 border-y border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Products"
            title="Four products. One ecosystem."
            body="Each product has a clear role. Additional projects — research verticals, experience tracking, consumer wellness — are discoverable on AxonOS."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card
              eyebrow="Personal signal layer"
              title="CureRING"
              body="The wearable and personal signal layer of AxonDAO. Captures biometric health data that users control and consent to share. Makes the ecosystem tangible — a practical entry point into user-owned health data."
              bullets={[
                "Biometric signal capture",
                "User-controlled health data",
                "Connected to AxonOS",
              ]}
            />
            <Card
              eyebrow="Voice biomarker research"
              title="A+Voice"
              body="Explores speech as a non-invasive signal layer for health research. A research initiative — claims stay qualified and scientific. Not validated diagnosis."
              bullets={[
                "Speech-pattern analysis",
                "Non-invasive data capture",
                "Research-stage — careful wording",
              ]}
            />
            <Card
              eyebrow="Interface layer"
              title="AxonOS"
              body="The operating layer where participation, consent, compute access, and research workflows come together. Available on mobile. Makes AxonDAO usable instead of abstract."
              bullets={[
                "Consent workflows",
                "Compute access management",
                "Research participation",
              ]}
              highlight
            />
            <Card
              eyebrow="Infrastructure layer"
              title="AxonGPU"
              body="The compute pillar of AxonDAO. GPU infrastructure for AI and scientific workloads. V100 through AxonOS for researchers, B200 for enterprise. Built with Oracle Cloud."
              bullets={[
                "V100 research access",
                "B200 enterprise capacity",
                "Scientific AI workloads",
              ]}
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Compute access */}
      <RevealOnScroll><section className="relative px-6 py-24 border-b border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader
            eyebrow="Compute access"
            title="GPU compute for research."
            body="V100 access through AxonOS grants today. Public rental coming. No enterprise procurement needed."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <Card
              eyebrow="Access"
              title="V100 grants available now."
              body="Current V100 compute is routed through AxonOS-linked grants. Tell us what you are building, what compute you need, and what outcome you are working toward."
              cta={{ label: "Apply for V100 grant", href: "/contact?interest=compute-research#form" }}
            />
            <Card
              eyebrow="Coming soon"
              title="Public rental through AxonOS."
              body="We are building public V100 rental access through AxonOS — one interface to request, manage, and use compute instead of pushing researchers through a heavy enterprise process."
              cta={{ label: "Join rental waitlist", href: "/contact?interest=compute-rental#form" }}
            />
          </div>
        </div>
      </section></RevealOnScroll>

      {/* Workloads */}
      <RevealOnScroll><section className="relative px-6 py-24">
        <div className="max-w-[1380px] mx-auto">
          <SectionHeader eyebrow="Workloads" title="Useful workloads are welcome." body="We are a fit for:" />
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
            {[
              "Health AI experiments",
              "BioAI research",
              "Model training and inference",
              "DeSci tooling",
              "Scientific data workflows",
              "Early-stage research prototypes",
              "Open research and ecosystem projects",
            ].map((use) => (
              <li key={use} className="border border-[var(--hair-2)] px-5 py-4 text-[14.5px]" style={{ color: "var(--text)" }}>
                <span className="feed-bullet" style={{ marginRight: 10 }} />
                {use}
              </li>
            ))}
          </ul>
          <p className="text-[14px] italic max-w-[720px]" style={{ color: "var(--text-mute)" }}>
            We care more about workload fit and research usefulness than polished institutional packaging.
          </p>
        </div>
      </section></RevealOnScroll>
    </>
  );
}
