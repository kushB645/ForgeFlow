import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { FaLinkedin, FaHeart } from "react-icons/fa";
import {
  FiBarChart2,
  FiEdit3,
  FiEye,
  FiImage,
  FiHome, FiUsers, FiBell, FiBriefcase, FiRepeat,
  FiMessageCircle,
  FiMousePointer,
  FiSend,
  FiThumbsUp,
} from "react-icons/fi";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,

  useMotionValue,
  useTransform,
} from "framer-motion";
import { Keyboard, SoundSwitch } from "./Typewriter";
import LandingHero, { RegisterLink } from "./LandingHero";
import { pressArtwork } from "./PressWorld";

const postTitle = "I shipped ForgeFlow.";
const postBody = "I built it for Sunday drafts and Monday launches. Write once, preview the post, then pick a time for LinkedIn.";
const postTime = 0.55;
const headerHeight = 80;
const chapters = [
  { label: "Draft the post", at: 0, jump: 0.04, icon: FiEdit3 },
  { label: "Preview the post", at: 0.45, jump: 0.51, icon: FiEye },
  { label: "Publish the post", at: 0.55, jump: 0.72, icon: FiSend },
  { label: "See reactions, comments and views", at: 0.75, jump: 0.97, icon: FiBarChart2 },
];

const comments = [
  { name: "Ari", initial: "A", body: "The feed preview is handy.", at: 0.82 },
  { name: "Sam", initial: "S", body: "Nice to see what shipped.", at: 0.9 },
];


function range(value, start, end) {
  return Math.max(0, Math.min(1, (value - start) / (end - start)));
}

function PostArtwork() {
  return (
    <div
      className="relative isolate mt-2 flex h-[4.5rem] items-center overflow-hidden rounded-lg border border-[#a2a6ae]/25 bg-[#dfe2e7] px-4 text-[#282a2e] sm:mt-3 sm:h-28 sm:px-7"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#ecedf0,transparent),repeating-linear-gradient(0deg,transparent_0_23px,#30374314_24px_25px)]" />
      <div className="relative z-10 text-[clamp(1.25rem,4vw,2.65rem)] leading-none font-semibold tracking-[-0.065em]">
        Forge<span className="text-[#ad3037]">Flow</span>
      </div>
      <img
        src={pressArtwork.src}
        alt=""
        width={1536}
        height={1024}
        loading="lazy"
        className="pointer-events-none absolute right-[4%] bottom-[-7%] w-[6.5rem] rotate-[-12deg] select-none sm:bottom-[-12%] sm:w-[12.5rem]"
      />
    </div>
  );
}

// Include carriage travel in scroll distance so the first letter on a new
// line cannot strike until the sheet has returned to the starting margin.
function buildRows(columns) {
  const rows = [postTitle];
  let line = "";
  for (const word of postBody.split(" ")) {
    if (line.length + 1 + word.length > columns) {
      rows.push(line);
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  rows.push(line);
  return rows;
}

const carriageTravel = .016;
const desktopRows = buildRows(42);
const mobileRows = buildRows(32);
function typePosition(p, width) {
  const desktop = width > 400;
  const rows = desktop ? desktopRows : mobileRows;
  const margin = width / 2 - 20;
  const travel = carriageTravel;
  const step = (.315 - .086 - travel * (rows.length - 1)) / (postBody.length - rows.length + 2);
  let start = 0;
  let lastX = margin;
  let count = 0;
  for (let row = 0; row < rows.length; row++) {
    const length = rows[row].length;
    const duration = row ? length * step : .086;
    const pitch = row ? (desktop ? 10.84 : 9.03) : (desktop ? 17.31 : 13.85);
    const t = range(p, start - travel, start);
    const back = t*t*(3-2*t);
    const exact = length * range(p, start, start + duration);
    const printed = Math.round(exact);
    const phase = exact - Math.floor(exact);
    const pressure = Math.sin(Math.PI * phase) ** 2;
    const x = lastX + (margin - lastX) * back - (Math.floor(exact) + range(phase, .5, .94)) * pitch;
    if (p <= start + duration || row === rows.length - 1) {
      return { row, count: count + printed, pressure, key: rows[row][Math.floor(exact)], x, rows, typing: p >= 0 && p <= .32, feed: row ?
        (desktop ? 44 : 40) * (row === 1 ? back : 1) +
        (desktop ? 25 : 21) * Math.max(0, row - 2 + (row > 1 ? back : 0)) : 0 };
    }
    lastX = x;
    count += length;
    start += duration + travel;
  }
}

function TypedLine({ position, title = false, className }) {
  const visible = useTransform(position, ({ rows, count }) => {
    if (title) return postTitle.slice(0, count);
    let remaining = count - postTitle.length;
    return rows.slice(1).map(line => {
      const part = line.slice(0, Math.max(0, remaining));
      remaining -= line.length;
      return part;
    }).join("\n");
  });
  return <motion.p className={className}>{visible}</motion.p>;
}

function Comment({ comment, progress }) {
  const opacity = useTransform(progress, [comment.at, comment.at + 0.04], [0, 1]);
  const y = useTransform(opacity, [0, 1], [18, 0]);
  return (
    <motion.div style={{ opacity, y }} className="flex items-center gap-2 text-xs sm:text-sm">
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--ff-surface-inset)] font-bold">{comment.initial}</span>
      <b>{comment.name}</b>
      <span className="text-[var(--ff-fg-muted)]">{comment.body}</span>
    </motion.div>
  );
}

