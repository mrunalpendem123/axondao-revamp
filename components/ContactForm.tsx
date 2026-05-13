"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowR } from "./ui";

const OPTIONS: { value: string; label: string }[] = [
  { value: "compute-research",   label: "Compute — V100 Research Grant (AxonOS grant program)" },
  { value: "compute-rental",     label: "Compute — V100 Public Rental (waitlist, planned)" },
  { value: "compute-enterprise", label: "Compute — B200 Enterprise Capacity (quote-based)" },
  { value: "compute",            label: "Compute — General inquiry" },
  { value: "research",           label: "Research collaboration (DeSci, BioAI, health AI)" },
  { value: "ecosystem",          label: "Ecosystem and AXGT (governance, utility, dashboard)" },
  { value: "partnership",        label: "Partnerships (institution, infrastructure, data)" },
  { value: "axonos",             label: "AxonOS beta access and compute grants" },
  { value: "dashboard",          label: "Dashboard and transparency" },
  { value: "other",              label: "Other" },
];

function ContactFormInner() {
  const params = useSearchParams();
  const initialInterest = params?.get("interest") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [timeline, setTimeline] = useState("");
  const [route, setRoute] = useState(initialInterest);
  const [computePath, setComputePath] = useState("");
  const [billing, setBilling] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // Update route when ?interest changes
    const i = params?.get("interest") || "";
    if (i && i !== route) setRoute(i);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const fallback = (v: string, def = "(not provided)") => (v.trim() ? v : def);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const subject = `AxonDAO inquiry: ${route || "general"}`;
    const body =
      `Name: ${fallback(name)}\n` +
      `Email: ${fallback(email)}\n` +
      `Organization: ${fallback(org)}\n` +
      `Route: ${route || "(not selected)"}\n` +
      `Compute path: ${fallback(computePath, "N/A")}\n` +
      `Billing preference: ${fallback(billing, "(not specified)")}\n` +
      `Timeline: ${fallback(timeline)}\n\n` +
      `Message:\n${fallback(message, "(no message)")}`;

    // Analytics — only if gtag exists
    if (typeof window !== "undefined" && (window as any).gtag) {
      try {
        (window as any).gtag("event", "contact_form_submit", {
          interest: route,
          billing,
          compute_path: computePath,
        });
      } catch {}
    }

    const mailto = `mailto:admin@axondao.io?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 400);
  };

  if (sent) {
    return (
      <div className="border border-[var(--hair-2)] p-8" style={{ background: "rgba(78,195,212,0.04)" }}>
        <div className="slash-label mb-3" style={{ color: "var(--mint)" }}>Success</div>
        <h3 className="font-display font-light tracking-[-0.01em]" style={{ fontSize: "28px", color: "var(--text)" }}>Request sent.</h3>
        <p className="mt-4 text-[15px] leading-[1.55] max-w-[640px]" style={{ color: "var(--text-2)" }}>
          Your email client should open with a pre-filled message. If it does not, email us directly at{" "}
          <a href="mailto:admin@axondao.io" className="underline underline-offset-4" style={{ color: "var(--mint)" }}>admin@axondao.io</a>.
        </p>
        <p className="mt-4 text-[13px] italic max-w-[640px]" style={{ color: "var(--text-mute)" }}>
          We review requests and follow up with the next step — usually within a few business days. Compute-related requests may take longer while we assess workload fit and capacity.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Row label="Name" required>
        <input className="input" type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />
      </Row>
      <Row label="Email" required>
        <input className="input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </Row>
      <Row label="Organization">
        <input className="input" type="text" placeholder="Company, lab, or institution (optional)" value={org} onChange={(e) => setOrg(e.target.value)} />
      </Row>
      <Row label="Timeline">
        <input className="input" type="text" placeholder="e.g. Q3 2026, immediate, exploratory" value={timeline} onChange={(e) => setTimeline(e.target.value)} />
      </Row>
      <Row label="What do you need?" required>
        <select className="input" value={route} onChange={(e) => setRoute(e.target.value)} required>
          <option value="">Select a path…</option>
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Row>
      <Row label="Target hardware">
        <input className="input" type="text" placeholder="e.g. V100, B200, not sure yet" value={computePath} onChange={(e) => setComputePath(e.target.value)} />
      </Row>
      <Row label="Preferred billing">
        <select className="input" value={billing} onChange={(e) => setBilling(e.target.value)}>
          <option value="">Either / Not sure</option>
          <option value="USD">USD (card or bank transfer)</option>
          <option value="AXGT">AXGT (optional discount eligibility)</option>
        </select>
      </Row>
      <Row label="Message" required>
        <textarea
          className="input"
          rows={5}
          placeholder="Tell us about your project, workload, use case, or question. The more specific you are, the faster we can route your request."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </Row>

      <div className="p-4 border border-[var(--hair-2)] text-[13px] leading-[1.55]" style={{ color: "var(--text-mute)", background: "rgba(245,166,35,0.04)" }}>
        <strong style={{ color: "var(--orange)" }}>Privacy:</strong>{" "}
        Please do not send sensitive health data, patient data, private datasets, keys, passwords, credentials, or confidential research data through this form.
      </div>

      <button type="submit" disabled={submitting} className="btn-outline mt-2" style={{ background: "rgba(78,195,212,0.08)" }}>
        {submitting ? "Sending…" : "Send request"} <ArrowR />
      </button>

      <style jsx>{`
        .input {
          width: 100%;
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--hair-2);
          color: var(--text);
          padding: 12px 14px;
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color .15s, background .15s;
        }
        .input:focus { border-color: var(--mint); background: rgba(78,195,212,0.05); }
        .input::placeholder { color: var(--text-mute); }
        select.input { appearance: none; -webkit-appearance: none; background-image: linear-gradient(45deg, transparent 50%, var(--mint) 50%), linear-gradient(135deg, var(--mint) 50%, transparent 50%); background-position: calc(100% - 18px) 16px, calc(100% - 12px) 16px; background-size: 6px 6px, 6px 6px; background-repeat: no-repeat; }
      `}</style>
    </form>
  );
}

function Row({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block slash-label mb-2">{label}{required && <span style={{ color: "var(--orange)" }}> *</span>}</span>
      {children}
    </label>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={null}>
      <ContactFormInner />
    </Suspense>
  );
}
