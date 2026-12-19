import { useEffect, useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { makeMechanism } from "../LandingPage/Typewriter";
import AuthTypewriter from "./AuthTypewriter";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../../components/Navigation/PublicNavbar";
import LandingFooter from "../LandingPage/LandingFooter";
import usePublicTheme from "../LandingPage/usePublicTheme";

export default function AuthLayout({ register = false, entry, children }) {
  const { theme, toggleTheme } = usePublicTheme();
  const player = useRef(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => () => {
    player.current?.context.close();
    player.current = null;
  }, []);

  async function playKey(kind) {
    if (!window.AudioContext) return;
    try {
      const audio = player.current ??= makeMechanism();
      await Promise.all([audio.ready, audio.context.resume()]);
      if (audio !== player.current) return;
      if (kind === "return") audio.returnCarriage();
      else audio.strike(kind === "space" ? " " : "A");
    } catch {
      player.current?.context.close();
      player.current = null;
      setMuted(true);
    }
  }

  function toggleSound() {
    player.current?.mute(!muted);
    if (muted) playKey();
    setMuted(!muted);
  }

  return (
    <div id="forge-intro" data-theme={theme} className="ff-landing-theme min-h-screen bg-[var(--ff-bg)] text-[var(--ff-fg)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link to="/" className="text-2xl sm:text-3xl font-bold tracking-[-.06em]">Forge<span className="text-[var(--ff-accent-text)]">Flow</span></Link>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleSound} aria-label="Typewriter sound" aria-pressed={!muted}
            className="flex h-10 items-center gap-2 rounded-xl border border-[var(--ff-border-color)] px-3 text-sm hover:text-[var(--ff-accent-text)]">
            {muted ? <FiVolumeX /> : <FiVolume2 />}
            <span className="hidden sm:inline">{muted ? "Sound off" : "Sound on"}</span>
          </button>
          <ThemeToggle theme={theme} onToggleTheme={toggleTheme} />
        </div>
      </header>
      <main className="relative isolate mx-auto grid min-h-[calc(100svh-5rem)] max-w-6xl content-center items-stretch gap-5 px-4 pb-12 pt-3 sm:grid-cols-[.85fr_1.15fr] sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(var(--ff-border-color)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_75%)]" />
        <div className="relative flex flex-col justify-between">
          <h1 className="text-[clamp(2.65rem,6vw,5rem)] lg:[@media(max-height:720px)]:text-[min(4.9vw,64px)] font-semibold leading-[.95] tracking-[-.07em]">
            {register ? "Start" : "Welcome"}{" "}
            <em className="font-serif font-normal text-[var(--ff-accent-text)] sm:block lg:[@media(max-height:720px)]:inline">{register ? "writing." : "back."}</em>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ff-fg-muted)]">
            Type on the typewriter to fill the form. Press{" "}
            <kbd className="rounded border border-[var(--ff-border-color)] px-1.5 py-0.5 font-mono text-xs text-[var(--ff-fg)]">Enter</kbd>{" "}
            to move to the next field.
          </p>
          <AuthTypewriter entry={entry} onStrike={muted ? undefined : playKey} />
        </div>
        <div onKeyDown={event => {
          if (entry && !muted && event.key === "Enter" && event.defaultPrevented && !event.repeat) playKey("return");
        }} onInput={event => {
          // Only use the edit type. Never pass credentials to the paper or audio.
          if (!muted && ["insertText", "deleteContentBackward", "deleteContentForward"].includes(event.nativeEvent.inputType)) playKey();
        }} className={"mx-auto flex w-full max-w-lg flex-col justify-center rounded-3xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-4 sm:p-6 shadow-xl " +
          (register ? "lg:p-8 lg:[@media(max-height:720px)]:p-5 lg:[@media(max-height:720px)]:[&_input]:py-2 lg:[@media(max-height:720px)]:[&_.mb-4]:mb-2 lg:[@media(max-height:720px)]:[&_.mb-6]:mb-3 lg:[@media(max-height:720px)]:[&_.mt-6]:mt-3" : "lg:px-12 lg:py-8")}>
          <h2 className="mb-5 text-2xl sm:text-3xl font-semibold tracking-[-.045em] lg:text-4xl">
            {register ? "Create your " : "Sign in to "}
            <em className="font-serif font-normal text-[var(--ff-accent-text)]">{register ? "account" : "ForgeFlow"}</em>
          </h2>
          {children}
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
