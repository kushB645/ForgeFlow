import { Link } from "react-router-dom";
import { FiArrowUp, FiGithub } from "react-icons/fi";

const groups = [
  ["Product", [["How it works", "/how-it-works"], ["Why ForgeFlow", "/why"], ["Pricing", "/pricing"]]],
  ["Company", [["About", "/about"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy", "/privacy"], ["Terms", "/terms"]]],
];

const linkStyle = "inline-flex min-h-11 md:min-h-9 items-center gap-2 text-sm text-[var(--ff-fg-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:text-[var(--ff-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e34a4f]";

export default function LandingFooter() {
  return (
    <div className="relative bg-[var(--ff-bg)] px-3 pb-3 sm:px-6 sm:pb-6"><footer className="relative rounded-2xl border border-[var(--ff-border-color)] motion-safe:[animation:ff-footer-enter_700ms_cubic-bezier(.2,.8,.2,1)_both] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_0%_entry_70%] bg-[var(--ff-bg)]/70 shadow-[0_18px_50px_#0005] backdrop-blur-xl">
      <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-x-3 gap-y-6 px-4 py-7 sm:grid-cols-3 sm:px-9 md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:py-8 lg:px-14">
        <div className="col-span-full flex flex-col items-start md:col-span-1">
          <Link to="/" className="text-3xl font-bold tracking-[-.06em]">Forge<span className="text-[var(--ff-accent-text)]">Flow</span></Link>
          <a href="https://github.com/kushB645/ForgeFlow" className={linkStyle}>
            <FiGithub aria-hidden="true" /> Source on GitHub
          </a>
        </div>
        {groups.map(([label, links]) => (
          <nav key={label} aria-label={label} className="flex flex-col items-start">
            <h3 className="mb-2 text-sm font-semibold">{label}</h3>
            {links.map(([name, to]) => <Link key={to} to={to} className={linkStyle}>{name}</Link>)}
          </nav>
        ))}
        <a href="#forge-intro" className={`${linkStyle} self-start justify-self-start sm:max-md:col-span-full`}>
          Back to top <FiArrowUp aria-hidden="true" className="text-[var(--ff-accent-text)]" />
        </a>
      </div>
    </footer></div>
  );
}