const reactions = [
  { Icon: FiThumbsUp, at: .75, side: -1, top: '53%', size: 1, color: 'bg-[#226bc2]' },
  { Icon: FaHeart, at: .78, side: 1, top: '32%', size: 1.25, color: 'bg-[#d33842]' },
  { Icon: FiMessageCircle, at: .806, side: 1, top: '72%', size: .76, color: 'bg-[#41454c]' },
  { Icon: FaHeart, at: .844, side: -1, top: '25%', size: .68, color: 'bg-[#d33842]' },
  { Icon: FiThumbsUp, at: .874, side: 1, top: '51%', size: .6, color: 'bg-[#226bc2]' },
  { Icon: FiThumbsUp, at: .925, side: -1, top: '78%', size: .82, color: 'bg-[#226bc2]' },
];

function Reaction({ progress, item }) {
  const { Icon, at, side, top, size, color } = item;
  const t = useTransform(progress, p => range(p, at, at + .068));
  const opacity = useTransform(t, [0, .16, .78, 1], [0, 1, 1, 0]);
  const scale = useTransform(t, [0, .28, .47, 1], [.1, size * 1.12, size, size * .8]);
  const x = useTransform(t, [0, .48, 1], [side * 25, side * 48, side * 75].map(n => n + '%'));
  const y = useTransform(t, [0, 1], [40, -110]);
  const rotate = useTransform(t, [0, 1], [-24 * side, 18 * side]);
  return (
    <motion.span style={{ top, opacity, scale, x, y, rotate }}
      className={`absolute grid size-8 place-items-center rounded-full text-sm text-[#fff] shadow-xl sm:size-16 sm:text-3xl lg:size-20 ${color} ${side < 0 ? "-left-1 lg:-left-16" : "-right-1 lg:-right-16"}`}>
      <Icon />
    </motion.span>
  );
}

const surface = "rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)]";

