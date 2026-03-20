import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does it take to get started?",
    a: "Most clients are fully onboarded within 2 weeks. We deploy endpoint protection in days, and run your first phishing simulation within the first month. CMMC documentation projects typically take 8–16 weeks depending on scope.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No. Our retainers are month-to-month after an initial 3-month commitment period. We earn your business every month — not through contract lock-in.",
  },
  {
    q: "We have no IT department. Can you still help us?",
    a: "Absolutely — that's our sweet spot. Over 60% of our clients have zero in-house IT staff. VaultLine acts as your outsourced security team, handling everything from endpoint deployment to compliance documentation.",
  },
  {
    q: "What makes VaultLine different from our current IT provider?",
    a: "IT generalists keep your systems running. We keep them secure. These are different skill sets. Most of our referrals come from IT providers who recognize they need a security specialist — and we partner with them rather than replace them.",
  },
  {
    q: "Is VaultLine only for defense contractors?",
    a: "No. While CMMC compliance is our anchor service, we serve healthcare organizations, professional firms, and any SMB that takes data security seriously. Our Essentials and Shield plans are designed for businesses outside the defense sector.",
  },
  {
    q: "What happens if we experience a breach?",
    a: "Every VaultLine client has a documented incident response plan. In the event of a real incident, our team activates containment procedures, handles forensics, manages communication, and guides you through regulatory notification requirements.",
  },
  {
    q: "Can you help us meet cyber insurance requirements?",
    a: "Yes. Many insurers now require MFA, endpoint protection, security awareness training, and an incident response plan. Our Essentials tier alone covers most insurer checklists, and we provide documentation to prove it.",
  },
];

export default function FAQSection() {
  const { ref, isVisible } = useScrollReveal();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 md:py-32 bg-background">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Common questions, straight answers
          </h2>
        </div>

        <div className={`max-w-2xl mx-auto space-y-2 ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="text-sm font-semibold text-foreground pr-4">{faq.q}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-muted-foreground transition-transform duration-200 ${
                    openIdx === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIdx === i && (
                <div className="px-5 pb-5 animate-fade-in">
                  <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
