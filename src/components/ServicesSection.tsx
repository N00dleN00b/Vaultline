import { Shield, Fish, Scan, FileText, Award } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: Shield,
    title: "Endpoint Detection & Response",
    desc: "24/7 endpoint monitoring with automated threat containment. Every detection mapped to the MITRE ATT&CK framework with executive-ready reports.",
  },
  {
    icon: Fish,
    title: "Phishing Simulation & Training",
    desc: "Continuous phishing campaigns with real-time analytics. Role-based security awareness training that changes behavior, not just checkboxes.",
  },
  {
    icon: Scan,
    title: "AI-Powered Vulnerability Scanning",
    desc: "Findings prioritized by real-world exploitability and business impact — not just CVSS score. Plain-English remediation steps included.",
  },
  {
    icon: FileText,
    title: "Incident Response Planning",
    desc: "Custom IR plans with communication runbooks, containment procedures, and regulatory notification checklists. Tabletop exercises for leadership.",
  },
  {
    icon: Award,
    title: "CMMC Compliance-as-a-Service",
    desc: "From gap assessment to assessment readiness — including full documentation buildout. The fastest path from zero to CMMC certified.",
  },
];

export default function ServicesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            One platform. Complete protection.
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty max-w-lg mx-auto">
            Every VaultLine client gets the full security stack — we compete on
            depth and support, not feature gating.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group relative rounded-xl border border-border bg-card p-7 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5 ${
                isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"
              } ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-vl-green-light text-primary mb-5">
                <s.icon size={20} />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
