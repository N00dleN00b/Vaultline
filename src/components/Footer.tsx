import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-vl-navy-deep border-t border-white/5 py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="VaultLine" className="h-6 w-6 opacity-60" />
          <span className="text-sm text-white/40">
            © {new Date().getFullYear()} VaultLine Security. All rights reserved.
          </span>
        </div>
        <p className="text-xs text-white/25">
          Your security. Simplified.
        </p>
      </div>
    </footer>
  );
}
