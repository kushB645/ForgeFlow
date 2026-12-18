const DURATION = 2000;
const FRAME_COUNT = 16;
const EDGE_SEGMENTS = 48;
const TAU = 2 * Math.PI;

const DROPLETS = [
  [0.16, 0.6, 1.7],
  [0.27, 1.1, 3.8],
  [0.31, 0.55, 2.5],
  [0.43, 0.85, 2.9],
  [0.49, 1.2, 4.8],
  [0.54, 0.72, 2],
  [0.66, 0.82, 3.6],
  [0.73, 1.1, 2.8],
  [0.79, 0.6, 4],
  [0.87, 0.92, 1.8],
];

function createInkFrames(width, height) {
  // Measure the edge in a coordinate system whose sweep axis points down and left.
  const angle = Math.atan(Math.max(0.72, Math.min(1.38, height / width)));
  const across = Math.cos(angle);
  const down = Math.sin(angle);
  const sweepLength = width * across + height * down;
  const edgeDepth = Math.min(110, Math.min(width, height) * 0.17);
  const overscan = edgeDepth * 0.75 + 16;
  const edgeStart = -width * down - overscan;
  const edgeSpan = width * down + height * across + 2 * overscan;
  const step = edgeSpan / EDGE_SEGMENTS;
  const back = -2 * overscan;

  const point = (alongEdge, intoSweep) => {
    const x = width + alongEdge * down - intoSweep * across;
    const y = alongEdge * across + intoSweep * down;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  };

  return Array.from({ length: FRAME_COUNT + 1 }, (_, frameIndex) => {
    const progress = frameIndex / FRAME_COUNT;
    const frontier = progress * (sweepLength + 2 * overscan) - overscan;
    const strength = Math.sin(Math.PI * progress);

    const edgeAt = (position) => {
      const broadWave = Math.sin(TAU * (position * 2.15 - progress * 0.47));
      const smallWave = Math.sin(TAU * (position * 5.35 + progress * 0.62) + 1.2);
      const tendril = Math.max(0, Math.sin(TAU * (position * 3.6 - progress * 0.22) + 0.7)) ** 9;
      const texture = Math.sin(TAU * (position * 12.5 - progress * 0.37));
      return frontier + edgeDepth * strength * (
        0.34 * broadWave + 0.16 * smallWave + 0.62 * tendril + 0.04 * texture
      );
    };

    // Each cubic advances along the edge, so even the narrow tips cannot fold back over it.
    const samples = Array.from(
      { length: EDGE_SEGMENTS + 3 },
      (_, index) => edgeAt((index - 1) / EDGE_SEGMENTS),
    );
    const path = [`M ${point(edgeStart, back)} L ${point(edgeStart, samples[1])}`];

    for (let index = 0; index < EDGE_SEGMENTS; index += 1) {
      const along = edgeStart + index * step;
      const [previous, current, next, following] = samples.slice(index, index + 4);
      const first = point(along + step / 3, current + (next - previous) / 6);
      const second = point(along + 2 * step / 3, next - (following - current) / 6);
      path.push(`C ${first} ${second} ${point(along + step, next)}`);
    }

    path.push(`L ${point(edgeStart + edgeSpan, back)} Z`);

    for (const [position, reach, size] of DROPLETS) {
      const drift = 0.014 * Math.sin(TAU * progress + position * TAU);
      const along = edgeStart + edgeSpan * (position + drift);
      const center = edgeAt(position + drift) + reach * edgeDepth * 0.38 * strength;
      const radius = size * strength;
      const depth = radius * (1.3 + 1.1 * strength);
      const left = point(along - radius, center);
      const right = point(along + radius, center);
      const tip = point(along, center + depth);
      const tail = point(along, center - depth);
      path.push(
        `M ${left} Q ${point(along - radius, center + depth * 0.7)} ${tip}`,
        `Q ${point(along + radius, center + depth * 0.7)} ${right}`,
        `Q ${point(along + radius, center - depth * 0.75)} ${tail}`,
        `Q ${point(along - radius, center - depth * 0.75)} ${left} Z`,
      );
    }

    return { clipPath: `path("${path.join(" ")}")` };
  });
}

export function runInkThemeTransition(updateTheme) {
  const root = document.documentElement;
  if (root.hasAttribute("data-ff-ink-transition")) return;

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    typeof document.startViewTransition !== "function" ||
    typeof root.animate !== "function" ||
    !CSS.supports("clip-path", 'path("M 0 0 L 1 1 Z")')
  ) {
    updateTheme();
    return;
  }

  const keyframes = createInkFrames(window.innerWidth, window.innerHeight);
  root.setAttribute("data-ff-ink-transition", "");
  const cleanup = () => root.removeAttribute("data-ff-ink-transition");
  let transition;

  try {
    transition = document.startViewTransition(updateTheme);
  } catch {
    cleanup();
    updateTheme();
    return;
  }

  void transition.ready.then(() => {
    root.animate(keyframes, {
      duration: DURATION,
      easing: "cubic-bezier(0.35, 0.2, 0.65, 0.8)",
      fill: "both",
      pseudoElement: "::view-transition-new(root)",
    });
  }).catch(() => transition.skipTransition());
  void transition.finished.then(cleanup, cleanup);
}
