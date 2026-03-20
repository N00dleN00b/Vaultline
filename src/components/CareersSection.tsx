import { useState, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Briefcase, Send, CheckCircle, GraduationCap, Upload, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const roles = [
  "Security Analyst",
  "Compliance Specialist",
  "Penetration Tester",
  "Sales & Partnerships",
  "Marketing & Content",
  "Internship / Co-op",
];

const experienceLevels = [
  "Student / New Grad",
  "1–3 years",
  "3–5 years",
  "5+ years",
];

export default function CareersSection() {
  const { ref, isVisible } = useScrollReveal();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    role_interest: "",
    experience_level: "",
    linkedin_url: "",
    cover_letter: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
    if (!allowed.includes(file.type)) {
      toast.error("Please upload a PDF or Word document.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File must be under 5MB.");
      return;
    }
    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.email.trim() || !form.role_interest) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);

    let resume_url: string | null = null;

    if (resumeFile) {
      const ext = resumeFile.name.split(".").pop();
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from("resumes")
        .upload(path, resumeFile);
      if (uploadErr) {
        toast.error("Failed to upload resume. Please try again.");
        setLoading(false);
        return;
      }
      resume_url = path;
    }

    const { error } = await supabase.from("career_applications").insert({
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      role_interest: form.role_interest,
      experience_level: form.experience_level || null,
      linkedin_url: form.linkedin_url.trim() || null,
      cover_letter: form.cover_letter.trim() || null,
      resume_url,
    } as any);
    setLoading(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
    } else {
      setSubmitted(true);
      toast.success("Application submitted!");
    }
  };

  return (
    <section id="careers" className="py-24 md:py-32 bg-muted/50">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Careers
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground text-balance">
            Join the mission
          </h2>
          <p className="mt-4 text-muted-foreground text-pretty max-w-lg mx-auto">
            We're building the security team that small businesses deserve.
            Whether you're a seasoned analyst or a new grad looking for your
            first break — we want to hear from you.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-vl-green-light px-4 py-2 text-xs font-medium text-primary">
            <GraduationCap size={14} />
            New grads & career changers welcome — we invest in potential
          </div>
        </div>

        <div className={`max-w-xl mx-auto ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          {submitted ? (
            <div className="rounded-xl border border-border bg-card p-10 text-center">
              <CheckCircle size={40} className="text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold text-foreground mb-2">Application received!</h3>
              <p className="text-sm text-muted-foreground">
                We'll review your submission and reach out if there's a fit. Thanks for your interest in VaultLine.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Full Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    maxLength={100}
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    maxLength={255}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Phone</label>
                  <input
                    type="tel"
                    maxLength={20}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">LinkedIn URL</label>
                  <input
                    type="url"
                    maxLength={300}
                    value={form.linkedin_url}
                    onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
                    className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="linkedin.com/in/..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2">
                  Role Interest <span className="text-primary">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {roles.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setForm({ ...form, role_interest: r })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-[0.97] ${
                        form.role_interest === r
                          ? "bg-primary text-primary-foreground"
                          : "border border-border text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-2">Experience Level</label>
                <div className="flex flex-wrap gap-2">
                  {experienceLevels.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setForm({ ...form, experience_level: l })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all active:scale-[0.97] ${
                        form.experience_level === l
                          ? "bg-primary/15 border border-primary/30 text-primary"
                          : "border border-border text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                  Resume / CV
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {resumeFile ? (
                  <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
                    <Upload size={14} className="text-primary shrink-0" />
                    <span className="text-xs text-foreground truncate flex-1">{resumeFile.name}</span>
                    <button
                      type="button"
                      onClick={() => { setResumeFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-background px-4 py-3 text-xs text-muted-foreground hover:bg-muted transition-colors"
                  >
                    <Upload size={14} />
                    Upload PDF or Word document (max 5MB)
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Cover Letter / Message</label>
                <textarea
                  maxLength={2000}
                  rows={4}
                  value={form.cover_letter}
                  onChange={(e) => setForm({ ...form, cover_letter: e.target.value })}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  placeholder="Tell us about yourself, your interest in cybersecurity, and what excites you about VaultLine..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={14} />
                    Submit Application
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