function Feed({ opacity }) {
  return (
    <motion.div style={{ opacity }} className="absolute inset-0 text-sm">
      <div className={`absolute -top-[148px] inset-x-0 flex h-14 items-center justify-between px-4 md:-inset-x-[260px] ${surface}`}>
        <FaLinkedin className="text-3xl text-[var(--ff-linkedin)]" />
        <span className="hidden w-56 rounded bg-[var(--ff-surface-inset)] px-3 py-2 md:block">Search</span>
        {[ [FiHome,"Home"], [FiUsers,"My Network"], [FiBriefcase,"Jobs"], [FiMessageCircle,"Messaging"], [FiBell,"Notifications"] ].map(([Icon,name]) =>
          <span key={name} className="grid justify-items-center text-xs"><Icon size={19}/><span className="hidden md:block">{name}</span></span>)}
        <span className="text-xs text-[var(--ff-fg-muted)]">Demo</span>
      </div>
      <div className={`absolute inset-x-0 -top-20 flex h-[68px] items-center gap-3 px-4 ${surface}`}>
        <b className="grid size-9 place-items-center rounded-full bg-[#b82c35] text-[#fff]">F</b>
        <span className="flex-1 rounded-full border border-[var(--ff-border-color)] px-4 py-2.5">Start a post</span><FiImage size={20}/>
      </div>
      <div className="absolute top-[-80px] right-[calc(100%+16px)] hidden w-[244px] space-y-3 md:block">
        <div className={`overflow-hidden pb-5 ${surface}`}>
          <div className="h-20 bg-[repeating-linear-gradient(120deg,#8d202a_0_22px,#bd323e_22px_44px)]"/>
          <div className="px-5">
            <b className="-mt-8 grid size-16 place-items-center rounded-full border-4 border-[var(--ff-surface)] bg-[#22252b] text-3xl text-[#fff]">F</b>
            <h3 className="mt-3 text-xl font-bold">ForgeFlow</h3>
            <p className="mt-1 text-[var(--ff-fg-muted)]">Building publishing tools</p>
          </div>
        </div>
        <div className={`space-y-4 p-5 ${surface}`}><p>Profile viewers <b className="float-right">86</b></p><p>Connections <b className="float-right">412</b></p></div>
        <div className={`space-y-4 p-5 ${surface}`}><p>Saved items</p><p>Groups</p><p>Newsletters</p><p>Events</p></div>
      </div>
      <div className={`absolute top-[-80px] left-[calc(100%+16px)] hidden w-[244px] p-5 md:block ${surface}`}>
        <h3 className="text-lg font-bold">Add to your feed</h3>
        {["Ari Chen","Sam Patel","Robin Kim"].map((name,i) =>
          <div key={name} className="mt-5 flex gap-3">
            <b className="grid size-10 place-items-center rounded-full bg-[var(--ff-surface-inset)]">{name[0]}</b>
            <div><b>{name}</b><p className="text-xs text-[var(--ff-fg-muted)]">{["Product designer","Developer","Founder"][i]}</p>
              <span className="mt-2 inline-block rounded-full border px-4 py-1">+ Follow</span></div>
          </div>)}
      </div>
      <div className={`absolute inset-x-0 top-[calc(100%+12px)] flex items-center gap-3 p-4 ${surface}`}>
        <b className="grid size-9 place-items-center rounded-full bg-[var(--ff-surface-inset)]">A</b>
        <div><b>Ari Chen</b><p className="text-xs">Product designer · 2h</p></div>
      </div>
    </motion.div>
  );
}

