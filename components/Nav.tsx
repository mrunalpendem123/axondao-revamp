import Link from "next/link";
import { ChatGlyph } from "./ui";
import { LiveClock } from "./motion";

const NAV_ITEMS: [string, string, string][] = [
  ["P", "PLATFORM",   "/"],
  ["C", "COMPUTE",    "/compute"],
  ["O", "AXONOS",     "/axonos"],
  ["R", "RESEARCH",   "/research"],
  ["G", "GOVERNANCE", "/axgt"],
  ["D", "DASHBOARD",  "/dashboard"],
];

export default function Nav() {
  return (
    <header
      className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between"
      style={{ background: "linear-gradient(180deg, var(--bg) 80%, transparent)" }}
    >
      <div className="flex items-center gap-3">
        <Link
          href="/"
          aria-label="AxonDAO home"
          className="p-1 rounded-md"
          style={{ background: "rgba(78,195,212,0.10)", border: "1px solid rgba(78,195,212,0.30)" }}
        >
          <ChatGlyph />
        </Link>
        <Link href="/" className="hidden xl:block ml-1 font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--text-2)] hover:text-[var(--text)] transition">
          AxonDAO · <span style={{ color: "var(--mint)" }}>AI-powered DeSci infrastructure</span>
        </Link>
        <div className="flex items-center gap-1 ml-3 flex-wrap">
          {NAV_ITEMS.map(([k, label, href]) => (
            <Link key={k} href={href} className="keynav">
              <span className="k">[{k}]</span>
              <span>{label}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="hidden md:inline-flex live-chip" style={{ padding: "4px 10px", fontSize: 10, letterSpacing: "0.16em" }}>
          <LiveClock />
        </span>
        <a href="mailto:admin@axondao.io" className="keynav">
          <span className="k">[↗]</span>
          <span>CONTACT</span>
        </a>
      </div>
    </header>
  );
}
