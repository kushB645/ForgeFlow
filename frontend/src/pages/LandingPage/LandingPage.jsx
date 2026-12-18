import { useState } from "react";
import { flushSync } from "react-dom";

import { useReducedMotion } from "framer-motion";
import PublicNavbar from "../../components/Navigation/PublicNavbar";
import LandingFooter from "./LandingFooter";
import LandingHero from "./LandingHero";
import PostStory from "./PostStory";

import { runInkThemeTransition } from "./inkThemeTransition";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";

  try {
    const savedTheme = window.localStorage.getItem("forgeflow-landing-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch {
    // Use the system appearance if local storage is unavailable.
  }

  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
};

export default function LandingPage() {

  const [theme, setTheme] = useState(getInitialTheme);
  const reducedMotion = useReducedMotion();
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    runInkThemeTransition(() => {
      flushSync(() => setTheme(nextTheme));
      try {
        window.localStorage.setItem("forgeflow-landing-theme", nextTheme);
      } catch {
        // The current tab still switches even when the preference cannot be saved.
      }
    });
  };

  return (
    <div className="ff-landing-theme relative isolate min-h-screen bg-[var(--ff-bg)] text-[var(--ff-fg)] selection:bg-cyan-500/30 selection:text-cyan-200" data-theme={theme}>
      <PublicNavbar theme={theme} onToggleTheme={toggleTheme} landing />
      <div className="relative z-[11] overflow-x-clip pt-20">
        {reducedMotion && <LandingHero />}
        <PostStory />

      </div>

      <LandingFooter />
    </div>
  );
}