// Coordinates are in the hero artwork's 1536px frame, measured at the roller.
const rollerX = 780;
const rollerY = 167;
const sheetWidth = 850;
function usePressCamera(progress, stage, post, still) {
  const layout = useMotionValue({ w: 0, h: 0, width: 520, height: 460 });
  const position = useTransform(() => typePosition(progress.get(), layout.get().width));
  const camera = useTransform(() => {
    const { w, h, width, height } = layout.get();
    const p = progress.get();
    const wide = w >= 768;
    const ratio = width / sheetWidth;
    const mix = (a,b,t) => a + (b-a)*t;
    const ease = (a,b) => {
      const t = range(p,a,b);
      return t*t*(3-2*t);
    };
    const approach = ease(-.29,-.115);
    const zoom = ease(-.149,.035);
    const release = ease(.31,.42);
    const pullback = ease(.395,.72);
    const viewport = h + 64;
    const hero = Math.min(w*(wide ? .49 : 1), viewport*(wide ? .957 : .69), 1070);
    const front = Math.min(w*.96,h*1.10,920);
    const close = Math.min(w*.87/width,h/350);
    const fit = Math.min(w/(width>400 ? 1080 : 386),h/(height+236),1.35);
    const typing = Math.min(w*.57/width, h/(width + 320));
    const scale = mix(mix(mix(hero,front,approach)/1536/ratio,typing,zoom),close,release);
    const size = mix(scale,fit,pullback);
    const roller = 118 + width*.10*zoom + position.get().feed + 42*release;
    const startY = viewport*(wide ? .438 : .55) - h/2;
    const shift = position.get().x * ease(-.095,0) * (1-ease(.315,.388));
    const axis = mix(mix(startY,10,approach)-245*scale*ratio,-width*scale*.22,zoom);
    const top = mix(axis - roller*scale,-124*scale,release);
    const y = mix(top,(68-height)*fit/2,pullback);
    // Keep the published post in the same camera as the feed falls away.
    const finish = ease(1.015, 1.18);
    const finalSize = wide
      ? Math.min(w*.4/width, viewport*.585/height, 1.12)
      : Math.min(w*.84/width, viewport*.54/height, 1);
    const finalY = viewport*(wide ? .508 : .318) - h/2 - height*finalSize/2;
    return { shift, y: mix(y, finalY, finish), x: wide ? Math.min(340,w*.234)*finish : 0,
      tilt: finish*(wide ? 3 : -2), scale: mix(size, finalSize, finish), roller,ratio,height,release };
  });
  useLayoutEffect(() => {
    if (still) return;
    const measure = () => layout.set({
      w: stage.current.clientWidth, h: stage.current.clientHeight,
      width: post.current.offsetWidth, height: post.current.offsetHeight,
    });
    const observer = new ResizeObserver(measure);
    observer.observe(stage.current);
    observer.observe(post.current);
    measure();
    return () => observer.disconnect();
  }, [still, layout, stage, post]);
  const transform = useTransform(camera, c =>
    `translate3d(${c.x}px,${c.y}px,0) rotate(${c.tilt}deg) scale(${c.scale})`);
  const machine = useTransform(camera, c =>
    `translateY(${c.roller}px) scale(${c.ratio}) translate(-${rollerX}px,-${rollerY}px)`);
  const shift = useTransform(camera, c => c.shift);
  const platenX = useTransform(camera, c => c.shift / c.ratio);
  const exit = useTransform(camera, c => c.release * 390);
  const opacity = useTransform(progress,[.333,.414],[1,0]);
  const morph = useTransform(progress, p => {
    const t = range(p,.38,.535);
    return t*t*(3-2*t);
  });
  const top = useTransform(() => {
    const c = camera.get();
    const t = range(progress.get(), -.12, .045);
    return ((c.roller - c.ratio * 390) * (1 - t) - 32*t) * (1 - morph.get());
  });
  const height = useTransform(() => {
    const c = camera.get();
    return c.roller + (c.height - c.roller) * morph.get() - top.get();
  });
  const radius = useTransform(morph,[0,1],[1,12]);
  const bottom = useTransform(camera, c => c.roller);
  return { transform, machine, position, shift, platenX, bottom, exit, opacity, height, top, radius, morph };
}

