import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "We went from zero documentation to CMMC Level 2 assessment-ready in under four months. Our assessor was impressed with the quality of our SSP and evidence packages.",
    name: "Rachel Kowalski",
    title: "Operations Director",
    company: "Meridian Defense Systems",
    segment: "Defense SMB • 42 employees",
    rating: 5,
  },
  {
    quote: "Before VaultLine, we had three different vendors for security and still had gaps. Now it's one team, one bill, and I actually understand our risk posture for the first time.",
    name: "Dr. Marcus Chen",
    title: "Practice Owner",
    company: "Lakeview Behavioral Health",
    segment: "Healthcare • 18 employees",
    rating: 5,
  },
  {
    quote: "The phishing simulations changed our culture. Our click-through rate dropped from 34% to under 6% in six months. The executive reports make it easy to show our insurer we're serious.",
    name: "Danielle Okafor",
    title: "Managing Partner",
    company: "Okafor & Webb CPAs",
    segment: "Professional Services • 27 employees",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Client Results
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Trusted by businesses that take security seriously
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`flex flex-col rounded-xl border border-border bg-card p-7 ${
                isVisible ? `animate-reveal-up stagger-${i + 1}` : "opacity-0"
              }`}
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>

              <blockquote className="flex-1 text-sm text-foreground/80 leading-relaxed text-pretty mb-6">
                "{t.quote}"
              </blockquote>

              <div className="border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t.title}, {t.company}
                </p>
                <p className="text-[11px] text-primary/70 font-medium mt-1">
                  {t.segment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
