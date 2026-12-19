import { useState } from "react";
import { flushSync } from "react-dom";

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

export default function usePublicTheme() {
  const [theme, setTheme] = useState(getInitialTheme);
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

  return { theme, toggleTheme };
}
