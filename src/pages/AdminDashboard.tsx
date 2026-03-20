import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  Shield, LogOut, Inbox, Users, Briefcase, ChevronRight,
  Clock, Mail, Building2, CheckCircle, XCircle, Eye
} from "lucide-react";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

type Tab = "inquiries" | "applications" | "users";

export default function AdminDashboard() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("inquiries");
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/dashboard");
    }
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (!isAdmin) return;
    loadData();
  }, [isAdmin]);

  const loadData = async () => {
    setLoadingData(true);
    const [subs, apps, profs] = await Promise.all([
      supabase.from("consultation_submissions").select("*").order("created_at", { ascending: false }),
      supabase.from("career_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
    ]);
    setSubmissions(subs.data || []);
    setApplications(apps.data || []);
    setProfiles(profs.data || []);
    setLoadingData(false);
  };

  const updateStatus = async (table: "consultation_submissions" | "career_applications", id: string, status: string) => {
    const { error } = await supabase.from(table).update({ status } as any).eq("id", id);
    if (error) {
      toast.error("Failed to update status");
    } else {
      toast.success("Status updated");
      loadData();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-vl-navy-deep flex items-center justify-center">
        <span className="h-8 w-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin) return null;

  const tabs: { key: Tab; label: string; icon: typeof Inbox; count: number }[] = [
    { key: "inquiries", label: "Inquiries", icon: Inbox, count: submissions.filter((s) => s.status === "new").length },
    { key: "applications", label: "Applications", icon: Briefcase, count: applications.filter((a) => a.status === "new").length },
    { key: "users", label: "Users", icon: Users, count: profiles.length },
  ];

  return (
    <div className="min-h-screen bg-vl-navy-deep">
      {/* Header */}
      <header className="border-b border-white/5 bg-vl-navy-deep/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="VaultLine" className="h-7 w-7" />
            <span className="text-sm font-bold text-white">
              VaultLine <span className="text-primary">Admin</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-xs text-white/30">{user?.email}</span>
            <button
              onClick={() => { signOut(); navigate("/"); }}
              className="text-xs text-white/40 hover:text-white/70 flex items-center gap-1"
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-xl p-5 text-left transition-all ${
                tab === t.key
                  ? "bg-primary/10 border border-primary/20"
                  : "bg-white/[0.02] border border-white/5 hover:bg-white/[0.04]"
              }`}
            >
              <t.icon size={16} className={tab === t.key ? "text-primary" : "text-white/30"} />
              <p className="text-2xl font-bold text-white mt-2 tabular-nums">{t.count}</p>
              <p className="text-xs text-white/40 mt-0.5">{t.label}</p>
            </button>
          ))}
        </div>

        {loadingData ? (
          <div className="flex justify-center py-20">
            <span className="h-6 w-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        ) : (
          <>
            {/* Inquiries tab */}
            {tab === "inquiries" && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-white mb-4">Consultation Requests</h2>
                {submissions.length === 0 ? (
                  <p className="text-sm text-white/30 py-10 text-center">No submissions yet.</p>
                ) : (
                  submissions.map((s) => (
                    <div key={s.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-white">{s.name}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                              s.status === "new"
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : s.status === "contacted"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              {s.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/40 mb-2">
                            <span className="flex items-center gap-1"><Mail size={11} />{s.email}</span>
                            {s.company_name && <span className="flex items-center gap-1"><Building2 size={11} />{s.company_name}</span>}
                            {s.employee_count && <span>{s.employee_count} employees</span>}
                            <span className="flex items-center gap-1"><Clock size={11} />{new Date(s.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs text-primary/70 font-medium mb-1">{s.inquiry_type}</p>
                          {s.message && <p className="text-xs text-white/30 mt-1">{s.message}</p>}
                          {s.availability?.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {s.availability.map((a: string) => (
                                <span key={a} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-white/30">{a}</span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => updateStatus("consultation_submissions", s.id, "contacted")}
                            className="h-7 px-2.5 rounded-md text-[11px] font-medium bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                          >
                            Contacted
                          </button>
                          <button
                            onClick={() => updateStatus("consultation_submissions", s.id, "closed")}
                            className="h-7 px-2.5 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Applications tab */}
            {tab === "applications" && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-white mb-4">Career Applications</h2>
                {applications.length === 0 ? (
                  <p className="text-sm text-white/30 py-10 text-center">No applications yet.</p>
                ) : (
                  applications.map((a) => (
                    <div key={a.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-white">{a.full_name}</span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                              a.status === "new"
                                ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                : a.status === "reviewing"
                                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            }`}>
                              {a.status}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/40 mb-2">
                            <span>{a.email}</span>
                            {a.phone && <span>{a.phone}</span>}
                            <span>{new Date(a.created_at).toLocaleDateString()}</span>
                          </div>
                          <p className="text-xs text-primary/70 font-medium">{a.role_interest}</p>
                          {a.experience_level && <p className="text-xs text-white/30 mt-0.5">{a.experience_level}</p>}
                          {a.cover_letter && <p className="text-xs text-white/25 mt-2 line-clamp-2">{a.cover_letter}</p>}
                          {a.linkedin_url && (
                            <a href={a.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline mt-1 inline-block">
                              LinkedIn →
                            </a>
                          )}
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => updateStatus("career_applications", a.id, "reviewing")}
                            className="h-7 px-2.5 rounded-md text-[11px] font-medium bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                          >
                            Review
                          </button>
                          <button
                            onClick={() => updateStatus("career_applications", a.id, "accepted")}
                            className="h-7 px-2.5 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                          >
                            Accept
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Users tab */}
            {tab === "users" && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-white mb-4">Registered Users</h2>
                {profiles.length === 0 ? (
                  <p className="text-sm text-white/30 py-10 text-center">No users yet.</p>
                ) : (
                  profiles.map((p) => (
                    <div key={p.id} className="rounded-xl border border-white/5 bg-white/[0.02] p-4 flex items-center gap-4">
                      <div className="h-9 w-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                        {(p.display_name || p.email || "?")[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{p.display_name || "—"}</p>
                        <p className="text-xs text-white/30">{p.email}</p>
                      </div>
                      {p.company_name && (
                        <span className="text-xs text-white/25">{p.company_name}</span>
                      )}
                      <span className="text-xs text-white/20">{new Date(p.created_at).toLocaleDateString()}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
