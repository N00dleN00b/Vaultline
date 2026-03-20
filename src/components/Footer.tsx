import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com/company/vaultlinesecurity", icon: "in" },
  { label: "X", href: "https://x.com/vaultlinesec", icon: "𝕏" },
  { label: "YouTube", href: "https://youtube.com/@vaultlinesecurity", icon: "▶" },
  { label: "GitHub", href: "https://github.com/vaultlinesecurity", icon: "⌘" },
];

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Careers", href: "#careers" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-vl-navy-deep border-t border-white/5 py-14">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="VaultLine" className="h-7 w-7" />
              <span className="text-sm font-bold text-white">
                VaultLine<span className="text-primary font-medium ml-0.5">Security</span>
              </span>
            </div>
            <p className="text-xs text-white/30 leading-relaxed max-w-xs">
              Enterprise-grade cybersecurity for growing businesses.
              All-inclusive. Affordable. Built for you.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Quick Links</p>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-xs text-white/35 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <Link to="/login" className="text-xs text-white/35 hover:text-primary transition-colors">
                Client Login
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Follow Us</p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/5 border border-white/5 text-white/40 hover:text-primary hover:border-primary/20 transition-all text-xs font-bold"
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <p className="text-xs text-white/20 mt-4">
              hello@vaultlinesecurity.com
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xs text-white/20">
            © {new Date().getFullYear()} VaultLine Security LLC. All rights reserved.
          </span>
          <span className="text-xs text-white/15 italic">
            Your security. Simplified.
          </span>
        </div>
      </div>
    </footer>
  );
}
