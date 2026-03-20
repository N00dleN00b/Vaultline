import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Send, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const inquiryTypes = [
  "CMMC Compliance",
  "Endpoint Protection (EDR)",
  "Phishing Simulation & Training",
  "Vulnerability Scanning",
  "Incident Response Planning",
  "General Security Consultation",
  "Not sure — help me figure it out",
];

const availabilitySlots = [
  "Weekday mornings (9–12 ET)",
  "Weekday afternoons (12–5 ET)",
  "Weekday evenings (5–7 ET)",
  "Flexible — any time works",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ConsultationForm() {
  const { ref, isVisible } = useScrollReveal();
  const [status, setStatus] = useState<FormStatus>("idle");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    employees: "",
    inquiryType: "",
    availability: [] as string[],
    message: "",
  });

  const handleAvailability = (slot: string) => {
    setForm((prev) => ({
      ...prev,
      availability: prev.availability.includes(slot)
        ? prev.availability.filter((s) => s !== slot)
        : [...prev.availability, slot],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.inquiryType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setStatus("submitting");

    const submissionId = crypto.randomUUID();

    const { error } = await supabase.from("consultation_submissions").insert({
      id: submissionId,
      name: form.name.trim(),
      email: form.email.trim(),
      company_name: form.company.trim() || null,
      employee_count: form.employees || null,
      inquiry_type: form.inquiryType,
      availability: form.availability.length > 0 ? form.availability : null,
      message: form.message.trim() || null,
    });

    if (error) {
      setStatus("error");
      toast.error("Something went wrong. Please try again.");
    } else {
      // Send confirmation email (fire-and-forget)
      supabase.functions.invoke("send-transactional-email", {
        body: {
          templateName: "consultation-confirmation",
          recipientEmail: form.email.trim(),
          idempotencyKey: `consultation-confirm-${submissionId}`,
          templateData: {
            name: form.name.trim(),
            inquiryType: form.inquiryType,
          },
        },
      });
      setStatus("success");
      toast.success("Your consultation request has been submitted!");
    }
  };

  if (status === "success") {
    return (
      <section id="contact" className="py-24 md:py-32 bg-vl-navy-deep">
        <div className="container">
          <div className="max-w-xl mx-auto text-center animate-reveal-up">
            <div className="flex justify-center mb-6">
              <CheckCircle size={48} className="text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              We've received your request!
            </h2>
            <p className="text-white/50 text-pretty">
              A VaultLine security expert will reach out within one business day
              to schedule your free 30-minute consultation. Check your inbox for
              a confirmation.
            </p>
            <button
              onClick={() => {
                setStatus("idle");
                setForm({ name: "", email: "", company: "", employees: "", inquiryType: "", availability: [], message: "" });
              }}
              className="mt-8 text-sm text-primary hover:underline"
            >
              Submit another request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-vl-navy-deep">
      <div className="container" ref={ref}>
        <div className={`max-w-2xl mx-auto ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
              Book a Consultation
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
              Let's secure your business together
            </h2>
            <p className="mt-4 text-white/50 text-pretty max-w-lg mx-auto">
              Schedule a free 30-minute consultation. No pressure, no sales
              pitch — just an honest assessment of your security posture.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 md:p-10 space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Full Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full h-11 rounded-lg bg-white/5 border border-white/10 px-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Work Email <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full h-11 rounded-lg bg-white/5 border border-white/10 px-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Company Name
                </label>
                <input
                  type="text"
                  maxLength={100}
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Your company"
                  className="w-full h-11 rounded-lg bg-white/5 border border-white/10 px-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">
                  Number of Employees
                </label>
                <select
                  value={form.employees}
                  onChange={(e) => setForm({ ...form, employees: e.target.value })}
                  className="w-full h-11 rounded-lg bg-white/5 border border-white/10 px-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow appearance-none"
                >
                  <option value="" className="bg-vl-navy-deep">Select range</option>
                  <option value="1-25" className="bg-vl-navy-deep">1–25</option>
                  <option value="25-100" className="bg-vl-navy-deep">25–100</option>
                  <option value="100-250" className="bg-vl-navy-deep">100–250</option>
                  <option value="250+" className="bg-vl-navy-deep">250+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/60 mb-2.5">
                What can we help you with? <span className="text-primary">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {inquiryTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, inquiryType: type })}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                      form.inquiryType === type
                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                        : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs font-medium text-white/60 mb-2.5">
                <Clock size={13} />
                When are you available for a call?
              </label>
              <div className="flex flex-wrap gap-2">
                {availabilitySlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => handleAvailability(slot)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                      form.availability.includes(slot)
                        ? "bg-primary/15 border border-primary/30 text-primary"
                        : "bg-white/5 border border-white/10 text-white/60 hover:bg-white/10"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-white/60 mb-1.5">
                Questions, comments, or concerns
              </label>
              <textarea
                maxLength={1000}
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us about your current security setup, compliance needs, or any specific concerns..."
                className="w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all duration-150 shadow-lg shadow-primary/20 disabled:opacity-60 disabled:pointer-events-none"
            >
              {status === "submitting" ? (
                <>
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Request Free Consultation
                </>
              )}
            </button>

            <p className="text-center text-xs text-white/25 flex items-center justify-center gap-1.5">
              <AlertCircle size={11} />
              Your information is kept confidential and never shared with third parties.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
