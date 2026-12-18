import { Link } from "react-router-dom";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { pressArtwork } from "./PressWorld";

export function RegisterLink({ children }) {
  return (
    <Link to="/register" className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-lg bg-[#ed5056] px-4 text-sm font-bold text-[#191b1e] transition-colors hover:bg-[#fb7176] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e34a4f] sm:min-h-12 sm:px-6">
      {children}
      <FiArrowUpRight aria-hidden="true" size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
    </Link>
  );
}

export default function LandingHero({ embedded = false }) {
  return (
    <section id={embedded ? undefined : "forge-intro"} aria-labelledby="landing-title"
      className={embedded ? "absolute inset-0 text-center" : "relative grid scroll-mt-20 justify-items-center gap-9 px-5 py-12 text-center"}>
      {embedded && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-[.19] [background-image:radial-gradient(var(--ff-fg-muted)_0.7px,transparent_0.9px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_73%)]" />
          <div className="absolute inset-x-[5%] top-[54%] hidden h-px bg-[var(--ff-border-color)] md:block">
            {[0,1].map(side => (
              <div key={side} className={`absolute bottom-0 flex h-4 w-[19%] items-end justify-between ${side ? "right-0 flex-row-reverse" : "left-0"}`}>
                {Array.from({length:31}, (_,i) => <span key={i} className={`w-px ${!i ? "h-4 bg-[#ed5056]" : i%5 ? "h-1 bg-[var(--ff-border-color)]" : "h-2.5 bg-[var(--ff-fg-muted)]/60"}`} />)}
              </div>
            ))}
          </div>
        </div>
      )}
      <h1 id="landing-title" className={`font-semibold tracking-[-.078em] text-[var(--ff-fg)] ${embedded
        ? "absolute inset-x-0 top-[4%] text-[min(17vw,10svh)] leading-[.91] md:top-[31%] md:flex md:-translate-y-1/2 md:justify-between md:px-[4.5%] md:text-[min(10.65vw,19svh)]"
        : "text-[clamp(3rem,10vw,8rem)] leading-none"}`}>
        <span className="block md:text-left">
          <span className="font-serif font-normal tracking-[-.06em] italic md:mb-[.08em] md:block md:text-[.68em]">From</span>{" "}draft
        </span>{" "}
        <span className="block text-[var(--ff-accent-text)] md:text-right">
          <span className="font-serif font-normal tracking-[-.06em] italic md:mb-[.08em] md:block md:text-[.68em]">to</span>{" "}feed.
        </span>
      </h1>
      {!embedded && <img {...pressArtwork} alt="" className="w-full max-w-xl" />}
      <div className={`flex items-center justify-center gap-4 sm:gap-8 ${embedded ? "absolute inset-x-0 bottom-[4%]" : ""}`}>
        <RegisterLink>Start writing</RegisterLink>
        <a href="#project-film" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--ff-fg)] hover:text-[var(--ff-accent-text)] focus-visible:outline-2 focus-visible:outline-offset-4">
          See the post <FiArrowDown aria-hidden="true" className="text-[var(--ff-accent-text)] motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
        </a>
      </div>
    </section>
  );
}
