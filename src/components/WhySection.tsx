import { useScrollReveal } from "@/hooks/useScrollReveal";
import { DollarSign, BarChart3, Layers, User } from "lucide-react";

const reasons = [
  {
    icon: DollarSign,
    title: "10x more affordable than enterprise MSSPs",
    desc: "Flat pricing built for companies with 10–250 employees. No per-seat model, no surprise invoices.",
  },
  {
    icon: Layers,
    title: "Everything under one roof",
    desc: "EDR, phishing, compliance, IR planning, and vulnerability management — one platform, one bill, one team.",
  },
  {
    icon: BarChart3,
    title: "Stakeholder-grade reporting",
    desc: "Every service produces executive-ready dashboards. Show your board, insurer, or auditor exactly where you stand.",
  },
  {
    icon: User,
    title: "Founder accessibility",
    desc: "You work directly with the security expert — not a call center. We're a partner, not a vendor.",
  },
];

export default function WhySection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="why" className="py-24 md:py-32 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Why VaultLine
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Built for the 99% that enterprise security ignores
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`flex gap-5 rounded-xl border border-border bg-card p-7 ${
                isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"
              }`}
            >
              <div className="flex items-center justify-center h-10 w-10 shrink-0 rounded-lg bg-vl-green-light text-primary">
                <r.icon size={20} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground mb-1">
                  {r.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {r.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
