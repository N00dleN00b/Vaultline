import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Crosshair, Stethoscope, Briefcase, Building2 } from "lucide-react";

const segments = [
  { icon: Crosshair, label: "Defense SMBs", pain: "No idea where to start with CMMC documentation", profile: "5–200 employees, DoD subcontractors" },
  { icon: Stethoscope, label: "Healthcare Orgs", pain: "HIPAA exposure, ransomware risk, no IT staff", profile: "Small clinics, dental & behavioral health" },
  { icon: Briefcase, label: "Professional Firms", pain: "Client data liability, cyber insurance gaps", profile: "Law offices, CPAs, financial advisors" },
  { icon: Building2, label: "General SMBs", pain: "Phishing, ransomware, no security expertise", profile: "Any business with 10–250 employees" },
];

export default function TargetSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Who We Serve
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Security that meets you where you are
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {segments.map((s, i) => (
            <div
              key={s.label}
              className={`rounded-xl border border-border bg-card p-6 text-center ${
                isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"
              }`}
            >
              <div className="flex items-center justify-center h-11 w-11 mx-auto rounded-lg bg-vl-green-light text-primary mb-4">
                <s.icon size={20} />
              </div>
              <h3 className="text-sm font-bold text-foreground mb-1">{s.label}</h3>
              <p className="text-xs text-muted-foreground mb-3">{s.profile}</p>
              <p className="text-xs text-primary/80 font-medium italic">
                "{s.pain}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
