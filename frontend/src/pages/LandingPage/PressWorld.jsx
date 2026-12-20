import { useLayoutEffect } from "react";
import { interpolate, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";


const pointerSpring = { stiffness: 170, damping: 26, mass: 0.55 };

// Each shot defines the press center (% of viewport), scale, angle, and visibility.
const shots = [
  { section: "forge-intro", at: 0, view: 0, wide: [72, 55, 1, 0, 1], compact: [58, 70, 1, 0, 0] },
  { section: "forge-intro", at: 0.37, compactAt: 0.78, view: 0, wide: [73, 48, 1.21, -6, 1], compact: [70, 58, 0.95, -4, 0] },
  { section: "project-film", at: 0, view: 0.65, compactView: 0.05, wide: [91, 50, 1.06, 5, 0.62], compact: [92, 60, 0.9, 6, 0.28] },
  { section: "project-film", at: 0.22, view: 0.22, wide: [98, 59, 1.04, 11, 0.54], compact: [108, 62, 0.94, 10, 0.25] },
  { section: "project-film", at: 0.47, view: 0.28, wide: [103, 44, 1.08, 16, 0.63], compact: [110, 49, 0.93, 13, 0.28] },
  { section: "project-film", at: 0.59, view: 0.25, wide: [58, 74, 0.72, 1, 0.15], compact: [102, 67, 0.86, 1, 0.18] },
  { section: "project-film", at: 0.72, view: 0.23, wide: [5, 61, 0.99, -12, 0.62], compact: [100, 64, 0.94, -9, 0.28] },
  { section: "project-film", at: 0.96, view: 0.48, wide: [10, 47, 1.15, -15, 0.69], compact: [103, 62, 0.97, -10, 0.32] },
  { section: "closing", at: 0, view: 0.62, wide: [49, 69, 0.69, -4, 0.32], compact: [83, 72, 0.82, -8, 0.27] },
  { section: "closing", at: 0.35, view: 0.25, wide: [73, 55, 1.08, 4, 0.96], compact: [64, 75, 1, 0, 0.74] },
  { section: "closing", at: 1, view: 0.6, wide: [80, 43, 1.18, 7, 0.62], compact: [73, 67, 0.91, 7, 0.46] },
];

export const pressArtwork = {
  src: "/story/typewriter.webp",

  sizes: "(min-width: 1024px) 54vw, 93vw",
  width: 1536,
  height: 1024,
};

function measureShots(main) {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const wide = width >= 1024;
  const scrollTop = window.scrollY;
  const distances = [];
  const poses = [];

  for (const shot of shots) {
    const element = main.querySelector(`#${shot.section}`);
    if (!element) return null;
    const bounds = element.getBoundingClientRect();
    const anchor = wide ? shot.at : (shot.compactAt ?? shot.at);
    const offset = wide ? shot.view : (shot.compactView ?? shot.view);
    const distance = bounds.top + scrollTop + bounds.height * anchor - height * offset - 80;
    distances.push(Math.max(distance, (distances.at(-1) ?? -1) + 1));
    const [x, y, zoom, angle, visibility] = wide ? shot.wide : shot.compact;
    poses.push({ x: width * x / 100, y: height * y / 100, zoom, angle, visibility });
  }

  return {
    width: wide ? Math.min(width * 0.54, height * 0.88, 770) : Math.min(width * 0.95, 560),
    sample: interpolate(distances, poses),
  };
}

export default function PressWorld({ mainRef }) {
  const camera = useMotionValue(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const { scrollY } = useScroll();

  const xShift = useSpring(pointerX, pointerSpring);
  const yShift = useSpring(pointerY, pointerSpring);
  const pose = useTransform(() => {
    const model = camera.get();
    const distance = scrollY.get();
    return model ? model.sample(distance) : { x: 0, y: 0, zoom: 1, angle: 0, visibility: 0 };
  });
  const x = useTransform(() => pose.get().x + xShift.get() * 20);
  const y = useTransform(() => pose.get().y + yShift.get() * 12);
  const sceneWidth = useTransform(() => camera.get()?.width ?? 0);
  const scale = useTransform(() => pose.get().zoom);
  const rotate = useTransform(() => pose.get().angle);
  const opacity = useTransform(() => pose.get().visibility);
  const rotateX = useTransform(() => -yShift.get() * 5);
  const rotateY = useTransform(() => xShift.get() * 6);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    function updateLayout() {
      camera.set(measureShots(main));
    }
    function movePointer(event) {
      if (event.pointerType !== "mouse" || window.innerWidth < 1024) return;
      pointerX.set(event.clientX / window.innerWidth * 2 - 1);
      pointerY.set(event.clientY / window.innerHeight * 2 - 1);
    }
    function resetPointer() {
      pointerX.set(0);
      pointerY.set(0);
    }

    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(main);
    window.addEventListener("resize", updateLayout, { passive: true });
    window.addEventListener("pointermove", movePointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", resetPointer);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("pointermove", movePointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
    };
  }, [camera, mainRef, pointerX, pointerY]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(155deg,var(--ff-scene-edge),var(--ff-bg)_82%)]" />
      <motion.div
        data-press-camera=""
        style={{ x, y }}
        className="absolute top-0 left-0 will-change-transform"
      >
        <motion.div style={{ width: sceneWidth, opacity }} className="relative aspect-square -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-[-29%] rounded-full bg-[radial-gradient(ellipse_at_center,var(--ff-scene-glow),transparent_69%)]" />
          <div className="absolute inset-[5%] rounded-full border border-[color:var(--ff-border-color)] before:absolute before:inset-[7%] before:rounded-full before:border before:border-[color:var(--ff-border-color)] before:content-['']" />
          <motion.div
            style={{ scale, rotate }}
            className="relative isolate [perspective:1100px]"
          >
            <div className="absolute inset-x-[14%] bottom-[2%] -z-10 h-[11%] rounded-[50%] bg-[radial-gradient(ellipse,#0005,transparent_70%)]" />
            <motion.img
              {...pressArtwork}
              alt=""
              fetchPriority="high"
              draggable={false}
              style={{ rotateX, rotateY }}
              className="relative block h-auto w-full select-none"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
