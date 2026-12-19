import { Link } from "react-router-dom";
import { ThemeToggle } from "../../components/Navigation/PublicNavbar";
import LandingFooter from "../LandingPage/LandingFooter";
import usePublicTheme from "../LandingPage/usePublicTheme";

export default function AuthLayout({ register = false, children }) {
  const { theme, toggleTheme } = usePublicTheme();
  return (
    <div id="forge-intro" data-theme={theme} className="ff-landing-theme min-h-screen bg-[var(--ff-bg)] text-[var(--ff-fg)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="text-3xl font-bold tracking-[-.06em]">Forge<span className="text-[var(--ff-accent-text)]">Flow</span></Link>
        <ThemeToggle theme={theme} onToggleTheme={toggleTheme} />
      </header>
      <main className="relative isolate mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl items-center gap-6 px-5 pb-12 pt-3 sm:grid-cols-[.85fr_1.15fr] sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(var(--ff-border-color)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_75%)]" />
        <div className="relative">
          <h1 className="text-[clamp(2.65rem,7.6vw,6.5rem)] font-semibold leading-[.95] tracking-[-.07em]">
            {register ? "Start" : "Welcome"}{" "}
            <em className="font-serif font-normal text-[var(--ff-accent-text)] sm:block">{register ? "writing." : "back."}</em>
          </h1>
          <div className="relative mt-6 hidden sm:block">
            <div className="mx-auto w-[56%] bg-gradient-to-b from-[#fafaf8] to-[#ccc] py-[5%] text-center font-mono text-xs font-bold uppercase tracking-widest text-[#343538] shadow-md">ForgeFlow <span className="text-[#ac2228]">/ {register ? "01" : "02"}</span></div>
            <img src="/story/typewriter.png" alt="" className="relative -mt-[5%] w-full drop-shadow-xl" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-lg rounded-3xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-5 shadow-xl lg:p-8">
          <h2 className="mb-5 text-2xl font-semibold tracking-tight">{register ? "Create your account" : "Sign in to ForgeFlow"}</h2>
          {children}
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
