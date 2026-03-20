import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ShieldCheck, Lock, Award, Clock } from "lucide-react";

const badges = [
  { icon: ShieldCheck, label: "SOC 2 Compliant Practices" },
  { icon: Lock, label: "Data Encrypted at Rest & Transit" },
  { icon: Award, label: "CMMC Registered Practitioner" },
  { icon: Clock, label: "24/7 Threat Monitoring" },
];

export default function TrustBar() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-12 bg-background border-y border-border">
      <div className="container" ref={ref}>
        <div
          className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-4 ${
            isVisible ? "animate-reveal-up" : "opacity-0"
          }`}
        >
          {badges.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-2.5"
            >
              <b.icon size={18} className="text-primary/60" />
              <span className="text-xs font-medium text-muted-foreground tracking-wide">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