function PostScene({ progress, still = false, sound }) {
  const stage = useRef(null);
  const post = useRef(null);
  const rig = usePressCamera(progress, stage, post, still);
  // The paper texture and the ink change together along the same moving edge.
  const edge = useTransform(() => range(progress.get(), .406, .526) * (rig.height.get() + 40) - 20);
  const maskImage = useTransform(edge, y =>
    `linear-gradient(transparent ${y - 12}px, black ${y + 12}px)`);
  const ink = useTransform(() => {
    const y = edge.get() + rig.top.get() - 68;
    return `linear-gradient(var(--ff-fg) ${y - 1}px, #232528 ${y + 1}px)`;
  });
  const actions = useTransform(progress, [.514,.55], [0,1]);
  const released = useTransform(progress, p => p >= .329);
  useMotionValueEvent(released, "change", () => {
    if (!still) sound.current?.releasePaper();
  });
  const bail = useTransform(progress,[.312,.34],[1,0]);
  const lines = useTransform(progress, [-.115,-.005], [1,0]);

  const masthead = useTransform(progress, [-.1,-.015,.365,.41], [0,1,1,0]);

  const card = useTransform(progress, [.435, .51], [0, 1]);
  const feed = useTransform(progress, [.535, .695, .993, 1.08], [0, 1, 1, 0]);
  const stack = useTransform(progress, [1.055,1.16],[0,1]);
  const fan = useTransform(stack, [0,1], [0,-7]);
  const art = useTransform(progress, [.487, .532], [0, 1]);
  const pointer = useTransform(progress, [.47, .5, .55, .565], [0, 1, 1, 0]);
  const pointerX = useTransform(progress, [.47, .54], [-105, 0]);
  const pointerY = useTransform(progress, [.47, .54], [105, 0]);
  const press = useTransform(progress, [.525, .548, .565], [1, .83, 1]);
  const posted = useTransform(progress, p => p >= postTime ? "✓ Posted" : "Post");
  const time = useTransform(progress, p => p >= postTime ? "Just now · Public" : "Feed preview");
  const stats = useTransform(progress, [.745, .78], [0, 1]);
  const likes = useTransform(progress, p => Math.round(24 * range(p, .75, .965)));
  const views = useTransform(progress, p => Math.round(580 * range(p, .75, .965) ** 1.45));
  const replies = useTransform(progress, p => p >= comments[1].at ? "2 comments" : p >= comments[0].at ? "1 comment" : "0 comments");

  return (
    <div ref={stage} aria-hidden="true" className={still ? "relative" : "absolute inset-x-0 top-0 bottom-16"}>
      <motion.div style={still ? {} : { transform: rig.transform }} className={still ? "relative" : "absolute top-1/2 left-1/2 w-[350px] origin-top -translate-x-1/2 md:w-[520px]"}>
        {!still && (
          <motion.div style={{ y: rig.exit, opacity: rig.opacity }} className="absolute top-0 left-1/2">
            <motion.div style={{ transform: rig.machine }} className="absolute top-0 left-0 origin-top-left">
              <Keyboard platenX={rig.platenX} position={rig.position} sound={sound} />
            </motion.div>
          </motion.div>
        )}
        {!still && <Feed opacity={feed} />}
        {!still && (
          <motion.div style={{ opacity: stack, rotate: fan }}
            className="absolute inset-0 origin-bottom-left rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-surface-raised)] shadow-2xl">
            <div className="absolute inset-y-3 left-3 w-1 rounded-full bg-[#ed5056]" />
          </motion.div>
        )}
        <motion.div ref={post} style={{ x: rig.shift }} className="relative px-5 py-4">
          <motion.div style={still ? { bottom: 0 } : { top: rig.top, height: rig.height, borderRadius: rig.radius }}
            className="absolute inset-x-0 top-0 overflow-hidden rounded-xl bg-[var(--ff-surface)] shadow-lg">
            <motion.div style={{ maskImage }} className="absolute inset-0 bg-[linear-gradient(90deg,#ccced1,#efefed_50%,#d0d2d4)]">
              <motion.div style={{ opacity: lines }} className="absolute inset-0 bg-[linear-gradient(180deg,#fff8,transparent_50%,#0002)] px-[10%] pt-[8%] font-mono text-[#303237]">
                <div className="flex items-center justify-between border-b-2 border-[#3335] pb-[3%] text-lg font-bold tracking-[.18em] md:text-2xl">
                  FORGEFLOW <span className="text-[#a62d34]">01</span>
                </div>
                <div className="mt-[6%] h-7 w-1 bg-[#b22932] md:h-9" />
              </motion.div>
            </motion.div>
          </motion.div>
          {!still && <motion.div style={{ opacity: bail, y: rig.exit, top: rig.bottom }} className="absolute inset-x-0 z-10">
            <div className="absolute bottom-0 left-0 aspect-[850/167] w-full bg-[url('/story/typewriter.webp')] bg-[length:180.706%_auto] bg-[position:51.75%_top] [clip-path:polygon(0_57%,16%_57%,16%_47%,25%_47%,25%_57%,77%_57%,77%_47%,86%_47%,86%_57%,100%_57%,100%_67%,86%_67%,86%_76%,77%_76%,77%_67%,25%_67%,25%_76%,16%_76%,16%_67%,0_67%)]" />
          </motion.div>}
          <motion.div style={{ opacity: masthead }} className="absolute inset-x-5 top-5 flex justify-between border-b border-[#31333755] pb-2 font-mono text-xs tracking-widest text-[#34363a]"><b>FORGEFLOW</b><span>01 / DRAFT</span></motion.div>
          <motion.div style={{ opacity: card }} className="relative mb-3 flex h-10 items-center gap-3 text-sm">
            <b className="grid size-10 place-items-center rounded-full bg-[#b82c35] text-[#fff]">F</b>
            <div><b>ForgeFlow</b><motion.p className="text-xs text-[var(--ff-fg-muted)]">{time}</motion.p></div>
            <motion.span style={{ scale: press }} className="ml-auto w-20 rounded-full bg-[#e34a4f] py-1.5 text-center text-xs font-bold text-[#151619]">{posted}</motion.span>
            <motion.span style={{ opacity: pointer, x: pointerX, y: pointerY }} className="absolute right-3 bottom-0 z-20"><FiMousePointer size={22} fill="var(--ff-bg)" /></motion.span>
          </motion.div>
          <motion.div style={{ backgroundImage: ink }} className="relative bg-clip-text font-mono text-transparent">
            <TypedLine position={rig.position} title className="h-8 md:h-9 text-2xl font-bold tracking-tight md:text-3xl" />
            <TypedLine position={rig.position} className="mt-2 h-[84px] whitespace-pre text-[15px] leading-[21px] md:h-[75px] md:text-lg md:leading-[25px]" />
          </motion.div>
          <motion.div style={{ opacity: art }}><PostArtwork /></motion.div>
          <motion.div style={{ opacity: stats }} className="relative flex justify-between py-3 text-xs tabular-nums">
            <span className="flex items-center gap-1"><FiThumbsUp /><motion.span>{likes}</motion.span> likes</span>
            <motion.span>{replies}</motion.span>
            <span className="flex items-center gap-1"><FiBarChart2 /><motion.span>{views}</motion.span> views</span>
          </motion.div>
          <motion.div style={{ opacity: actions }} className="relative mb-3 flex justify-between border-y border-[var(--ff-border-color)] py-3 text-xs font-semibold">
            {[[FiThumbsUp,"Like"],[FiMessageCircle,"Comment"],[FiRepeat,"Repost"],[FiSend,"Send"]].map(([Icon,label]) => <span key={label} className="flex items-center gap-1"><Icon/>{label}</span>)}
          </motion.div>
          <div className="relative grid gap-1.5">{comments.map(comment => <Comment key={comment.name} comment={comment} progress={progress} />)}</div>

        </motion.div>
        {!still && reactions.map(item => <Reaction key={item.at} item={item} progress={progress} />)}
      </motion.div>
    </div>
  );
}

