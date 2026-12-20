import { FiEye, FiEyeOff } from "react-icons/fi";
import { useEffect, useRef } from "react";

// Key centres measured as percentages of the original 3:2 photograph.
const rows = [
  ["1234567890", 22.5, 6.34, 52.5],
  ["QWERTYUIOP", 20.8, 6.98, 60.7],
  ["ASDFGHJKL", 23.1, 7.15, 69.2],
  ["ZXCVBNM,.", 26, 7.15, 78.5],
  [" ", 50.8, 0, 87.5],
];

export default function AuthTypewriter({ onStrike, entry }) {
  const currentEntry = useRef(entry);
  useEffect(() => { currentEntry.current = entry; }, [entry]);
  const sound = useRef(onStrike);
  useEffect(() => { sound.current = onStrike; }, [onStrike]);
  const paper = useRef(null);
  const keys = useRef(new Map());

  function strike(letter) {
    sound.current?.(letter === "\n" ? "return" : letter === " " ? "space" : "key");
    keys.current.get(letter.toUpperCase())?.animate?.(
      [{ transform: "translateY(10%)", background: "#ed505699" }, { transform: "translateY(0)", background: "transparent" }],
      { duration: 180 }
    );
  }

  function type(letter) {
    if (currentEntry.current) {
      currentEntry.current.insert(letter);
      strike(letter);
      return;
    }
    const field = paper.current;
    field.focus({ preventScroll: true });
    field.setRangeText(letter, field.selectionStart, field.selectionEnd, "end");
    if (field.selectionEnd === field.value.length) field.scrollTop = field.scrollHeight;
    strike(letter);
  }

  useEffect(() => {
    function begin(event) {
      if (event.target !== document.body || event.defaultPrevented || event.isComposing ||
          event.ctrlKey || event.metaKey || event.altKey || event.key.length !== 1 || event.key === " ") return;
      if (!paper.current.getClientRects().length) return;
      event.preventDefault();
      type(event.key);
    }
    window.addEventListener("keydown", begin);
    return () => window.removeEventListener("keydown", begin);
  }, []);

  return (
    <div className="relative mx-auto mt-5 w-full max-w-[32rem] [container-type:inline-size]">
      {entry?.togglePassword && (
        <button type="button" onClick={entry.togglePassword}
          aria-label={entry.showPassword ? "Hide password on paper and form" : "Show password on paper and form"}
          className="absolute right-[24%] top-[0.5cqw] z-30 grid size-[7cqw] min-h-5 min-w-5 place-items-center rounded-full text-[clamp(13px,3.5cqw,18px)] text-[#343538] hover:text-[#a32429]">
          {entry.showPassword ? <FiEyeOff /> : <FiEye />}
        </button>
      )}
      {entry ? (
        <button ref={paper} type="button" onClick={entry.focus}
          className="relative z-10 mx-auto block h-[20cqw] w-[56%] cursor-text bg-gradient-to-b from-[#fffefa] to-[#dddcd8] px-[3cqw] pb-[3cqw] text-left font-mono text-[#242629] shadow-lg">
          <span className="block border-b border-black/20 pb-[1cqw] text-[clamp(9px,2.4cqw,13px)] font-bold uppercase tracking-widest text-[#a32429]">{entry.label}</span>
          <span dir="rtl" className="mt-[1cqw] block overflow-hidden whitespace-nowrap text-left text-[clamp(12px,3.3cqw,17px)]">
            <bdi dir="ltr" className="whitespace-pre border-r-2 border-[#c32329] pr-0.5">{entry.text || "Type here…"}</bdi>
          </span>
        </button>
      ) : (
      <textarea ref={paper} aria-label="Typewriter paper" placeholder="Type here…" spellCheck={false}
        autoComplete="off" autoCapitalize="off" onInput={event => strike(event.nativeEvent.inputType === "insertLineBreak" ? "\n" : event.nativeEvent.data || "")}
        className="relative z-10 mx-auto block h-[20cqw] w-[56%] resize-none bg-gradient-to-b from-[#fffefa] to-[#dddcd8] px-[3cqw] pt-[2cqw] pb-[3cqw] font-mono text-[clamp(12px,3.2cqw,17px)] leading-tight text-[#242629] caret-[#c32329] shadow-lg outline-none placeholder:text-[#646466] focus-visible:ring-1 focus-visible:ring-[#ed5056] [scrollbar-width:none]" />
      )}
      <div className="relative -mt-[6%]">
        <img src="/story/typewriter.webp" draggable={false} alt="" className="pointer-events-none relative z-20 w-full drop-shadow-xl" />
        {rows.map(([letters, x, dx, y]) => [...letters].map((letter, index) => (
          <button key={letter} type="button" tabIndex={-1} aria-label={letter === " " ? "Space" : letter}
            ref={node => { if (node) keys.current.set(letter, node); else keys.current.delete(letter); }}
            onMouseDown={event => event.preventDefault()} onClick={() => type(letter)}
            className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full hover:bg-white/15 active:bg-red-500/40"
            style={{ left: (x + dx * index) + "%", top: y + "%", width: letter === " " ? "58%" : "6%", height: "7.4%" }} />
        )))}
      </div>
    </div>
  );
}
