import { Shield, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      {/* Background */}
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-vl-navy-deep/80" />

      <div className="container relative z-10 py-32 md:py-40">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 mb-8 animate-reveal-up">
            <Shield size={14} className="text-primary" />
            <span className="text-xs font-medium tracking-wide text-primary uppercase">
              Managed Security for SMBs
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-white text-balance animate-reveal-up stagger-1">
            Comprehensive cybersecurity for growing businesses
          </h1>

          <p className="mt-6 text-lg md:text-xl leading-relaxed text-white/65 max-w-xl text-pretty animate-reveal-up stagger-2">
            All-inclusive protection — endpoint security, compliance automation,
            phishing defense, and incident response — at one flat monthly rate.
            No hidden fees. No enterprise price tags.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 animate-reveal-up stagger-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 h-12 px-7 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all duration-150 shadow-lg shadow-primary/20"
            >
              See Plans & Pricing
              <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center h-12 px-7 rounded-lg border border-white/15 text-white/85 font-medium text-sm hover:bg-white/5 active:scale-[0.97] transition-all duration-150"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 animate-reveal-up stagger-4">
            {[
              "CMMC Compliance",
              "24/7 Endpoint Protection",
              "Flat-Rate Pricing",
            ].map((item) => (
              <span
                key={item}
                className="flex items-center gap-2 text-sm text-white/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
