import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Shield, AlertTriangle, TrendingUp, Users, Activity,
  Lock, ChevronRight, BarChart3, Eye
} from "lucide-react";
import { Link } from "react-router-dom";

const mockThreats = [
  { time: "2 min ago", type: "Credential Harvesting", severity: "high", source: "email-gateway", tactic: "T1566.001" },
  { time: "18 min ago", type: "Suspicious PowerShell", severity: "medium", source: "endpoint-12", tactic: "T1059.001" },
  { time: "1 hr ago", type: "Unusual Login Location", severity: "low", source: "auth-service", tactic: "T1078" },
  { time: "3 hr ago", type: "Port Scanning Detected", severity: "medium", source: "firewall", tactic: "T1046" },
];

const mockStats = [
  { label: "Threats Blocked", value: "2,847", change: "+12%", icon: Shield },
  { label: "Endpoints Protected", value: "156", change: "Active", icon: Activity },
  { label: "Phishing Click Rate", value: "4.2%", change: "−8%", icon: TrendingUp },
  { label: "Compliance Score", value: "87%", change: "+5%", icon: BarChart3 },
];

const severityColors: Record<string, string> = {
  high: "bg-red-500/15 text-red-400 border-red-500/20",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
};

export default function DemoSection() {
  const { ref, isVisible } = useScrollReveal();
  const [locked, setLocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleInteraction = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 4) setLocked(true);
  };

  return (
    <section id="demo" className="py-24 md:py-32 bg-vl-navy-deep">
      <div className="container" ref={ref}>
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-3">
            Live Preview
          </p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white text-balance">
            See your security dashboard in action
          </h2>
          <p className="mt-4 text-white/50 text-pretty max-w-lg mx-auto">
            This is a sample of what VaultLine clients see every day. Interact
            with the dashboard to explore — then book a consultation for the full picture.
          </p>
        </div>

        <div className={`relative max-w-5xl mx-auto ${isVisible ? "animate-reveal-up" : "opacity-0"}`}>
          {/* Demo dashboard */}
          <div className={`rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden ${locked ? "pointer-events-none" : ""}`}>
            {/* Dashboard header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <Shield size={18} className="text-primary" />
                <span className="text-sm font-semibold text-white">VaultLine Dashboard</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                  DEMO
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-white/40">Live Monitoring</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
              {mockStats.map((s) => (
                <button
                  key={s.label}
                  onClick={handleInteraction}
                  className="bg-vl-navy-deep p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <s.icon size={14} className="text-primary/60" />
                    <span className="text-[11px] text-white/40 uppercase tracking-wide">{s.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-white tabular-nums">{s.value}</span>
                    <span className={`text-xs font-medium ${s.change.startsWith("+") || s.change.startsWith("−") ? (s.change.startsWith("+") ? "text-emerald-400" : "text-red-400") : "text-white/40"}`}>
                      {s.change}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Threat feed */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <AlertTriangle size={14} className="text-amber-400" />
                  Recent Threat Activity
                </h3>
                <button
                  onClick={handleInteraction}
                  className="text-xs text-primary hover:underline"
                >
                  View all →
                </button>
              </div>

              <div className="space-y-2">
                {mockThreats.map((t, i) => (
                  <button
                    key={i}
                    onClick={handleInteraction}
                    className="w-full flex items-center gap-4 rounded-lg bg-white/[0.02] border border-white/5 p-4 hover:bg-white/[0.04] transition-colors text-left"
                  >
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${severityColors[t.severity]}`}>
                      {t.severity}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate">{t.type}</p>
                      <p className="text-xs text-white/30">{t.source} • MITRE {t.tactic}</p>
                    </div>
                    <span className="text-xs text-white/25 shrink-0">{t.time}</span>
                    <ChevronRight size={14} className="text-white/15" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lock overlay */}
          {locked && (
            <div className="absolute inset-0 bg-vl-navy-deep/90 backdrop-blur-sm rounded-xl flex items-center justify-center animate-fade-in">
              <div className="text-center max-w-sm">
                <div className="flex justify-center mb-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Lock size={24} className="text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Demo limit reached</h3>
                <p className="text-sm text-white/50 mb-6 text-pretty">
                  You've explored the highlights. Schedule a free consultation to
                  see the full platform — custom-configured for your business.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 h-11 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all duration-150 shadow-lg shadow-primary/20"
                  >
                    Book Free Consultation
                    <ChevronRight size={15} />
                  </a>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center gap-2 h-11 rounded-lg border border-white/10 text-white/60 text-sm hover:bg-white/5 transition-colors"
                  >
                    <Eye size={14} />
                    Already a client? Sign in
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
