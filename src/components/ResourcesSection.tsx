import { useScrollReveal } from "@/hooks/useScrollReveal";
import { FileText, Video, BookOpen, ExternalLink } from "lucide-react";

const resources = [
  {
    icon: BookOpen,
    tag: "Guide",
    title: "CMMC Explained in Plain English",
    desc: "A no-jargon walkthrough of what CMMC means for your business, which level you need, and what the certification process actually looks like.",
    cta: "Read the guide",
  },
  {
    icon: FileText,
    tag: "Checklist",
    title: "SMB Security Readiness Checklist",
    desc: "A 15-point self-assessment you can run today. Covers endpoint protection, access controls, backup strategy, and employee training basics.",
    cta: "Download checklist",
  },
  {
    icon: Video,
    tag: "Webinar",
    title: "Phishing in 2025: What's Changed",
    desc: "A 20-minute recorded session covering the latest phishing tactics, why traditional training fails, and how simulation-driven programs work.",
    cta: "Watch now",
  },
];

export default function ResourcesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="resources" className="py-24 md:py-32 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Resources
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Learn before you commit
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty max-w-lg mx-auto">
            Free guides, checklists, and expert insight — because informed
            clients make the best partners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {resources.map((r, i) => (
            <div
              key={r.title}
              className={`group flex flex-col rounded-xl border border-border bg-card p-7 transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/5 ${
                isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"
              }`}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-vl-green-light text-primary">
                  <r.icon size={17} />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary/70">
                  {r.tag}
                </span>
              </div>

              <h3 className="text-base font-semibold text-foreground mb-2">
                {r.title}
              </h3>
              <p className="flex-1 text-sm text-muted-foreground leading-relaxed text-pretty mb-5">
                {r.desc}
              </p>

              <button className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-2 transition-colors">
                {r.cta}
                <ExternalLink size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
