import { useRef } from "react";
import { Link } from "react-router-dom";
import { FiCheck, FiClock, FiFileText } from "react-icons/fi";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const timeline = [
  { name: "Draft saved", detail: "Edit the post until it’s ready.", icon: FiFileText },
  { name: "Queued for Thursday, 9:30 AM", detail: "ForgeFlow holds the post until it’s due.", icon: FiClock },
  { name: "Published to LinkedIn", detail: "Find the finished post in your library.", icon: FiCheck },
];

export default function PublishingStory() {
  const section = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const titleY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const line = useTransform(scrollYProgress, [0.18, 0.76], [0, 1]);

  return (
    <section
      ref={section}
      id="features"
      aria-labelledby="publishing-title"
      className="relative isolate scroll-mt-20 border-b border-[color:var(--ff-border-color)]"
    >
      <div className="mx-auto grid min-h-[min(47rem,92svh)] max-w-[90rem] items-center px-5 py-20 sm:px-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-14 lg:py-24">
        <div className="relative lg:col-start-2">
          <motion.div style={{ y: reducedMotion ? 0 : titleY }}>
            <h2 id="publishing-title" className="max-w-[12ch] text-[clamp(2.7rem,5.5vw,5.35rem)] leading-[0.93] font-semibold tracking-[-0.064em] text-[color:var(--ff-fg)]">
              Schedule it. Close the tab.
            </h2>
            <p className="mt-5 max-w-[43ch] text-base leading-relaxed text-[color:var(--ff-fg-muted)] sm:text-lg">
              Once your LinkedIn profile is connected, ForgeFlow publishes queued posts at the time you choose, even when your browser is closed.
            </p>
            <Link
              to="/how-it-works"
              className="mt-6 inline-block rounded-sm text-sm font-semibold text-[color:var(--ff-accent-text)] underline decoration-current/40 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e34a4f]"
            >
              See how publishing works
            </Link>
          </motion.div>
          <motion.div
            style={{ y: reducedMotion ? 0 : cardY }}
            className="mt-9 max-w-[32rem] rounded-xl border border-[color:var(--ff-border-color)] bg-[var(--ff-surface)] p-5 shadow-[0_18px_55px_#11121426] sm:mt-11 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--ff-border-color)] pb-4">
              <h3 className="text-lg font-semibold tracking-tight text-[color:var(--ff-fg)]">What shipped this week</h3>
              <span className="text-xs text-[color:var(--ff-fg-muted)]">Example post</span>
            </div>
            <div className="relative mt-5">
              <span aria-hidden="true" className="absolute top-4 bottom-4 left-5 w-px bg-[var(--ff-border-color)]">
                <motion.span style={{ scaleY: reducedMotion ? 1 : line }} className="block h-full w-full origin-top bg-[#e34a4f]" />
              </span>
              <ol className="grid gap-5">
                {timeline.map(({ name, detail, icon: Icon }) => (
                  <li key={name} className="relative flex items-center gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[color:var(--ff-border-color)] bg-[var(--ff-surface-raised)] text-[color:var(--ff-accent-text)]">
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[color:var(--ff-fg)] sm:text-base">{name}</p>
                      <p className="mt-0.5 text-sm text-[color:var(--ff-fg-muted)]">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
