import { useEffect, useRef } from "react";

const WIDTH = 896;
const HEIGHT = 504;
const COLUMNS = 4;
const FRAMES_PER_SHEET = 12;
const SHEET_COUNT = 12;
export const FILM_FRAME_COUNT = FRAMES_PER_SHEET * SHEET_COUNT;

export function frameAtProgress(progress) {
  return Math.max(0, Math.min(FILM_FRAME_COUNT - 1, Math.round(progress * (FILM_FRAME_COUNT - 1))));
}

export default function FilmFrames({ progress, poster }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const sheets = new Map();
    let wantedFrame = 0;
    let drawnFrame = -1;
    let nearViewer = false;
    let disposed = false;

    function drawFrame() {
      const sheet = sheets.get(Math.floor(wantedFrame / FRAMES_PER_SHEET));
      canvas.classList.toggle("invisible", !sheet?.ready);
      if (!sheet?.ready || wantedFrame === drawnFrame) return;

      const tile = wantedFrame % FRAMES_PER_SHEET;
      context.drawImage(
        sheet.image,
        (tile % COLUMNS) * WIDTH,
        Math.floor(tile / COLUMNS) * HEIGHT,
        WIDTH,
        HEIGHT,
        0,
        0,
        WIDTH,
        HEIGHT,
      );
      drawnFrame = wantedFrame;
    }

    function loadSheet(index) {
      if (index < 0 || index >= SHEET_COUNT || sheets.has(index)) return;

      const image = new Image();
      const sheet = { image, ready: false };
      sheets.set(index, sheet);
      image.src = `/story/frames/sheet-${String(index + 1).padStart(2, "0")}.webp`;
      void image.decode().then(() => {
        if (disposed || sheets.get(index) !== sheet) return;
        sheet.ready = true;
        drawFrame();
      }).catch(() => {
        // If a frame cannot load, the still for that chapter fills the same stage.
      });
    }

    function update(progressValue) {
      if (!nearViewer) return;
      wantedFrame = frameAtProgress(progressValue);
      const activeSheet = Math.floor(wantedFrame / FRAMES_PER_SHEET);
      for (const index of sheets.keys()) {
        if (Math.abs(index - activeSheet) > 1) sheets.delete(index);
      }
      loadSheet(activeSheet);
      loadSheet(activeSheet + 1);
      loadSheet(activeSheet - 1);
      drawFrame();
    }

    const unsubscribe = progress.on("change", update);
    const observer = new IntersectionObserver(([entry]) => {
      nearViewer = entry.isIntersecting;
      update(progress.get());
    }, { rootMargin: "700px 0px" });
    observer.observe(hostRef.current);

    return () => {
      disposed = true;
      observer.disconnect();
      unsubscribe();
    };
  }, [progress]);

  return (
    <div ref={hostRef} className="relative aspect-video overflow-hidden bg-[#e7e9ed]" aria-hidden="true">
      <img
        src={poster}
        alt=""
        width={1280}
        height={720}
        className="h-full w-full object-cover"
      />
      <canvas
        ref={canvasRef}
        width={WIDTH}
        height={HEIGHT}
        className="invisible absolute inset-0 h-full w-full"
      />
    </div>
  );
}
