import Link from "next/link";
import { GlobeGlyph, SmartLink } from "./ui";

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--hair-2)]">
      <div className="max-w-[1380px] mx-auto px-6 py-20 grid md:grid-cols-[1.6fr_1fr_1fr] gap-12">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <GlobeGlyph />
            <span className="globe-badge">DAO</span>
          </div>
          <p className="text-[14.5px] leading-[1.6] max-w-[420px]" style={{ color: "var(--text-2)" }}>
            AxonDAO connects user-owned health signals, research workflows, AI infrastructure, and ecosystem governance into one DeSci platform.
          </p>
          <p className="mt-6 text-[12px] tracking-[0.04em]" style={{ color: "var(--text-mute)" }}>
            AXGT is described as governance and utility infrastructure, not as an investment product.
          </p>
        </div>

        <FooterGroup
          title="Platform"
          items={[
            { label: "Compute",    href: "/compute" },
            { label: "AxonOS",     href: "/axonos" },
            { label: "Research",   href: "/research" },
            { label: "Governance", href: "/axgt" },
            { label: "Dashboard",  href: "/dashboard" },
          ]}
        />

        <FooterGroup
          title="Connect"
          items={[
            { label: "Contact",        href: "/contact" },
            { label: "Community",      href: "https://discord.com/invite/Sbfb3Hh3YX" },
            { label: "Official links", href: "https://whitepaper.axondao.io/axondao/social-listings-and-links" },
          ]}
        />
      </div>

      <div className="border-t border-[var(--hair)]">
        <div className="max-w-[1380px] mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-[11px] tracking-[0.10em]" style={{ color: "var(--text-mute)" }}>
            © AxonDAO
          </div>
          <div className="font-mono text-[11px] tracking-[0.10em]" style={{ color: "var(--text-mute)" }}>
            <a href="mailto:admin@axondao.io" className="hover:text-[var(--mint)] transition">admin@axondao.io</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <div className="slash-label mb-5">{title}</div>
      <ul className="space-y-3">
        {items.map((it) => (
          <li key={it.label}>
            <SmartLink href={it.href} className="text-[14px] hover:text-[var(--mint)] transition" style={{ color: "var(--text-2)" }}>
              {it.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