// One reversible timeline. Allocate more scroll distance to the keystrokes
// and reactions, without scheduling any playback after scrolling stops.
const scrollStops = [0, .126, .21, .495, .567, .635, .706, .873, .9, .987, 1];
const storyStops = [-.29, 0, .086, .315, .415, .55, .745, .965, 1, 1.18, 1.2];
function scrollFraction(jump) {
  const i = storyStops.findIndex(value => value >= jump);
  if (i <= 0) return i === 0 ? 0 : 1;
  const t = range(jump, storyStops[i-1], storyStops[i]);
  return scrollStops[i-1] + t * (scrollStops[i] - scrollStops[i-1]);
}

// Keep the browser scroll position and the displayed letter together. A fast
// input can reach the next strike, but never queues work for a later frame.
function makeStrikeStops(rows) {
  const stops = [];
  const pitch = (.315 - .086 - carriageTravel * (rows.length - 1)) /
    (postBody.length - rows.length + 2);
  let start = 0;
  rows.forEach((line, row) => {
    const step = row ? pitch : .086 / line.length;
    for (let i = 0; i < line.length; i++) {
      stops.push({
        contact: scrollFraction(start + step * (i + .5)),
        // Leave room for CSS pixel rounding, with the key still depressed.
        limit: scrollFraction(start + step * (i + .72)),
        delay: i === line.length - 1 ? 165 : line[i] === " " ? 100 : 78,
      });
    }
    start += line.length * step + carriageTravel;
  });
  return stops;
}

const wideStrikes = makeStrikeStops(desktopRows);
const narrowStrikes = makeStrikeStops(mobileRows);

