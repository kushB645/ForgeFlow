
import { FiCalendar, FiEdit3, FiEye, FiFolder, FiPlus } from "react-icons/fi";
import PublicPageLayout from "../LandingPage/PublicPageLayout";

const features = [
  [FiEdit3, "Post editor", "Format your draft and attach an image."],
  [FiEye, "LinkedIn preview", "See how your post will look in the feed."],
  [FiCalendar, "Scheduling", "Pick the day and time to publish."],
  [FiFolder, "Post library", "Revisit drafts, queued posts and published work."],
];

const questions = [
  ["Do I need a credit card?", "No. You can create a free account with no payment details."],
  ["How do I connect LinkedIn?", "Open Settings and connect your LinkedIn profile before publishing."],
  ["Can I write now and publish later?", "Yes. Save a draft in your library or schedule it for a specific time."],
];

function Questions() {
  return (
    <section className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-16">
      <h2 className="text-4xl font-semibold tracking-tight">Common <em className="font-serif font-normal text-[var(--ff-accent-text)]">questions.</em></h2>
      <div>{questions.map(([q, a]) => (
        <details key={q} className="group border-b border-[var(--ff-border-color)] py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">{q}<FiPlus className="shrink-0 text-[var(--ff-accent-text)] group-open:rotate-45" /></summary>
          <p className="mt-3 text-[var(--ff-fg-muted)]">{a}</p>
        </details>
      ))}</div>
    </section>
  );
}

function FreePlan() {
  return (
    <div className="relative mx-auto aspect-[1.06] w-full max-w-[600px] [container-type:inline-size]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse,var(--ff-scene-glow),transparent_70%)]" />
      <div className="absolute left-[23%] top-[2%] h-[36%] w-[54%] bg-gradient-to-b from-[#fffef9] via-[#efefec] to-[#999] px-[5%] pt-[4%] text-center text-[#202225] shadow-xl">
        <h2 className="flex justify-between border-b border-black/30 pb-[1cqw] font-mono text-[2.4cqw] font-bold uppercase tracking-widest">ForgeFlow <span className="text-[#b32228]">Free</span></h2>
        <p className="text-[16cqw] font-semibold leading-tight tracking-tighter">₹0</p>
      </div>
      <img src="/story/typewriter.webp" alt="" className="absolute bottom-0 w-full drop-shadow-xl" />
    </div>
  );
}

function Inclusions() {
  return (
      <ul className="mt-10 grid gap-6 border-y border-[var(--ff-border-color)] py-7 sm:grid-cols-2 lg:grid-cols-4">{features.map(([Icon, name, body]) => (
        <li key={name} className="flex items-start gap-3">
          <Icon className="mt-1 shrink-0 text-xl text-[var(--ff-accent-text)]" />
          <div><h3 className="font-semibold">{name}</h3><p className="mt-1 text-sm text-[var(--ff-fg-muted)]">{body}</p></div>
        </li>
      ))}</ul>
  );
}

export default function PricingPage() {
  return (
    <PublicPageLayout eyebrow="Pricing" title="Start for" accent="free." visual={<FreePlan />} pricing extra={<><Inclusions /><Questions /></>}>
      <p className="max-w-md text-lg leading-relaxed text-[var(--ff-fg-muted)]">Write your next LinkedIn post, preview it and schedule it with a free account. No card required.</p>
    </PublicPageLayout>
  );
}
