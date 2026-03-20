import { useScrollReveal } from "@/hooks/useScrollReveal";

const phases = [
  { step: "01", title: "Gap Assessment", desc: "Evaluate current state vs. CMMC requirements. Prioritized remediation roadmap." },
  { step: "02", title: "Policy Library Buildout", desc: "20+ policies generated from our automated template engine, customized to your operations." },
  { step: "03", title: "SSP Development", desc: "System Security Plan documenting how each CMMC practice is implemented." },
  { step: "04", title: "POA&M Management", desc: "Track all gaps, owners, and target remediation dates in a living document." },
  { step: "05", title: "Evidence Collection", desc: "Automated evidence pulled from EDR, training, and scanning — mapped to CMMC controls." },
  { step: "06", title: "Assessment Readiness", desc: "Mock assessment walk-through. Prepare your team for C3PAO interview and artifact review." },
];

export default function CMMCSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="cmmc" className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Our Anchor Service
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            CMMC Compliance — from zero to assessment-ready
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty max-w-xl mx-auto">
            Documentation is the most painful part of CMMC. Our automation engine
            pre-fills 70–80% of your System Security Plan, cutting months of
            consultant work into weeks.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {phases.map((p, i) => (
            <div
              key={p.step}
              className={`rounded-xl border border-border bg-card p-6 ${
                isVisible ? `animate-reveal-up stagger-${Math.min(i + 1, 5)}` : "opacity-0"
              }`}
            >
              <span className="text-2xl font-extrabold text-primary/20 font-mono">
                {p.step}
              </span>
              <h3 className="text-base font-semibold text-foreground mt-2 mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className={`mt-12 max-w-3xl mx-auto rounded-xl bg-vl-green-light border border-primary/10 p-8 text-center ${isVisible ? "animate-reveal-up stagger-5" : "opacity-0"}`}>
          <p className="text-sm text-foreground/80 leading-relaxed">
            <span className="font-semibold text-foreground">Traditional consultants charge $50K–$150K</span>{" "}
            for CMMC documentation alone. VaultLine delivers the same outcome
            starting at <span className="font-semibold text-primary">$5,000</span> for
            Level 1 — with ongoing maintenance included in your retainer.
          </p>
        </div>
      </div>
    </section>
  );
}
