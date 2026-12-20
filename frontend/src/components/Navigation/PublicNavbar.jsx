import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight, FiMoon, FiSun } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi";
import logo from "../../assets/logo.webp";

export const ThemeToggle = ({ theme, onToggleTheme, compact = false, className = "" }) => {
  if (!onToggleTheme) return null;

  const targetTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? FiSun : FiMoon;

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 border border-[color:var(--ff-border-color)] bg-[var(--ff-surface-raised)] text-xs font-semibold text-[color:var(--ff-fg)] hover:border-[#e34a4f] hover:bg-[#e34a4f]/10 hover:text-[#e34a4f] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#e34a4f] motion-safe:transition-colors motion-safe:duration-200 ${compact ? "w-10 rounded-[0.65rem]" : "rounded-xl px-3"} ${className}`}
      aria-label={`Switch to ${targetTheme} theme`}
      title={`Switch to ${targetTheme} theme`}
    >
      <Icon className="size-4 text-[#e34a4f]" aria-hidden="true" />
      <span className={compact ? "sr-only" : ""}>{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
};

const PublicNavbar = ({ theme = "dark", onToggleTheme, landing = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = landing ? [
    { label: "See the post", path: "/#project-film", isHash: true },
    { label: "How it works", path: "/how-it-works" },
  ] : [
    { label: "Features", path: "/#features", isHash: true },
    { label: "How It Works", path: "/how-it-works" },

    { label: "Pricing", path: "/pricing" },

    { label: "Contact", path: "/contact" },
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    if (link.isHash) {
      if (location.pathname !== "/") {
        navigate(link.path);
      } else {
        const el = document.getElementById(link.path.slice(link.path.indexOf("#") + 1));
        if (el) {
          const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          el.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth" });
        }
      }
    }
  };

  const isActive = (path, isHash) => {
    if (isHash) return false;
    return location.pathname === path;
  };

  return (
    <header className={`fixed top-3 left-3 right-3 z-50 rounded-2xl border shadow-[0_16px_48px_#0005] backdrop-blur-xl motion-safe:animate-[ff-nav-enter_650ms_cubic-bezier(.2,.8,.2,1)_both] sm:top-5 sm:left-6 sm:right-6 ${landing ? "border-[color:var(--ff-border-color)] bg-[var(--ff-bg)]/70" : "border-slate-800/80 bg-[var(--ff-surface)]/80 transition-all duration-300"}`}>
      <div className={`mx-auto flex h-16 items-center justify-between gap-2 px-2.5 sm:h-18 sm:px-6 ${landing ? "max-w-[90rem] sm:px-4 lg:px-14" : "max-w-7xl sm:px-8"}`}>
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-1 sm:gap-3 transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src={logo}
            alt="ForgeFlow Logo"
            className="ff-theme-brand-mark hidden min-[360px]:block h-8 w-8 sm:h-11 sm:w-11 object-contain drop-shadow-[0_2px_10px_rgba(227,74,79,0.25)] transition-transform duration-200 group-hover:scale-105"
          />
          <span className="text-lg sm:text-2xl font-bold tracking-tight text-white">
            Forge<span className="text-cyan-400">Flow</span>
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.path, link.isHash);
            if (link.isHash) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-300 transition-all hover:bg-slate-800/60 hover:text-cyan-300"
                >
                  {link.label}
                </button>
              );
            }
            return (
              <Link
                key={link.label}
                to={link.path}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                  active
                    ? "bg-slate-800/80 text-cyan-400 shadow-sm"
                    : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-1 sm:flex lg:gap-3">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <Link
            to="/login"
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-300 transition-all hover:text-white hover:bg-slate-800/50"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className={landing ? "inline-flex items-center justify-center rounded-lg bg-[#ed5056] px-5 py-2.5 text-sm font-bold text-[#191b1e] transition-colors hover:bg-[#fb7176]" : "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(227,74,79,0.25)] transition-all duration-300 hover:shadow-[0_0_25px_rgba(227,74,79,0.45)] hover:from-cyan-300 hover:to-cyan-200 active:scale-[0.98]"}
          >
            {!landing && <HiSparkles className="text-slate-900" />}
            <span>{landing ? "Get started" : "Get Started Free"}</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle
            theme={theme}
            onToggleTheme={onToggleTheme}
            compact
            className="sm:hidden"
          />
          <Link
            to="/register"
            className="inline-flex min-h-10 items-center rounded-lg bg-[#ed5056] px-3 text-sm font-semibold text-[#191b1e] sm:hidden"
          >
            Join
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-400"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-b-2xl border-b border-slate-800 bg-[var(--ff-surface)]/95 px-3 py-3 backdrop-blur-2xl lg:hidden animate-fade">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              if (link.isHash) {
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-300 hover:bg-slate-800/80 hover:text-cyan-300"
                  >
                    <span>{link.label}</span>
                    <FiArrowRight size={14} className="text-slate-500" />
                  </button>
                );
              }
              const active = isActive(link.path, link.isHash);
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <FiArrowRight
                    size={14}
                    className={active ? "text-cyan-400" : "text-slate-500"}
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-800/80 pt-6">
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/60 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800 hover:border-slate-600"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-center text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              {!landing && <HiSparkles />}
              <span>{landing ? "Get started" : "Get Started Free"}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicNavbar;
