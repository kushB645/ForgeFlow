import { useRef, useState } from "react";
import { FiPlay } from "react-icons/fi";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import FilmFrames, { FILM_FRAME_COUNT, frameAtProgress } from "./FilmFrames";

const chapters = [
  {
    label: "Capture",
    frame: "01-capture.webp",
    title: "Start with something you built.",
    description: "Save a product update, a lesson from the week, or an idea you want to come back to.",
  },
  {
    label: "Write",
    frame: "02-editor.webp",
    title: "Write it in your own voice.",
    description: "Edit, format, and add images in the workspace. Ask Gemini for a first draft if you want one.",
  },
  {
    label: "Preview",
    frame: "03-preview.webp",
    title: "See it in the feed.",
    description: "Check the layout, images, and line breaks in the LinkedIn preview before you share.",
  },
  {
    label: "Schedule",
    frame: "04-schedule.webp",
    title: "Pick a time to share it.",
    description: "Choose a date and time. ForgeFlow queues your post so it can go live while you’re away.",
  },
  {
    label: "Library",
    frame: "05-library.webp",
    title: "Find every post again.",
    description: "Search your drafts, scheduled posts, and published work in one library.",
  },
  {
    label: "Publish",
    frame: "06-publish.webp",
    title: "Send it to LinkedIn.",
    description: "Connect your profile and publish when you’re ready, or let the scheduled post go out on time.",
  },
];

const HEADER_HEIGHT = 80;
const framesPerChapter = FILM_FRAME_COUNT / chapters.length;
const storyHeading = "text-[color:var(--ff-fg)] tracking-[-0.045em] font-semibold";

