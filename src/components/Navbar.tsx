import { useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "CMMC", href: "#cmmc" },
  { label: "About", href: "#about" },
  { label: "Resources", href: "#resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-vl-navy-deep/95 backdrop-blur-sm border-b border-white/5">
      <div className="container flex items-center justify-between h-16">
        <a href="/" className="flex items-center gap-2.5">
          <img src={logo} alt="VaultLine Security" className="h-8 w-8" />
          <span className="text-lg font-bold tracking-tight text-white">
            VaultLine<span className="text-primary font-medium ml-0.5">Security</span>
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-white/70 hover:text-primary transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          {user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center h-9 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-150"
            >
              Dashboard
            </Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm text-white/70 hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <LogIn size={14} />
                Login
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center h-9 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:brightness-110 active:scale-[0.97] transition-all duration-150"
              >
                Get Protected
              </a>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white/80 hover:text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-vl-navy-deep border-t border-white/5 animate-fade-in">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm text-white/70 hover:text-primary py-2"
              >
                {l.label}
              </a>
            ))}
            {user ? (
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center h-10 rounded-md bg-primary text-primary-foreground text-sm font-semibold mt-2"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="text-sm text-white/70 hover:text-primary py-2 flex items-center gap-1.5"
                >
                  <LogIn size={14} /> Client Login
                </Link>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center h-10 rounded-md bg-primary text-primary-foreground text-sm font-semibold mt-2"
                >
                  Get Protected
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