function useStoryScroll(trackRef) {
  const value = useMotionValue(0);
  const navigating = useRef(false);
  const footerLift = useMotionValue(0);
  const footerScale = useMotionValue(1);
  useEffect(() => {
    const track = trackRef.current;
    let start, distance, stops;
    let nextAllowed = 0;
    function frameFooter() {
      const over = window.innerWidth >= 768 ? Math.max(0, window.scrollY - start - distance) : 0;
      footerLift.set(over * .48);
      footerScale.set(1 - .16 * range(over, 0, 205));
    }
    function measure() {
      const rect = track.getBoundingClientRect();
      start = rect.top + window.scrollY - headerHeight;
      distance = Math.max(1, rect.height - window.innerHeight + headerHeight);
      stops = window.matchMedia("(min-width: 768px)").matches ? wideStrikes : narrowStrikes;
      value.set(range(window.scrollY, start, start + distance));
      frameFooter();
    }

    function limit(y) {
      const current = value.get();
      const goal = (y - start) / distance;
      if (navigating.current || goal <= current || goal < stops[0].contact || current >= scrollStops[3]) {
        if (goal < current) nextAllowed = 0;
        return y;
      }
      const strike = stops.find(item => item.contact > current);
      if (!strike || goal < strike.contact) return y;
      if (performance.now() < nextAllowed) return start + current * distance;
      return Math.min(y, start + strike.limit * distance);
    }

    function sync() {
      const y = limit(window.scrollY);
      if (Math.abs(y - window.scrollY) > .5) window.scrollTo({ top: y, behavior: "instant" });
      const current = value.get();
      const next = range(window.scrollY, start, start + distance);
      const strike = stops.find(item => current < item.contact && next >= item.contact);
      if (strike) nextAllowed = performance.now() + strike.delay;
      value.set(next);
      frameFooter();
    }

    // Prevent a large wheel delta from flashing a later chapter before the
    // browser fires scroll. Touch, scrollbar and keyboard use the same sync.
    function wheel(event) {
      if (event.ctrlKey || event.defaultPrevented || !event.cancelable || !event.deltaY) return;
      navigating.current = false;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const requested = window.scrollY + event.deltaY * unit;
      const y = limit(requested);
      if (y === requested) return;
      event.preventDefault();
      window.scrollTo({ top: y, behavior: "instant" });
      sync();
    }

    function manual() { navigating.current = false; }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", manual, { passive: true });
    window.addEventListener("keydown", manual);
    window.addEventListener("pointerdown", manual);
    window.addEventListener("scrollend", manual);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("touchstart", manual);
      window.removeEventListener("keydown", manual);
      window.removeEventListener("pointerdown", manual);
      window.removeEventListener("scrollend", manual);
    };
  }, [trackRef, value, footerLift, footerScale]);
  return { value, navigating, footerLift, footerScale };
}

function ClosingInvitation() {
  return (
    <section id="closing" aria-labelledby="closing-title" className="md:max-w-[46%]">
      <h2 id="closing-title" className="text-[min(16vw,9svh)] leading-none font-semibold tracking-[-.07em] md:text-[min(8vw,14svh,8rem)]">
        Your <span className="font-serif font-normal text-[var(--ff-accent-text)] italic">turn.</span>
      </h2>
      <p className="mx-auto mt-3 mb-5 max-w-[33ch] text-sm text-[var(--ff-fg-muted)] md:mx-0 md:mt-5 md:mb-8 md:text-lg">
        Write, preview and schedule your next LinkedIn post.
      </p>
      <RegisterLink>Create a free account</RegisterLink>
    </section>
  );
}