function ScrollStory() {
  const track = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const chapter = chapters[activeIndex];
  const { scrollYProgress } = useScroll({
    target: track,
    offset: [`start ${HEADER_HEIGHT}px`, "end end"],
  });
  const matteY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const stageY = useTransform(scrollYProgress, [0, 1], [12, -12]);
  const copyY = useTransform(scrollYProgress, [0, 1], [8, -8]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextIndex = Math.floor(frameAtProgress(progress) / framesPerChapter);
    setActiveIndex((current) => current === nextIndex ? current : nextIndex);
  });

  const goToChapter = (index) => {
    const { top, height } = track.current.getBoundingClientRect();
    const start = window.scrollY + top - HEADER_HEIGHT;
    const distance = height - window.innerHeight + HEADER_HEIGHT;
    const position = (index + 0.22) / chapters.length;
    window.scrollTo({ top: start + distance * position, behavior: "smooth" });
  };

  return (
    <div ref={track} className="relative min-h-[380svh] sm:min-h-[420svh]">
      <div className="sticky top-20 flex min-h-[calc(100svh-5rem)] items-center py-4 sm:py-8">
        <div className="mx-auto w-full max-w-[90rem] px-5 sm:px-9 lg:px-14">
          <div className="grid items-center gap-2 sm:gap-7 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-x-12 lg:gap-y-4 xl:gap-x-16">
            <motion.div style={{ y: copyY }} className="flex min-h-[8.5rem] items-center sm:min-h-[10rem] lg:min-h-[11.5rem] lg:self-end">
              <motion.div
                key={chapter.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <p className="mb-1.5 font-mono text-xs text-[color:var(--ff-accent-text)] sm:mb-3 sm:text-sm">
                  {String(activeIndex + 1).padStart(2, "0")} / {chapter.label}
                </p>
                <h3 className={`${storyHeading} text-[clamp(1.65rem,4.7vw,3.35rem)] leading-[1.04]`}>
                  {chapter.title}
                </h3>
                <p className="mt-2 max-w-[35ch] text-sm leading-relaxed text-[color:var(--ff-fg-muted)] sm:text-base lg:mt-5">
                  {chapter.description}
                </p>
              </motion.div>
            </motion.div>
            <div className="relative isolate lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[3%] inset-y-0 -z-10 rounded-xl bg-[#e34a4f]/20 blur-2xl sm:blur-3xl"
                style={{ y: matteY }}
              />
              <motion.figure
                style={{ y: stageY }}
                className="overflow-hidden rounded-lg border border-[color:var(--ff-border-color)] bg-[var(--ff-bg)] p-1.5 shadow-[0_18px_60px_#10111428] sm:rounded-xl sm:p-2"
              >
                <div className="overflow-hidden rounded-sm sm:rounded-md">
                  <FilmFrames progress={scrollYProgress} poster={`/story/${chapter.frame}`} />
                </div>
                <div className="relative mx-1 mt-1.5 h-0.5 overflow-hidden rounded-full bg-[var(--ff-border-color)] sm:mt-2" aria-hidden="true">
                  <motion.div
                    style={{ scaleX: scrollYProgress }}
                    className="absolute inset-0 origin-left bg-[#e34a4f]"
                  />
                </div>
              </motion.figure>
            </div>
            <ol aria-label="Workflow chapters" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-3 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:grid-cols-1 lg:gap-0 lg:self-start">
              {chapters.map(({ label }, index) => (
                <li key={label} className="min-w-0">
                  <button
                    type="button"
                    aria-current={index === activeIndex ? "step" : undefined}
                    onClick={() => goToChapter(index)}
                    className="flex min-h-10 w-full cursor-pointer items-center gap-4 border-t border-[color:var(--ff-border-color)] px-1 text-left text-xs font-medium text-[color:var(--ff-fg-muted)] transition-colors hover:text-[color:var(--ff-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e34a4f] aria-[current=step]:border-[#e34a4f] aria-[current=step]:text-[color:var(--ff-accent-text)] sm:px-2 sm:text-sm"
                  >
                    <span aria-hidden="true" className="hidden font-mono text-xs lg:inline">{String(index + 1).padStart(2, "0")}</span>
                    {label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function StillStory() {
  return (
    <ol className="mx-auto grid max-w-[90rem] gap-8 px-5 pb-16 sm:grid-cols-2 sm:px-9 lg:grid-cols-3 lg:px-14">
      {chapters.map((chapter) => (
        <li key={chapter.label}>
          <img
            src={`/story/${chapter.frame}`}
            alt=""
            loading="lazy"
            width={1280}
            height={720}
            className="aspect-video rounded-lg border border-[color:var(--ff-border-color)]"
          />
          <h3 className={`${storyHeading} mt-4 text-2xl`}>{chapter.title}</h3>
          <p className="mt-2 text-base text-[color:var(--ff-fg-muted)]">{chapter.description}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ScrollFilm() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="project-film" className="relative scroll-mt-20 border-y border-[color:var(--ff-border-color)]" aria-labelledby="ff-film-title">
      <div className="mx-auto flex max-w-[90rem] flex-col items-start justify-between gap-5 px-5 pt-16 pb-8 sm:px-9 sm:pt-24 md:flex-row md:items-end lg:px-14">
        <div>
          <h2 id="ff-film-title" className={`${storyHeading} text-[clamp(2.25rem,6.3vw,5.25rem)] leading-[1.02]`}>
            Follow one post.
          </h2>
          <p className="mt-3 max-w-md text-base text-[color:var(--ff-fg-muted)]">
            {reducedMotion
              ? "See each step from the first idea to publishing."
              : "From the first note to the LinkedIn feed. Scroll through, or choose a chapter."}
          </p>
        </div>
        <a
          href="/story/forgeflow-overview.mp4"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-[color:var(--ff-border-color)] px-4 text-sm font-medium text-[color:var(--ff-fg)] transition-colors hover:border-[#e34a4f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e34a4f]"
        >
          <FiPlay aria-hidden="true" />
          Watch the 12s film<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      {reducedMotion ? <StillStory /> : <ScrollStory />}
    </section>
  );
}
