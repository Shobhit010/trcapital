import { Link } from "react-router-dom";
import { Mail, Linkedin, Twitter, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Insights", to: "/insights" },
  { label: "Contact", to: "/contact-us" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Service", to: "/terms-of-service" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1e] border-t border-white/[0.06]">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#d4af37] to-[#f0d060] flex items-center justify-center">
                <span className="text-[#0a0f1e] font-bold text-sm">TR</span>
              </div>
              <span className="text-[#f1f5f9] font-semibold text-lg tracking-tight">
                TR Capital
              </span>
            </Link>
            <p className="text-[#64748b] text-sm leading-relaxed mb-6">
              Backing the boldest founders building the next generation of
              technology companies in India and beyond.
            </p>
            <a
              href="mailto:info@trcapital.in"
              className="flex items-center gap-2 text-[#94a3b8] hover:text-[#d4af37] text-sm transition-colors group"
            >
              <Mail size={15} className="flex-shrink-0" />
              <span>info@trcapital.in</span>
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-[#f1f5f9] font-semibold text-sm uppercase tracking-widest mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#64748b] hover:text-[#94a3b8] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div>
            <h4 className="text-[#f1f5f9] font-semibold text-sm uppercase tracking-widest mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#64748b] hover:text-[#94a3b8] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Get In Touch */}
          <div>
            <h4 className="text-[#f1f5f9] font-semibold text-sm uppercase tracking-widest mb-5">
              Connect
            </h4>
            <p className="text-[#64748b] text-sm leading-relaxed mb-5">
              Are you a founder building something exceptional? We'd love to
              hear from you.
            </p>
            <Link
              to="/contact-us"
              className="inline-flex items-center gap-2 text-[#d4af37] text-sm font-medium hover:gap-3 transition-all group"
            >
              Submit Your Pitch
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <div className="flex gap-3 mt-6">
              <a
                href="https://linkedin.com/company/trcapital"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="https://twitter.com/trcapital"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#94a3b8] hover:text-[#f1f5f9] transition-all"
                aria-label="Twitter"
              >
                <Twitter size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748b] text-sm">
            © {currentYear} TR Capital. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[#64748b] hover:text-[#94a3b8] text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
