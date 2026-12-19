import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import PublicNavbar from "../../components/Navigation/PublicNavbar";
import LandingFooter from "./LandingFooter";
import usePublicTheme from "./usePublicTheme";

export default function PublicPageLayout({ eyebrow, title, accent, children, visual, extra, pricing = false }) {
  const { theme, toggleTheme } = usePublicTheme();
  return (
    <div id="forge-intro" className="ff-landing-theme min-h-screen bg-[var(--ff-bg)] text-[var(--ff-fg)]" data-theme={theme}>
      <PublicNavbar landing theme={theme} onToggleTheme={toggleTheme} />
      <main className="relative isolate mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-10 lg:pt-36">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--ff-border-color)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_75%_35%,black,transparent_65%)]" />
        <div className={pricing ? "grid items-center gap-7 sm:grid-cols-2" : "grid items-center gap-5 lg:grid-cols-2 lg:gap-14"}>
          <div>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[.2em] text-[var(--ff-accent-text)]">
              <span className="h-px w-9 bg-current" />{eyebrow}
            </p>
            <h1 className="my-5 text-[clamp(2.5rem,11vw,3.75rem)] sm:text-[clamp(3.5rem,9vw,7.5rem)] font-semibold leading-[.95] tracking-[-.065em]">
              {title} <em className="inline-block font-serif font-normal text-[var(--ff-accent-text)]">{accent}</em>
            </h1>
            {children}
            <div className="mt-5 flex flex-wrap items-center gap-5">
            <Link to="/register" className="items-center inline-flex gap-6 rounded-lg bg-[#ed5056] px-6 py-3 font-bold text-[#191b1e] hover:bg-[#fb7176]">Start writing <FiArrowUpRight /></Link>
            {pricing && <Link to="/how-it-works" className="font-semibold hover:text-[var(--ff-accent-text)]">How it works →</Link>}
            </div>
          </div>
          {visual}
        </div>
        {extra}
      </main>
      <LandingFooter />
    </div>
  );
}
