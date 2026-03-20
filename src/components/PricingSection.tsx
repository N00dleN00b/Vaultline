import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const tiers = [
  {
    name: "Essentials",
    price: "$1,500",
    bestFor: "1–25 employees",
    features: [
      "EDR / Endpoint Protection",
      "Monthly MITRE ATT&CK report",
      "Quarterly phishing simulations",
      "Annual security awareness training",
      "Monthly vulnerability scanning",
      "IR plan template provided",
      "HIPAA / basic compliance support",
    ],
    highlight: false,
  },
  {
    name: "Shield",
    price: "$3,000",
    bestFor: "25–100 employees",
    features: [
      "Everything in Essentials, plus:",
      "Weekly ATT&CK dashboard",
      "Monthly phishing campaigns",
      "Quarterly training modules",
      "Bi-weekly scans + AI triage",
      "Custom IR plan built",
      "SOC 2 / HIPAA / ISO 27001",
      "Policy template library",
    ],
    highlight: true,
  },
  {
    name: "Fortress",
    price: "$5,500",
    bestFor: "100–250 employees + CMMC",
    features: [
      "Everything in Shield, plus:",
      "Real-time ATT&CK alerts",
      "Bi-weekly custom phishing scenarios",
      "Ongoing role-based training",
      "Continuous scanning + remediation SLA",
      "Custom IR plan + tabletop exercise",
      "CMMC L1 & L2 full support",
      "Full doc buildout + automation",
    ],
    highlight: false,
  },
];

export default function PricingSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="pricing" className="py-24 md:py-32 bg-vl-navy-deep">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Simple Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Flat-rate plans. No per-user fees.
          </h2>
          <p className="mt-4 text-white/50 text-pretty max-w-lg mx-auto">
            Every plan includes the full security stack. Pick the tier that
            matches your team size and support needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {tiers.map((t, i) => (
            <div
              key={t.name}
              className={`relative rounded-xl p-7 flex flex-col transition-all duration-300 ${
                t.highlight
                  ? "bg-card border-2 border-primary shadow-xl shadow-primary/10 scale-[1.02]"
                  : "bg-white/5 border border-white/10"
              } ${isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"}`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3
                className={`text-lg font-bold ${
                  t.highlight ? "text-foreground" : "text-white"
                }`}
              >
                {t.name}
              </h3>
              <p
                className={`text-xs mt-1 ${
                  t.highlight ? "text-muted-foreground" : "text-white/45"
                }`}
              >
                Best for {t.bestFor}
              </p>

              <div className="mt-5 mb-6">
                <span
                  className={`text-4xl font-extrabold tabular-nums ${
                    t.highlight ? "text-foreground" : "text-white"
                  }`}
                >
                  {t.price}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    t.highlight ? "text-muted-foreground" : "text-white/40"
                  }`}
                >
                  /mo
                </span>
              </div>

              <ul className="flex-1 space-y-3 mb-8">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      className={`mt-0.5 shrink-0 ${
                        t.highlight ? "text-primary" : "text-primary/70"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        t.highlight ? "text-foreground/80" : "text-white/65"
                      }`}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`inline-flex items-center justify-center h-11 rounded-lg font-semibold text-sm active:scale-[0.97] transition-all duration-150 ${
                  t.highlight
                    ? "bg-primary text-primary-foreground hover:brightness-110 shadow-md shadow-primary/20"
                    : "border border-white/15 text-white/80 hover:bg-white/5"
                }`}
              >
                Choose {t.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
