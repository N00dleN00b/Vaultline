import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { Shield, Settings, BarChart3, FileText, LogOut } from "lucide-react";
import logo from "@/assets/logo.png";

export default function ClientDashboard() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate("/login");
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-vl-navy-deep flex items-center justify-center">
        <span className="h-8 w-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-vl-navy-deep">
      <header className="border-b border-white/5 bg-vl-navy-deep/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between h-14">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="VaultLine" className="h-7 w-7" />
            <span className="text-sm font-bold text-white">
              VaultLine <span className="text-primary">Portal</span>
            </span>
          </Link>
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link to="/admin" className="text-xs text-primary hover:underline">
                Admin Panel
              </Link>
            )}
            <span className="text-xs text-white/30">{user.email}</span>
            <button
              onClick={() => { signOut(); navigate("/"); }}
              className="text-xs text-white/40 hover:text-white/70 flex items-center gap-1"
            >
              <LogOut size={13} /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container py-12">
        <h1 className="text-2xl font-bold text-white mb-2">
          Welcome back{user.user_metadata?.display_name ? `, ${user.user_metadata.display_name}` : ""}
        </h1>
        <p className="text-sm text-white/40 mb-10">
          Your VaultLine security portal. Full access coming soon.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl">
          {[
            {
              icon: BarChart3,
              title: "Security Dashboard",
              desc: "View real-time threat monitoring, MITRE ATT&CK mappings, and endpoint status.",
              status: "Coming Soon",
            },
            {
              icon: FileText,
              title: "Compliance Portal",
              desc: "Access your CMMC documentation, policy library, SSP, and evidence artifacts.",
              status: "Coming Soon",
            },
            {
              icon: Shield,
              title: "Phishing Reports",
              desc: "Review campaign results, click-through rates, and training completion status.",
              status: "Coming Soon",
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-6"
            >
              <card.icon size={20} className="text-primary/50 mb-4" />
              <h3 className="text-sm font-semibold text-white mb-1">{card.title}</h3>
              <p className="text-xs text-white/35 leading-relaxed mb-4">{card.desc}</p>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                {card.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-white/5 bg-white/[0.02] p-6 max-w-xl">
          <h3 className="text-sm font-semibold text-white mb-2">Need help?</h3>
          <p className="text-xs text-white/35 leading-relaxed mb-4">
            Contact your VaultLine security team for questions about your account,
            compliance status, or to report a security concern.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            Contact Support →
          </a>
        </div>
      </div>
    </div>
  );
}
