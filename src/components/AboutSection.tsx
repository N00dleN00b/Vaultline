import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Shield, Award, Handshake, GraduationCap } from "lucide-react";

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-5xl mx-auto">
          {/* Story */}
          <div className={isVisible ? "animate-reveal-up" : "opacity-0"}>
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
              About VaultLine
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance mb-6">
              Born from frustration with the status quo
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed text-pretty">
              <p>
                VaultLine Security was founded by cybersecurity practitioners who spent
                years watching small businesses get priced out of real protection. Enterprise
                MSSPs charge six figures. IT generalists do their best but lack depth.
                Compliance consultants hand you a report and walk away.
              </p>
              <p>
                We built VaultLine to close that gap — a managed security provider that
                delivers enterprise-grade protection at prices that don't require an
                enterprise budget. Every client, regardless of size, gets the same complete
                security stack.
              </p>
              <p>
                Our team brings experience from the Department of Defense, Fortune 500
                security operations centers, and compliance consulting. We've been on both
                sides of the audit table, and we know what it takes to get certified and
                stay protected.
              </p>
            </div>
          </div>

          {/* Credentials & Values */}
          <div className={`space-y-5 ${isVisible ? "animate-reveal-up stagger-2" : "opacity-0"}`}>
            {[
              {
                icon: Award,
                title: "Credentials & Expertise",
                desc: "CMMC Registered Practitioner Organization (RPO). Team members hold CISSP, CISM, CompTIA Security+, and CySA+ certifications. Former DoD and SOC analysts.",
              },
              {
                icon: Shield,
                title: "Our Security Promise",
                desc: "We practice what we preach — our own infrastructure meets the same standards we set for clients. SOC 2-aligned operations, encrypted communications, and continuous monitoring.",
              },
              {
                icon: Handshake,
                title: "Partner-First Approach",
                desc: "We act as an extension of your team, not a faceless vendor. Direct access to your security expert. No call centers. No ticket queues for critical issues.",
              },
              {
                icon: GraduationCap,
                title: "Investing in the Next Generation",
                desc: "We actively mentor and hire early-career security professionals. With new grad job markets tougher than ever, VaultLine creates real pathways into cybersecurity through apprenticeships, co-ops, and paid training programs.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-center h-9 w-9 shrink-0 rounded-lg bg-vl-green-light text-primary">
                  <item.icon size={17} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed text-pretty">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
