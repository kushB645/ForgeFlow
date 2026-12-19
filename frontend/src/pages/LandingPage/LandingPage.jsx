import { useReducedMotion } from "framer-motion";
import PublicNavbar from "../../components/Navigation/PublicNavbar";
import LandingFooter from "./LandingFooter";
import LandingHero from "./LandingHero";
import PostStory from "./PostStory";

import usePublicTheme from "./usePublicTheme";

export default function LandingPage() {
  const { theme, toggleTheme } = usePublicTheme();
  const reducedMotion = useReducedMotion();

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
