"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import "./TextAnimationFamily.css";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

function Line({ children }: { children: React.ReactNode }) {
  return <div className="gu-tx-line">{children}</div>;
}

/* ------------------------------------------------------------------ */
/* v01 · TypewriterText — types, pauses, deletes, loops                */
/* ------------------------------------------------------------------ */

export function TypewriterText({
  phrases = ["Design once.", "Ship everywhere.", "Copy, paste, done."],
  speed = 65,
}: {
  phrases?: string[];
  speed?: number;
}) {
  const [text, setText] = useState(phrases[0]);
  useEffect(() => {
    let phrase = 0;
    let pos = phrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const full = phrases[phrase];
      if (!deleting) {
        pos += 1;
        setText(full.slice(0, pos));
        if (pos === full.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, speed);
      } else {
        pos -= 1;
        setText(full.slice(0, pos));
        if (pos === 0) {
          deleting = false;
          phrase = (phrase + 1) % phrases.length;
          timer = setTimeout(tick, 420);
          return;
        }
        timer = setTimeout(tick, speed / 2);
      }
    };
    timer = setTimeout(tick, 420);
    return () => clearTimeout(timer);
  }, [phrases, speed]);
  return (
    <Line>
      <span className="gu-tx-type">
        {text}
        <span className="gu-tx-caret" aria-hidden="true" />
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v02 · WordCarousel — rotating word inside a fixed sentence          */
/* ------------------------------------------------------------------ */

export function WordCarousel({
  words = ["faster", "cleaner", "lighter", "smarter"],
  interval = 2200,
}: {
  words?: string[];
  interval?: number;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <Line>
      <span className="gu-tx-carousel">
        Build interfaces&nbsp;
        <span className="gu-tx-carousel-window">
          <span
            className="gu-tx-carousel-track"
            style={{ transform: `translateY(-${i * 1.5}em)` }}
          >
            {words.map((w) => (
              <span key={w} className="gu-tx-carousel-word">
                {w}
              </span>
            ))}
          </span>
        </span>
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v03 · BlurWords — words de-blur one after another when visible      */
/* ------------------------------------------------------------------ */

export function BlurWords({
  text = "Every pixel settles into place, one word at a time.",
}: {
  text?: string;
}) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  const words = useMemo(() => text.split(" "), [text]);
  return (
    <Line>
      <span ref={ref} className={`gu-tx-blur ${seen ? "is-on" : ""}`}>
        {words.map((w, i) => (
          <span key={i} className="gu-tx-blur-word" style={{ transitionDelay: `${i * 90}ms` }}>
            {w}&nbsp;
          </span>
        ))}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v04 · LetterRise — letters cascade up when scrolled into view       */
/* ------------------------------------------------------------------ */

export function LetterRise({ text = "Rise and shine" }: { text?: string }) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  return (
    <Line>
      <span ref={ref} className={`gu-tx-rise ${seen ? "is-on" : ""}`} aria-label={text}>
        {text.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="gu-tx-rise-letter"
            style={{ transitionDelay: `${i * 34}ms` }}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v05 · GlowSweepText — a soft light sweeps behind solid ink         */
/* ------------------------------------------------------------------ */

export function GlowSweepText({ text = "Light sweeps the headline" }: { text?: string }) {
  return (
    <Line>
      <span className="gu-tx-glowsweep">
        <span className="gu-tx-glowsweep-beam" aria-hidden="true" />
        {text}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v06 · ShimmerText — letters light up in a slow travelling wave      */
/* ------------------------------------------------------------------ */

export function ShimmerText({ text = "Polished to a shine" }: { text?: string }) {
  return (
    <Line>
      <span className="gu-tx-letterwave" aria-label={text}>
        {text.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="gu-tx-letterwave-letter"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v07 · ScrambleText — decodes from random glyphs when visible        */
/* ------------------------------------------------------------------ */

const GLYPHS = "ABCDEFGHJKMNPQRSTUVWXYZ0123456789#%&*";

export function ScrambleText({ text = "DECODE THE INTERFACE" }: { text?: string }) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!seen) return;
    let frame = 0;
    const total = 26;
    const t = setInterval(() => {
      frame += 1;
      const settled = Math.floor((frame / total) * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => {
            if (c === " ") return " ";
            if (i < settled) return c;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (frame >= total) {
        setOut(text);
        clearInterval(t);
      }
    }, 40);
    return () => clearInterval(t);
  }, [seen, text]);
  return (
    <Line>
      <span ref={ref} className="gu-tx-scramble">
        {out}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v08 · WaveLetters — letters bob in a continuous wave                */
/* ------------------------------------------------------------------ */

export function WaveLetters({ text = "Wavy" }: { text?: string }) {
  return (
    <Line>
      <span className="gu-tx-wave" aria-label={text}>
        {text.split("").map((c, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="gu-tx-wave-letter"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v09 · HighlightSweep — marker stroke draws behind the words         */
/* ------------------------------------------------------------------ */

export function HighlightSweep({ text = "worth remembering" }: { text?: string }) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  return (
    <Line>
      <span ref={ref} className={`gu-tx-highlight ${seen ? "is-on" : ""}`}>
        {text}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v10 · SplitLines — masked lines slide up when visible               */
/* ------------------------------------------------------------------ */

export function SplitLines({
  lines = ["Good design is invisible.", "Great design is inevitable."],
}: {
  lines?: string[];
}) {
  const { ref, seen } = useInViewOnce<HTMLDivElement>();
  return (
    <div ref={ref} className={`gu-tx-split ${seen ? "is-on" : ""}`}>
      {lines.map((l, i) => (
        <span key={i} className="gu-tx-split-mask">
          <span className="gu-tx-split-line" style={{ transitionDelay: `${i * 140}ms` }}>
            {l}
          </span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v11 · GlitchText — short clip-path glitch bursts, then calm         */
/* ------------------------------------------------------------------ */

export function GlitchText({ text = "SIGNAL LOST" }: { text?: string }) {
  return (
    <Line>
      <span className="gu-tx-glitch" data-text={text}>
        {text}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v12 · FlipWords — words flip over on the X axis in a loop           */
/* ------------------------------------------------------------------ */

export function FlipWords({
  words = ["Design", "Build", "Ship", "Repeat"],
  interval = 2000,
}: {
  words?: string[];
  interval?: number;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <Line>
      <span className="gu-tx-flip" key={i}>
        {words[i]}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v13 · CodeTyper — a code line types itself in mono                  */
/* ------------------------------------------------------------------ */

export function CodeTyper({ code = 'npx goatui add button' }: { code?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let pos = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      pos += 1;
      setN(pos);
      if (pos < code.length) timer = setTimeout(tick, 55);
      else timer = setTimeout(() => { pos = 0; setN(0); timer = setTimeout(tick, 500); }, 2600);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [code]);
  return (
    <Line>
      <code className="gu-tx-code">
        <span className="gu-tx-code-prompt">$</span> {code.slice(0, n)}
        <span className="gu-tx-caret" aria-hidden="true" />
      </code>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v14 · MaskRevealText — a clip-path wipe reveals the words           */
/* ------------------------------------------------------------------ */

export function MaskRevealText({ text = "Revealed with a single wipe" }: { text?: string }) {
  const { ref, seen } = useInViewOnce<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Line>
        <span className={`gu-tx-mask ${seen ? "is-on" : ""}`}>
          {text}
        </span>
      </Line>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v15 · FadeUpParagraph — lines fade up one after another             */
/* ------------------------------------------------------------------ */

export function FadeUpParagraph({
  lines = ["No install step.", "No config files.", "Just components that work."],
}: {
  lines?: string[];
}) {
  const { ref, seen } = useInViewOnce<HTMLDivElement>();
  return (
    <div ref={ref} className={`gu-tx-fadeup ${seen ? "is-on" : ""}`}>
      {lines.map((l, i) => (
        <p key={i} style={{ transitionDelay: `${i * 80}ms` }}>
          {l}
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v16 · KaraokeWords — words brighten one by one, like a read-along   */
/* ------------------------------------------------------------------ */

export function KaraokeWords({
  text = "Read along as each word lights up in turn",
  stepMs = 340,
}: {
  text?: string;
  stepMs?: number;
}) {
  const words = useMemo(() => text.split(" "), [text]);
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % (words.length + 8)), stepMs);
    return () => clearInterval(t);
  }, [words.length, stepMs]);
  return (
    <Line>
      <span className="gu-tx-karaoke">
        {words.map((w, k) => (
          <span key={k} className={`gu-tx-karaoke-word ${k < i ? "is-lit" : ""}`}>
            {w}{" "}
          </span>
        ))}
      </span>
    </Line>
  );
}

/* ------------------------------------------------------------------ */
/* v17 · StretchText — letters grow bolder where the pointer is        */
/* ------------------------------------------------------------------ */

export function StretchText({ text = "HOVER THE WEIGHT" }: { text?: string }) {
  const [hot, setHot] = useState<number | null>(null);
  return (
    <Line>
      <span className="gu-tx-stretch" onPointerLeave={() => setHot(null)}>
        {text.split("").map((c, i) => {
          const near = hot === null ? 0 : Math.max(0, 1 - Math.abs(i - hot) / 2.4);
          return (
            <span
              key={i}
              className="gu-tx-stretch-letter"
              onPointerEnter={() => setHot(i)}
              style={{ fontWeight: 500 + Math.round(near * 300), transform: `translateY(${-near * 3}px)` }}
            >
              {c === " " ? "\u00A0" : c}
            </span>
          );
        })}
      </span>
    </Line>
  );
}

/* =========================================================
   OutlineFillText
   Stroke-only text whose solid fill sweeps in from the left.
   ========================================================= */
export interface OutlineFillTextProps {
  text: string;
  color?: string;
  size?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}
export function OutlineFillText({
  text = 'Make an entrance',
  color = 'var(--goat-ink, #0f172a)',
  size,
  duration = 2.4,
  once = true,
  className = '',
}: OutlineFillTextProps) {
  return (
    <Line>
      <span
        className={`goat-outline-fill ${className}`}
        role="text"
        aria-label={text}
        style={{ fontSize: size, ['--goat-of-color' as string]: color, ['--goat-of-duration' as string]: `${duration}s` }}
      >
        <span className="goat-outline-fill-stroke" aria-hidden="true">
          {text}
        </span>
        <span className={`goat-outline-fill-solid${once ? ' is-once' : ''}`} aria-hidden="true">
          {text}
        </span>
      </span>
    </Line>
  );
}

/* =========================================================
   RollText
   Letters roll in around a 3D axis, staggered left to right.
   ========================================================= */
export interface RollTextProps {
  text: string;
  size?: number;
  stagger?: number;
  duration?: number;
  className?: string;
}
export function RollText({ text = 'Rolling into view', size, stagger = 0.05, duration = 0.7, className = '' }: RollTextProps) {
  const words = text.split(' ');
  let k = 0;
  return (
    <Line>
      <span className={`goat-roll-text ${className}`} style={{ fontSize: size }} role="text" aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} className="goat-roll-word" aria-hidden="true">
          {[...w].map((ch, ci) => {
            k += 1;
            return (
              <span key={ci} className="goat-roll-letter" style={{ animationDelay: `${(k - 1) * stagger}s`, animationDuration: `${duration}s` }}>
                {ch}
              </span>
            );
          })}
          {wi < words.length - 1 ? <span className="goat-roll-space"> </span> : null}
        </span>
      ))}
      </span>
    </Line>
  );
}

/* =========================================================
   SlideUpWords — each word rises out of its own mask
   ========================================================= */
export function SlideUpWords({
  text = "Every word arrives on its own beat",
  stagger = 70,
}: {
  text?: string;
  stagger?: number;
}) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  return (
    <Line>
      <span ref={ref} className={`gu-tx-slideup ${seen ? "is-on" : ""}`} role="text" aria-label={text}>
        {text.split(" ").map((w, i) => (
          <span key={i} className="gu-tx-slideup-mask" aria-hidden="true">
            <span className="gu-tx-slideup-word" style={{ transitionDelay: `${i * stagger}ms` }}>
              {w}
            </span>
          </span>
        ))}
      </span>
    </Line>
  );
}

/* =========================================================
   UnderlineDrawText — a marker line draws itself under the key phrase
   ========================================================= */
export function UnderlineDrawText({
  text = "Ship it",
  suffix = "before the meeting ends.",
}: {
  text?: string;
  suffix?: string;
}) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  return (
    <Line>
      <span ref={ref} className={`gu-tx-udraw ${seen ? "is-on" : ""}`}>
        <span className="gu-tx-udraw-mark">
          {text}
          <svg
            className="gu-tx-udraw-svg"
            viewBox="0 0 120 12"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M2 9 C 30 4, 60 11, 118 6" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>{" "}
        {suffix}
      </span>
    </Line>
  );
}

/* =========================================================
   StrikeThroughText — the wrong word is crossed out and replaced
   ========================================================= */
export function StrikeThroughText({
  prefix = "Documentation should feel",
  before = "complicated",
  after = "simple",
}: {
  prefix?: string;
  before?: string;
  after?: string;
}) {
  const { ref, seen } = useInViewOnce<HTMLSpanElement>();
  const [phase, setPhase] = useState(0); // 0 = idle, 1 = striking, 2 = swapped
  useEffect(() => {
    if (!seen) return;
    let t1: ReturnType<typeof setTimeout> | undefined;
    let t2: ReturnType<typeof setTimeout> | undefined;
    let t3: ReturnType<typeof setTimeout> | undefined;
    const cycle = () => {
      setPhase(1);
      t1 = setTimeout(() => setPhase(2), 900);
      t2 = setTimeout(() => setPhase(0), 3400);
      t3 = setTimeout(cycle, 4600);
    };
    cycle();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [seen]);
  return (
    <Line>
      <span ref={ref} className={`gu-tx-strike gu-tx-strike-p${phase}`}>
        {prefix}{" "}
        <span className="gu-tx-strike-box">
          <span className="gu-tx-strike-before">{before}</span>
          <span className="gu-tx-strike-after" aria-hidden="true">
            {after}
          </span>
        </span>
      </span>
    </Line>
  );
}

/* =========================================================
   ScrollFillText — words fill with colour as the reader scrolls
   ========================================================= */
export function ScrollFillText({
  text = "Scroll, and the words wake up one by one. Every section earns its colour as the reader reaches it, so long copy never sits flat on the screen.",
}: {
  text?: string;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [filled, setFilled] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = Math.min(Math.max((vh * 0.8 - r.top) / (vh * 0.45), 0), 1);
      setFilled(Math.round(p * words.length));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);
  return (
    <Line>
      <p ref={ref} className="gu-tx-scrollfill">
        {words.map((w, i) => (
          <span key={i} className={`gu-tx-scrollfill-w ${i < filled ? "is-on" : ""}`}>
            {w}{" "}
          </span>
        ))}
      </p>
    </Line>
  );
}
