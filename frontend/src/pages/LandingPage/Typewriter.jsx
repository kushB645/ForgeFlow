import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent } from "framer-motion";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

// Mixkit Mechanical typewriter hit (1365) and Typewriter classic return (1381).
// https://mixkit.co/free-sound-effects/typewriter/
// Paper slide (1530) https://mixkit.co/free-sound-effects/paper/
export function makeMechanism() {
  const context = new AudioContext({ latencyHint: "interactive" });
  const buffers = {};
  const output = context.createGain();
  output.connect(context.destination);
  const ready = Promise.all([1365, 1381, 1530].map(async id => {
    const response = await fetch(`/story/key-${id}.mp3`);
    buffers[id] = await context.decodeAudioData(await response.arrayBuffer());
  }));

  function play(id, offset, duration, speed, volume, pan = 0, endPan = pan) {
    if (context.state !== "running" || !buffers[id]) return;
    const now = context.currentTime;
    const source = context.createBufferSource();
    const gain = context.createGain();
    const stereo = context.createStereoPanner();
    source.buffer = buffers[id];
    source.playbackRate.value = speed;
    stereo.pan.setValueAtTime(pan, now);
    stereo.pan.linearRampToValueAtTime(endPan, now + duration / speed);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.setValueAtTime(volume, now + duration / speed * .76);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration / speed);
    source.connect(gain).connect(stereo).connect(output);
    source.start(now, offset, duration);
  }

  return {
    context, ready,
    mute(value) { output.gain.value = value ? 0 : 1; },
    strike(letter, pan = 0) {
      const rate = (letter === " " ? .82 : .97) + Math.random() * .07;
      play(1365, .135, .24, rate, .29, pan);
      // The escapement advances one tooth with every strike.
      play(1381, .117, .111, rate, .19, pan, pan - .035);
    },
    returnCarriage() {
      play(1381, .425, .96, 1.45, .57, -.48, .48);
    },
    releasePaper() {
      play(1530, .01, .51, .79, .42);
    },
  };
}

export function SoundSwitch({ sound }) {
  const [on, setOn] = useState(false);
  const enabled = useRef(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => () => {
    enabled.current = false;
    sound.current?.context.close();
    sound.current = null;
  }, [sound]);

  async function toggle() {
    setFailed(false);
    if (enabled.current) {
      enabled.current = false;
      sound.current?.mute(true);
      setOn(false);
      return;
    }
    enabled.current = true;
    try {
      const player = sound.current ??= makeMechanism();
      player.mute(false);
      await Promise.all([player.context.resume(), player.ready]);
      if (player !== sound.current || !enabled.current) return;
      if (player.context.state !== "running") throw new Error("Audio unavailable");
      setOn(true);
      player.strike("A");
    } catch {
      enabled.current = false;
      sound.current?.context.close();
      sound.current = null;
      setOn(false);
      setFailed(true);
    }
  }

  if (!window.AudioContext) return null;
  const Icon = on ? FiVolume2 : FiVolumeX;
  return (
    <button type="button" onClick={toggle} aria-label="Typewriter sound" aria-pressed={on}
      className="absolute right-3 bottom-[calc(4%+3.5rem)] z-10 flex cursor-pointer items-center gap-2 rounded-full border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-3 py-2 text-xs text-[var(--ff-fg)] hover:border-[#e34a4f] sm:right-8 sm:bottom-[6%] sm:mb-1">
      <Icon size={16} className={on ? "text-[var(--ff-accent-text)]" : ""} />
      <span className="hidden sm:inline sm:text-xs">{failed ? "Retry sound" : on ? "Sound on" : "Sound off"}</span>
    </button>
  );
}

// Key centres in the original 1536 x 1024 photograph, including the stagger.
const keys = {};
for (const [letters, y, centres] of [
  ["QWERTYUIOP", 620, [318,424,534,643,749,862,972,1084,1185,1283]],
  ["ASDFGHJKL", 705, [354,462,570,681,790,896,1014,1125,1232]],
  ["ZXCVBNM,.", 800, [399,516,629,743,853,963,1073,1181,1277]],
  [" ", 891, [782]],
]) {
  [...letters].forEach((letter,i) => { keys[letter] = [centres[i],y]; });
}

export function Keyboard({ position, platenX, sound }) {
  const well = useRef(null);
  const cap = useRef(null);
  const hammer = useRef(null);
  const lastPosition = useRef(position.get());
  useMotionValueEvent(position, "change", frame => {
    const previous = lastPosition.current;
    lastPosition.current = frame;
    if (!well.current) return;
    if (previous && frame.rows === previous.rows && frame.typing) {
      if (frame.row !== previous.row) sound.current?.returnCarriage();
      if (frame.count !== previous.count) {
        const index = Math.max(frame.count, previous.count) - 1;
        sound.current?.strike(frame.rows.join("")[index], frame.x / 560);
      }
    }
    const letter = frame.key?.toUpperCase();
    const depth = frame.pressure;
    if (!frame.typing || !keys[letter] || !depth) {
      well.current.style.opacity = hammer.current.style.opacity = "0";
      return;
    }
    const [x,y] = keys[letter];
    const left = x - (letter === " " ? 448 : 41);
    const top = y - 27;
    Object.assign(well.current.style, {
      left: left + "px", top: top + "px", width: letter === " " ? "896px" : "82px",
      borderRadius: letter === " " ? "24px" : "50%",
    });
    cap.current.style.backgroundPosition = `-${left}px -${top}px`;
    // Key and hammer poses come from the same fractional letter as the ink.
    // A stationary scroll position therefore holds even a half-pressed key.
    well.current.style.opacity = String(Math.min(1, depth * 5));
    cap.current.style.transform = `translateY(${19*depth}px)`;
    cap.current.style.filter = `brightness(${1-.35*depth})`;
    hammer.current.style.opacity = letter === " " ? "0" : String(depth ** 2);
    hammer.current.style.transform = `rotate(${(x-780)/13*(1-depth)}deg) scaleY(${.12+.88*depth})`;
  });
  return (
    <div className="relative h-[1024px] w-[1536px]">
      {/* Separate the moving platen and return lever from the fixed chassis. */}
      <motion.img style={{ x: platenX }} src="/story/typewriter.webp" alt="" fetchPriority="high"
        className="absolute inset-0 size-full [clip-path:polygon(0_0,100%_0,100%_26%,88%_26%,86%_18%,17%_18%,16%_26%,11%_26%,7%_42%,0_42%)]" />
      <img className="absolute inset-0 size-full [clip-path:polygon(9%_100%,13%_35%,16%_25%,17%_18%,86%_18%,89%_30%,95%_100%)]"
        src="/story/typewriter.webp" alt="" />
      <div ref={well} className="absolute h-[57px] bg-[#100e0c] opacity-0">
        <div ref={cap} className="size-full rounded-[inherit] bg-[url('/story/typewriter.webp')] shadow-[0_5px_6px_#000a]" />
      </div>
      <div ref={hammer} className="absolute top-[178px] left-[772px] h-[294px] w-4 origin-bottom bg-[linear-gradient(90deg,#423e3c,#eee9de,#504d47)] opacity-0 before:absolute before:-left-2 before:h-9 before:w-8 before:rounded before:bg-[#938e87]" />
    </div>
  );
}