function MovingPost({ trackRef }) {
  const sound = useRef(null);
  const { value: scrollYProgress, navigating, footerLift, footerScale } = useStoryScroll(trackRef);
  const progress = useTransform(scrollYProgress, scrollStops, storyStops);
  const intro = useTransform(progress, [-.29,-.175], [1,0]);
  const introY = useTransform(progress, [-.29,-.175], [0,-75]);
  const soundOpacity = useTransform(progress,[.99,1.05],[1,0]);
  const controls = useTransform(progress, [0,.04,.99,1.05], [0,1,1,0]);
  const closing = useTransform(progress, [1.075,1.165], [0,1]);
  const closingY = useTransform(closing, [0,1], [32,0]);
  const showClosing = useTransform(progress, p => p >= 1.09);
  const [atEnd,setAtEnd] = useState(false);
  useMotionValueEvent(showClosing, "change", setAtEnd);
  const chapter = useTransform(progress, p => chapters.findLastIndex(item => p >= item.at));
  const [active, setActive] = useState(() => chapter.get());
  useMotionValueEvent(chapter, "change", setActive);
  function goTo(jump) {
    navigating.current = true;
    const { top, height } = trackRef.current.getBoundingClientRect();
    const start = window.scrollY + top - headerHeight;
    const distance = height - window.innerHeight + headerHeight;
    window.scrollTo({ top: start + distance * scrollFraction(jump), behavior: "smooth" });
  }

  return (
    <motion.div className="sticky top-20 z-20 flex h-[calc(100svh-5rem)] items-center overflow-clip bg-[radial-gradient(ellipse_at_50%_54%,var(--ff-scene-glow),var(--ff-bg)_55%,var(--ff-bg))] text-[var(--ff-fg)]">
      <div className="w-full">
        <motion.div style={{ opacity: intro, y: introY }} inert={active >= 0} className="absolute inset-0">
          <LandingHero embedded />
        </motion.div>
        <motion.div style={{ y: footerLift, scale: footerScale }} className="pointer-events-none absolute inset-0">
        <div className="pointer-events-none">
          <PostScene progress={progress} sound={sound} />
        </div>
        <motion.div style={{ opacity: closing, y: closingY }} inert={!atEnd}
          className="pointer-events-auto absolute inset-x-0 top-[63%] mx-auto max-w-[90rem] px-5 text-center md:top-1/2 md:-translate-y-1/2 md:px-[6%] md:text-left">
          <ClosingInvitation />
        </motion.div>
        </motion.div>
        <motion.div inert={atEnd} style={{ opacity: soundOpacity }} className="pointer-events-none absolute inset-0 [&_button]:pointer-events-auto">
          <SoundSwitch sound={sound} />
        </motion.div>
        <motion.div style={{ opacity: controls }} inert={active < 0 || atEnd} className="absolute inset-x-6 bottom-2 mx-auto max-w-[22rem] rounded-xl bg-[var(--ff-bg)]/90 px-2 pb-1">
          <div aria-hidden="true" className="h-px overflow-hidden bg-[var(--ff-border-color)]">
            <motion.div className="h-full origin-left bg-[#e34a4f]" style={{ scaleX: scrollYProgress }} />
          </div>
          <ol aria-label="Post story chapters" className="mt-2 flex justify-between gap-2">
            {chapters.map(({ label, jump, icon: Icon }, index) => (
              <li key={label}>
                <button
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-current={index === active ? "step" : undefined}
                  onClick={() => goTo(jump)}
                  className="grid size-10 cursor-pointer place-items-center rounded-lg border border-transparent text-[color:var(--ff-fg-muted)] transition-colors hover:border-[color:var(--ff-border-color)] hover:text-[color:var(--ff-fg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e34a4f] aria-[current=step]:border-[#e34a4f]/55 aria-[current=step]:bg-[var(--ff-surface)] aria-[current=step]:text-[color:var(--ff-accent-text)]"
                >
                  <Icon size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function PostStory() {
  const trackRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const draft = useMotionValue(0.54);
  const published = useMotionValue(1);

  return (
    <section
      ref={trackRef}
      id={reducedMotion ? "project-film" : "forge-intro"}
      aria-labelledby="post-story-title"
      className={`relative scroll-mt-20 text-[var(--ff-fg)] ${reducedMotion ? "" : "min-h-[1260svh]"}`}
    >
      <h2 id="post-story-title" className="sr-only">Follow a post from draft to LinkedIn</h2>
      <p className="sr-only">An example post is written and formatted in ForgeFlow, previewed in a LinkedIn feed, and shown published with sample reactions, comments, and views.</p>
      {!reducedMotion && <span id="project-film" className="absolute top-[161svh] scroll-mt-20" aria-hidden="true" />}
      <span id="features" className="absolute top-0 scroll-mt-20" aria-hidden="true" />
      {reducedMotion ? (
        <div className="mx-auto grid max-w-[84rem] items-start gap-6 px-5 py-12 sm:px-9 lg:grid-cols-2 lg:px-14">
          <PostScene progress={draft} still />
          <PostScene progress={published} still />
          <ClosingInvitation />
        </div>
      ) : <MovingPost trackRef={trackRef} />}
    </section>
  );
}
