import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-24 md:py-32 bg-vl-navy-deep">
      <div className="container" ref={ref}>
        <div
          className={`max-w-2xl mx-auto text-center ${
            isVisible ? "animate-reveal-up" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            Ready to secure your business?
          </h2>
          <p className="mt-4 text-white/50 text-pretty max-w-lg mx-auto">
            Schedule a free 30-minute consultation. We'll assess your current
            posture and show you exactly what VaultLine can do — no pressure,
            no sales pitch.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@vaultlinesecurity.com"
              className="inline-flex items-center gap-2 h-12 px-8 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all duration-150 shadow-lg shadow-primary/20"
            >
              Book a Consultation
              <ArrowRight size={16} />
            </a>
          </div>
          <p className="mt-6 text-xs text-white/30">
            Or email us at hello@vaultlinesecurity.com
          </p>
        </div>
      </div>
    </section>
  );
}
