import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiCalendar, FiGlobe, FiMessageSquare, FiThumbsUp } from "react-icons/fi";
import PublicPageLayout from "../LandingPage/PublicPageLayout";

const steps = [
  ["Write", "Edit the sample draft, then select Preview to see your words in the feed.", "Draft"],
  ["Preview", "Check the line breaks and image together in a LinkedIn feed preview.", "LinkedIn preview"],
  ["Schedule", "Choose a time for Monday and watch the entry in the sample library update.", "Scheduled"],
];

function PostDemo({ step, change, draft, setDraft, time, setTime }) {
  return (
    <section aria-label="Example post" className="mx-auto w-full max-w-xl rounded-3xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-4 shadow-xl sm:p-6">
      <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
        <span aria-live="polite">{steps[step][2]}</span>
        <span className="text-[var(--ff-accent-text)]">0{step + 1} / 03</span>
      </div>
      <div className="overflow-hidden rounded-xl bg-[var(--ff-bg)] text-[var(--ff-fg)] shadow-lg">
        <div className="flex h-20 items-center gap-3 px-5">
          {step === 0 ? <><strong>New post</strong><span className="ml-auto text-sm text-[var(--ff-fg-muted)]">Edit the sample</span></> :
            <><span className="grid size-10 place-items-center rounded-full bg-[#414348] font-bold text-[#fff]">FF</span>
              <div><strong>ForgeFlow</strong><div className="flex items-center gap-1 text-xs text-[var(--ff-fg-muted)]">Public <FiGlobe /></div></div>
              <span className="ml-auto rounded bg-[#0a66c2] text-[#fff] px-1 font-bold text-white">in</span></>}
        </div>
        {step === 0 ? (
          <textarea aria-label="Sample post text" maxLength={240} rows={5} value={draft}
            onChange={event => setDraft(event.target.value)}
            className="mx-[5%] mb-4 w-[90%] resize-y rounded-lg border border-[var(--ff-border-color)] bg-transparent p-3 leading-relaxed focus:outline-[var(--ff-accent-text)]" />
        ) : <p className="whitespace-pre-wrap px-5 pb-5 leading-relaxed [overflow-wrap:anywhere]">{draft || "Your draft is empty."}</p>}
        <div className="relative aspect-[2/1] overflow-hidden bg-gradient-to-br from-[#f2f3f4] to-[#adb3ba]">
          <span className="absolute left-[6%] top-[24%] text-[#202225] font-serif text-[clamp(2rem,4vw,4rem)] italic leading-[.9] tracking-tighter">First<br />draft<span className="text-red-600">.</span></span>
          <img src="/story/typewriter.webp" alt="Vintage black typewriter" className="absolute right-[2%] top-[8%] w-[63%] -rotate-6 drop-shadow-xl" />
        </div>
        <div className="flex flex-wrap py-2 min-h-14 border-t border-[var(--ff-border-color)] items-center gap-3 px-5 text-sm">
          {step === 0 && <>{draft.length} / 240<span className="ml-auto">1 image</span></>}
          {step === 1 && <><FiThumbsUp /> Like <FiMessageSquare className="ml-4" /> Comment</>}
          {step === 2 && <><FiCalendar /> Monday <input aria-label="Example publication time" type="time" className="rounded border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-1" value={time} onChange={event => setTime(event.target.value)} /> IST</>}
        </div>
      </div>
      <div className="mt-5 flex items-center gap-3">
        <span className="mr-auto text-sm text-[var(--ff-fg-muted)]">Example post</span>
        <button aria-label="Previous step" onClick={() => change((step + 2) % 3)} className="rounded-full border border-[var(--ff-border-color)] p-3 hover:text-[var(--ff-accent-text)]"><FiArrowLeft /></button>
        <button aria-label="Next step" onClick={() => change((step + 1) % 3)} className="rounded-full bg-[#ed5056] p-3 text-black"><FiArrowRight /></button>
      </div>
    </section>
  );
}

export default function HowItWorksPage() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState("I wrote my first draft on a typewriter.\nBy the third line, I’d stopped editing every word.");
  const [time, setTime] = useState("09:00");
  const library = [
    ["Draft", "Three lessons from a design review", "Still editing"],
    ["Scheduled", step === 2 ? draft || "Untitled draft" : "What changed after our first launch", "Monday · " + (time || "—") + " IST"],
    ["Published", "A week of writing in public", "Friday · 10:00 AM IST"],
  ];
  const extra = (
    <section className="mt-14 border-t border-[var(--ff-border-color)] pt-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Your post <em className="font-serif font-normal text-[var(--ff-accent-text)]">library.</em></h2>
        <p className="text-sm text-[var(--ff-fg-muted)]">Sample posts · Changes stay in this demo</p>
      </div>
      <ul className="divide-y divide-[var(--ff-border-color)] rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-5">
        {library.map(([status, title, date], i) => (
          <li key={status} className="grid items-center gap-2 py-5 sm:grid-cols-[8rem_1fr_auto]">
            <span className="flex items-center gap-2 text-sm"><span className={i === 1 ? "size-2 rounded-full bg-[#ed5056]" : "size-2 rounded-full bg-[var(--ff-fg-muted)]"} />{status}</span>
            <strong className="line-clamp-2 break-words font-medium [overflow-wrap:anywhere]">{title}</strong>
            <span className="text-sm text-[var(--ff-fg-muted)]">{date}</span>
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <PublicPageLayout eyebrow="How it works" title="From idea" accent="to feed." extra={extra} visual={<PostDemo draft={draft} setDraft={setDraft} time={time} setTime={setTime} step={step} change={setStep} />}>
      <div className="grid grid-cols-3 gap-2 lg:block">
      {steps.map(([name, description], index) => (
        <button key={name} aria-pressed={index === step} onClick={() => setStep(index)}
          className="flex w-full flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2 lg:gap-5 border-t border-[var(--ff-border-color)] py-4 text-left hover:text-[var(--ff-accent-text)] aria-pressed:border-[var(--ff-accent-text)] aria-pressed:text-[var(--ff-accent-text)]">
          <span className="font-mono text-sm">0{index + 1}</span>
          <span className="flex-1"><strong className="text-lg tracking-tight lg:text-2xl">{name}</strong>
            <span className="mt-1 hidden lg:block text-sm leading-relaxed text-[var(--ff-fg-muted)]">{description}</span>
          </span>
          <FiArrowRight className="hidden lg:block" />
        </button>
      ))}
      </div>
      <p className="text-sm text-[var(--ff-fg-muted)] lg:hidden">{steps[step][1]}</p>
    </PublicPageLayout>
  );
}
