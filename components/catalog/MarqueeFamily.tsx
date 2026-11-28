"use client";

/* ============================================================
   GOAT UI - Marquee Family
   Copy-paste components. CSS lives in MarqueeFamily.css.
   Infinite loops, velocity reactivity, drag, vertical tracks.
   Theme tokens only. Reduced-motion: loops hold still.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, FlashIcon, LiveStreaming01Icon, DragDropIcon, PlayIcon, PauseIcon, FootballIcon, ArrowUp01Icon, ArrowDown01Icon, Cancel01Icon, ArrowUpRight01Icon, ArrowDownRight01Icon, Globe02Icon, FavouriteIcon, MoonStarIcon, Alert02Icon, Megaphone01Icon, GoldIcon, Search01Icon, Home01Icon, WheatIcon, FuelStationIcon, Sun01Icon, BellIcon, Train01Icon, EnergyIcon, Recycle01Icon, Stethoscope02Icon, DropletIcon, CleanIcon, Ticket01Icon, SyringeIcon, DumpTruckIcon, DiplomaIcon, MilkBottleIcon, EyeIcon, GiveBloodIcon } from "@hugeicons/core-free-icons";
import "./MarqueeFamily.css";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

const mod = (n: number, m: number) => ((n % m) + m) % m;
const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const BRANDS = ["Northwind", "Acme Co", "Lumina", "Vertex", "Hexlab", "Solace", "Framely", "Ozone"];

const REVIEWS = [
  { name: "Aarav", text: "Shipped our landing in a day. The marquee alone got compliments.", stars: 5 },
  { name: "Diya", text: "Smooth on my old phone. No jank, no layout jumps.", stars: 5 },
  { name: "Rahul", text: "Copied the file, changed two tokens, done.", stars: 4 },
  { name: "Sara", text: "The pause on hover is such a thoughtful default.", stars: 5 },
  { name: "Kiran", text: "Finally marquees that respect reduced motion.", stars: 5 },
  { name: "Meera", text: "Looks hand-built. Nobody believes it was paste-and-go.", stars: 4 },
];

const TICKER = [
  { t: "Design tokens v2 shipped", time: "2m" },
  { t: "New bento grid pack live", time: "18m" },
  { t: "557 components and counting", time: "1h" },
  { t: "Glass controls leave beta", time: "3h" },
  { t: "Docs: theming guide rewritten", time: "5h" },
  { t: "Community showcase opens Friday", time: "8h" },
];

/* ------------------------------------------------------------------ */
/* 1. LogoMarquee - brand strip, pause on hover, edge fade             */
/* ------------------------------------------------------------------ */

export function LogoMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {BRANDS.map((b) => (
        <span
          key={b}
          className="mx-5 flex items-center gap-2 text-sm font-bold tracking-wide text-muted-foreground transition-colors hover:text-foreground sm:mx-7 sm:text-base"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-[11px] font-black text-primary">
            {b[0]}
          </span>
          {b}
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Trusted by">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Trusted by teams at
      </p>
      <div className="mf-fade mf-pause mf-run overflow-hidden py-2" style={{ ["--mf-dur" as never]: "26s" }}>
        <div className="mf-track-x flex w-max">
          {row("a")}
          {row("b", true)}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. VelocityMarquee - reacts to page scroll velocity                 */
/* ------------------------------------------------------------------ */

export function VelocityMarquee() {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1200, 0, 1200], [-3.2, 0, 3.2], { clamp: true });
  const [half, setHalf] = useState(1200);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setHalf(el.scrollWidth / 2 || 1200);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const x = useTransform(base, (v) => `${-mod(v, half)}px`);
  const skew = useTransform(smooth, [-1200, 1200], [-4, 4], { clamp: true });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    base.set(base.get() + (1.4 + Math.abs(factor.get()) * 2.2) * (delta / 16.7));
  });

  const words = ["Copy", "Paste", "Ship", "Theme", "Animate", "Compose", "Publish", "Repeat"];
  const content = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="mx-4 flex items-center gap-4 text-3xl font-black tracking-tight text-foreground sm:mx-6 sm:text-5xl">
          {w}
          <HugeiconsIcon icon={FlashIcon} size={26} className="text-primary" />
        </span>
      ))}
    </div>
  );

  return (
    <section className="w-full max-w-4xl select-none" aria-label="Velocity marquee">
      <div className="mf-fade overflow-hidden py-4">
        <motion.div ref={track} style={{ x, skewX: skew }} className="flex w-max will-change-transform">
          {content("a")}
          {content("b", true)}
        </motion.div>
      </div>
      <p className="text-center text-xs text-muted-foreground">Scroll the page - speed follows you.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. ReverseRowsMarquee - two rows, opposite directions               */
/* ------------------------------------------------------------------ */

export function ReverseRowsMarquee() {
  const chips = (list: typeof REVIEWS) =>
    list.map((r, i) => (
      <span
        key={r.name + i}
        className="mx-1.5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground shadow-sm"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
          {r.name[0]}
        </span>
        {r.text.length > 42 ? r.text.slice(0, 42) + "…" : r.text}
      </span>
    ));
  const half = Math.ceil(REVIEWS.length / 2);
  const rows: { list: typeof REVIEWS; rev?: boolean; dur: string }[] = [
    { list: REVIEWS.slice(0, half), dur: "30s" },
    { list: REVIEWS.slice(half), rev: true, dur: "36s" },
  ];
  return (
    <section className="w-full max-w-3xl space-y-3 select-none" aria-label="Reviews marquee">
      {rows.map((r, ri) => (
        <div key={ri} className={`mf-fade mf-pause overflow-hidden ${r.rev ? "mf-rev" : "mf-run"}`} style={{ ["--mf-dur" as never]: r.dur }}>
          <div className="mf-track-x flex w-max py-0.5">
            <div className="mf-track flex shrink-0 items-center">{chips(r.list)}</div>
            <div className="mf-track flex shrink-0 items-center" aria-hidden>{chips(r.list)}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. VerticalMarquee - two columns drifting opposite ways             */
/* ------------------------------------------------------------------ */

export function VerticalMarquee() {
  const note = (r: (typeof REVIEWS)[number], i: number) => (
    <div key={r.name + i} className="mx-auto my-1.5 w-full max-w-[230px] rounded-md border border-border bg-card p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{r.name[0]}</span>
        <span className="truncate text-xs font-semibold text-foreground">{r.name}</span>
        <span className="ml-auto flex gap-0.5 text-amber-500">
          {Array.from({ length: r.stars }).map((_, s) => (
            <HugeiconsIcon key={s} icon={StarIcon} size={10} />
          ))}
        </span>
      </div>
      <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-muted-foreground">{r.text}</p>
    </div>
  );
  const half = Math.ceil(REVIEWS.length / 2);
  const cols = [
    { list: REVIEWS.slice(0, half), dur: "24s" },
    { list: REVIEWS.slice(half), rev: true, dur: "28s" },
  ];
  return (
    <section className="w-full max-w-xl select-none" aria-label="Vertical reviews marquee">
      <div className="mf-fade-y grid h-[320px] grid-cols-2 gap-3 overflow-hidden sm:h-[380px]">
        {cols.map((c, ci) => (
          <div key={ci} className={`overflow-hidden ${c.rev ? "mf-rev" : "mf-run"}`} style={{ ["--mf-dur" as never]: c.dur }}>
            <div className="mf-track-y">
              <div>{c.list.map(note)}</div>
              <div aria-hidden>{c.list.map(note)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. DraggableMarquee - grab it, fling it, it drifts on               */
/* ------------------------------------------------------------------ */

export function DraggableMarquee() {
  const x = useMotionValue(0);
  const [half, setHalf] = useState(1);
  const [dragging, setDragging] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setHalf(el.scrollWidth / 2 || 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (dragging || reduce) return;
    x.set(x.get() - 0.9 * (delta / 16.7)); // idle drift
  });

  // keep the loop seamless: wrap the motion value into [-half, 0]
  useEffect(() => {
    const un = x.on("change", (v) => {
      if (half > 1 && (v <= -half || v > 0)) x.set(-mod(-v, half));
    });
    return un;
  }, [x, half]);

  return (
    <section className="w-full max-w-3xl select-none" aria-label="Draggable marquee">
      <div className="mf-fade overflow-hidden py-1">
        <motion.div
          ref={track}
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -half, right: 0 }}
          dragTransition={{ power: 0.3, timeConstant: 200 }}
          onDragStart={() => setDragging(true)}
          onDragEnd={() => setDragging(false)}
          className="flex w-max cursor-grab gap-3 active:cursor-grabbing"
        >
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              {REVIEWS.map((r, i) => (
                <figure
                  key={`${dup}-${i}`}
                  aria-hidden={dup === 1}
                  className="w-64 shrink-0 rounded-md border border-border bg-card p-4 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{r.name[0]}</span>
                    <span className="text-sm font-semibold text-foreground">{r.name}</span>
                    <span className="ml-auto flex gap-0.5 text-amber-500">
                      {Array.from({ length: r.stars }).map((_, s) => (
                        <HugeiconsIcon key={s} icon={StarIcon} size={11} />
                      ))}
                    </span>
                  </div>
                  <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">{r.text}</figcaption>
                </figure>
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Drag to browse - let go and it keeps drifting</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. TickerMarquee - news ticker with live badge                      */
/* ------------------------------------------------------------------ */

export function TickerMarquee() {
  const items = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {TICKER.map((it) => (
        <span key={it.t} className="flex items-center text-xs font-medium text-foreground">
          <span className="mx-4">{it.t}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">{it.time} ago</span>
          <span className="mx-4 h-1 w-1 rounded-full bg-muted-foreground/40" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="News ticker">
      <div className="flex items-stretch overflow-hidden rounded-full border border-border bg-card shadow-sm">
        <span className="flex shrink-0 items-center gap-1.5 rounded-l-full bg-primary px-3 text-[11px] font-bold text-primary-foreground sm:px-4">
          <HugeiconsIcon icon={LiveStreaming01Icon} size={13} />
          LIVE
        </span>
        <div className="mf-run mf-fade-r min-w-0 flex-1 py-2" style={{ ["--mf-dur" as never]: "24s" }}>
          <div className="mf-track-x flex w-max">
            {items()}
            {items(true)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. ImageMarquee - photo strip with hover captions                   */
/* ------------------------------------------------------------------ */

export function ImageMarquee() {
  const seeds = ["goat-lake", "goat-dunes", "goat-forest", "goat-coast", "goat-valley", "goat-peak", "goat-tokyo", "goat-cafe"];
  const strip = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 gap-3 pr-3">
      {seeds.map((s) => (
        <figure key={s} className="group relative w-44 shrink-0 overflow-hidden rounded-md border border-border sm:w-52">
          <img src={img(s, 360, 240)} alt="" draggable={false} loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-6 text-[11px] font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {s.replace("goat-", "")}
          </figcaption>
        </figure>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Image marquee">
      <div className="mf-fade mf-pause mf-run overflow-hidden" style={{ ["--mf-dur" as never]: "32s" }}>
        <div className="mf-track-x flex w-max">
          {strip()}
          {strip(true)}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. StepsMarquee - process steps flowing past                        */
/* ------------------------------------------------------------------ */

const STEPS = ["Pick a component", "Copy the code", "Drop it in", "Theme it", "Ship it"];

export function StepsMarquee() {
  const items = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {STEPS.map((s, i) => (
        <span key={s} className="flex items-center gap-2.5 px-5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-[11px] font-bold text-primary">
            {i + 1}
          </span>
          <span className="text-sm font-semibold text-foreground">{s}</span>
          <HugeiconsIcon icon={DragDropIcon} size={12} className="ml-3 text-muted-foreground/40" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Steps marquee">
      <div className="mf-fade mf-run overflow-hidden rounded-full border border-border bg-card py-2.5 shadow-sm" style={{ ["--mf-dur" as never]: "20s" }}>
        <div className="mf-track-x flex w-max">
          {items()}
          {items(true)}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 9. PerspectiveMarquee - quote rows leaning back in 3D               */
/* ------------------------------------------------------------------ */
export function PerspectiveMarquee() {
  const chip = (r: (typeof REVIEWS)[number]) => (
    <span key={r.name} className="flex max-w-[260px] shrink-0 items-center gap-2 rounded-md border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground shadow-sm">
      <HugeiconsIcon icon={StarIcon} size={13} className="shrink-0 text-primary" />
      <span className="truncate">{r.text}</span>
    </span>
  );
  const row = (key: string, hidden: boolean, list: typeof REVIEWS) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center gap-3 pr-3">{list.map(chip)}</div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Perspective marquee">
      <div className="mf-lean overflow-hidden rounded-md border border-border bg-background py-6">
        <div className="mf-lean-inner flex flex-col gap-3">
          <div className="mf-run mf-pause flex w-max" style={{ "--mf-dur": "32s" } as React.CSSProperties}>{row("a1", false, REVIEWS.slice(0, 3))}{row("b1", true, REVIEWS.slice(0, 3))}</div>
          <div className="mf-run mf-rev mf-pause flex w-max" style={{ "--mf-dur": "38s" } as React.CSSProperties}>{row("a2", false, REVIEWS.slice(3))}{row("b2", true, REVIEWS.slice(3))}</div>
        </div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">A wall of quotes, leaning back. Hover to pause.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. SpeedMarquee - brand strip with playback controls               */
/* ------------------------------------------------------------------ */
export function SpeedMarquee() {
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(true);
  const pill = (b: string) => (
    <span key={b} className="mx-1.5 flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-bold text-foreground shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-primary/10 text-[10px] font-black text-primary">{b[0]}</span>
      {b}
    </span>
  );
  const row = (key: string, hidden: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">{BRANDS.map(pill)}</div>
  );
  return (
    <section className="flex w-full max-w-2xl select-none flex-col items-center gap-3" aria-label="Speed marquee">
      <div
        className={`mf-fade w-full overflow-hidden rounded-md border border-border bg-background py-3 ${playing ? "mf-run" : "mf-run mf-hold"}`}
        style={{ "--mf-dur": `${26 / speed}s` } as React.CSSProperties}
      >
        <div className="flex w-max">{row("a", false)}{row("b", true)}</div>
      </div>
      <div className="flex items-center gap-2">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => { setSpeed(n); setPlaying(true); }}
            aria-pressed={speed === n && playing}
            className={`h-7 rounded-md border px-2.5 text-xs font-bold transition-colors ${speed === n && playing ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
          >
            {n}x
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-muted"
        >
          <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={13} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. OutlineTextMarquee - hollow display type, one filled word       */
/* ------------------------------------------------------------------ */
export function OutlineTextMarquee() {
  const WORDS_A = ["Copy", "Paste", "Ship", "Theme"];
  const WORDS_B = ["Tokens", "Springs", "Compose", "Repeat"];
  const line = (key: string, hidden: boolean, words: string[], filled: number) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w} className={`mx-5 text-5xl font-black uppercase tracking-tight sm:mx-8 sm:text-7xl ${i === filled ? "text-primary" : "mf-outline"}`}>{w}</span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-4xl select-none" aria-label="Outline text marquee">
      <div className="overflow-hidden rounded-md border border-border bg-background py-6">
        <div className="mf-run flex w-max" style={{ "--mf-dur": "30s" } as React.CSSProperties}>{line("a", false, WORDS_A, 2)}{line("b", true, WORDS_A, 2)}</div>
        <div className="mf-run mf-rev mt-2 flex w-max" style={{ "--mf-dur": "34s" } as React.CSSProperties}>{line("c", false, WORDS_B, 1)}{line("d", true, WORDS_B, 1)}</div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v12 SkewVelocityMarquee - track skews with scroll velocity           */
/* ------------------------------------------------------------------ */
export function SkewVelocityMarquee() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { stiffness: 90, damping: 28, mass: 0.6 });
  const skewX = useTransform(smooth, [-1400, 1400], [-9, 9]);
  const words = ["Copy", "Paste", "Theme", "Ship", "Remix", "Repeat"];
  const row = (key: string, hidden: boolean) => (
    <div key={key} aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="mx-5 flex items-center gap-5 text-3xl font-black tracking-tight text-foreground sm:mx-7 sm:text-5xl">
          {w}
          <HugeiconsIcon icon={FlashIcon} size={26} className="text-primary" />
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Velocity skew marquee">
      <div className="mf-fade overflow-hidden py-3">
        <motion.div style={reduce ? undefined : { skewX }} className="will-change-transform">
          <div className="mf-track-x mf-run flex w-max" style={{ ["--mf-dur" as never]: "24s" }}>
            {row("a", false)}
            {row("b", true)}
          </div>
        </motion.div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Scroll the page - the track leans into your speed.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v13 RevealMarquee - rows blur/fade in staggered on first view        */
/* ------------------------------------------------------------------ */
const REVEAL_ROWS = [
  ["Hand-tuned springs", "Copied in one click", "No CSS fights"],
  ["Reads my theme", "Dark mode just works", "Zero config"],
  ["Ships weekly", "605 and counting", "Made for makers"],
];
export function RevealMarquee() {
  const reduce = useReducedMotion();
  return (
    <section className="w-full max-w-3xl space-y-3 select-none" aria-label="Reveal marquee">
      {REVEAL_ROWS.map((list, ri) => (
        <motion.div
          key={ri}
          initial={reduce ? false : { opacity: 0, y: 26, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ type: "spring", stiffness: 160, damping: 22, delay: reduce ? 0 : ri * 0.14 }}
          className="mf-fade overflow-hidden rounded-md border border-border bg-card py-2.5"
        >
          <div className={"mf-track-x flex w-max " + (ri % 2 ? "mf-rev" : "mf-run")} style={{ ["--mf-dur" as never]: (24 + ri * 5) + "s" }}>
            {[0, 1].map((k) => (
              <div key={k} aria-hidden={k === 1} className="flex shrink-0 items-center">
                {list.map((c) => (
                  <span key={c} className="mx-2 inline-flex items-center gap-2 rounded-md border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground">
                    <HugeiconsIcon icon={StarIcon} size={13} className="text-primary" />
                    {c}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      ))}
      <p className="text-center text-xs text-muted-foreground">Rows sharpen as they enter the viewport, then keep drifting.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v14 CircularTextBadge - rotating ring of text around a centre icon   */
/* ------------------------------------------------------------------ */
export function CircularTextBadge() {
  const reduce = useReducedMotion();
  return (
    <section className="flex w-full max-w-3xl select-none flex-col items-center" aria-label="Circular text badge">
      <div className="mf-circ relative h-44 w-44 sm:h-52 sm:w-52">
        <svg viewBox="0 0 100 100" className={"h-full w-full " + (reduce ? "" : "mf-circ-spin")} aria-hidden="true">
          <defs>
            <path id="mf-circ-path" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
          </defs>
          <text className="fill-foreground text-[8px] font-bold tracking-[0.14em]">
            <textPath href="#mf-circ-path" textLength="236" lengthAdjust="spacingAndGlyphs">
              COPY · PASTE · THEME · SHIP · REPEAT ·
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-16 sm:w-16">
            <HugeiconsIcon icon={FlashIcon} size={26} />
          </span>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">A badge that never stops turning. Hover to pause.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v15 FocusMarquee - items swell as they cross the centre             */
/* ------------------------------------------------------------------ */
const FOCUS_WORDS = ["Galleries", "Carousels", "Marquees", "Bento grids", "Lightboxes", "Decks", "Masonry", "Sliders"];

export function FocusMarquee() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const x = useMotionValue(0);
  const half = useRef(0);
  useAnimationFrame((_t, delta) => {
    if (reduce) return;
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    if (!half.current) half.current = track.scrollWidth / 2;
    let nx = x.get() - delta * 0.045;
    if (nx <= -half.current) nx += half.current;
    x.set(nx);
    const wr = wrap.getBoundingClientRect();
    const wc = wr.left + wr.width / 2;
    itemRefs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - wc);
      const k = Math.max(0, 1 - d / 200);
      el.style.transform = `scale(${1 + k * 0.35})`;
      el.style.opacity = `${0.45 + k * 0.55}`;
    });
  });
  const items = [...FOCUS_WORDS, ...FOCUS_WORDS];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Focus marquee">
      <div ref={wrapRef} className="mf-fade relative overflow-hidden py-6">
        <motion.div ref={trackRef} className="flex w-max items-center gap-6" style={{ x }}>
          {items.map((w, i) => (
            <span
              key={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="whitespace-nowrap rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm will-change-transform"
            >
              {w}
            </span>
          ))}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Words swell as they pass the centre.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v16 WaveMarquee - pills bob on a sine wave as they travel           */
/* ------------------------------------------------------------------ */
export function WaveMarquee() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const x = useMotionValue(0);
  const half = useRef(0);
  const phase = useRef(0);
  useAnimationFrame((_t, delta) => {
    if (reduce) return;
    const track = trackRef.current;
    if (!track) return;
    if (!half.current) half.current = track.scrollWidth / 2;
    let nx = x.get() - delta * 0.05;
    if (nx <= -half.current) nx += half.current;
    x.set(nx);
    phase.current += delta * 0.004;
    itemRefs.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.transform = `translateY(${Math.sin(r.left / 70 + phase.current) * 9}px)`;
    });
  });
  const items = [...BRANDS, ...BRANDS];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Wave marquee">
      <div ref={wrapRef} className="mf-fade relative overflow-hidden py-7">
        <motion.div ref={trackRef} className="flex w-max items-center gap-5" style={{ x }}>
          {items.map((b, i) => (
            <span
              key={i}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="whitespace-nowrap rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-sm will-change-transform"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">The strip rides a slow sine wave.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v17 ScrollFlipMarquee - direction + speed follow page scroll        */
/* ------------------------------------------------------------------ */
export function ScrollFlipMarquee() {
  const reduce = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 300 });
  const boost = useTransform(smooth, [-1500, 0, 1500], [-7, 0, 7], { clamp: true });
  const [half, setHalf] = useState(1200);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setHalf(el.scrollWidth / 2 || 1200);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const x = useTransform(base, (v) => `${-mod(v, half)}px`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    base.set(base.get() + (1.2 + boost.get()) * (delta / 16.7));
  });

  const pill = (b: string) => (
    <span key={b} className="mx-1.5 flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-bold text-foreground shadow-sm">
      <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-primary/10 text-[10px] font-black text-primary">{b[0]}</span>
      {b}
    </span>
  );
  const row = (key: string, hidden: boolean) => (
    <div key={key} aria-hidden={hidden} className="flex shrink-0 items-center">{BRANDS.map(pill)}</div>
  );
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Scroll direction marquee">
      <div className="mf-fade relative overflow-hidden py-4">
        <motion.div ref={track} className="flex w-max items-center" style={{ x }}>
          {row("a", false)}
          {row("b", true)}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Scroll down to speed it up - scroll up to run it backwards.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v18 LiveFeedMarquee - fresh events push in at the top with a spring */
/* ------------------------------------------------------------------ */
export function LiveFeedMarquee() {
  const reduce = useReducedMotion();
  const [feed, setFeed] = useState(() => TICKER.slice(0, 4).map((e, i) => ({ ...e, key: i })));
  const next = useRef(4);
  const counter = useRef(4);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setFeed((f) => {
        const item = { ...TICKER[next.current % TICKER.length], key: counter.current };
        next.current += 1;
        counter.current += 1;
        return [item, ...f].slice(0, 4);
      });
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section className="w-full max-w-md select-none" aria-label="Live feed marquee">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className={`absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 ${reduce ? "" : "animate-ping"}`} />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Live updates</p>
      </div>
      <div className="mt-2 flex flex-col gap-2 overflow-hidden" aria-live="polite">
        <AnimatePresence initial={false}>
          {feed.map((e) => (
            <motion.div
              key={e.key}
              layout
              initial={reduce ? false : { opacity: 0, y: -26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="flex items-center justify-between gap-3 rounded-md border border-border bg-card px-3.5 py-2.5 shadow-sm"
            >
              <span className="flex items-center gap-2.5 text-xs font-semibold text-foreground">
                <HugeiconsIcon icon={LiveStreaming01Icon} size={15} className="shrink-0 text-primary" />
                {e.t}
              </span>
              <span className="shrink-0 text-[10px] text-muted-foreground">{e.time} ago</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">New events spring in at the top and push the rest down.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 19. LogoFlipWall - one column flips to the next logo per tick       */
/* ------------------------------------------------------------------ */
export function LogoFlipWall() {
  const reduce = useReducedMotion();
  const COLS = 4;
  const [counts, setCounts] = useState<number[]>(() => [0, 1, 2, 3]);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setCounts((c) => {
        const next = [...c];
        const min = Math.min(...c);
        const col = c.findIndex((v) => v === min);
        next[col] = min + 1;
        return next;
      });
    }, 1400);
    return () => clearInterval(id);
  }, [reduce]);
  const flip = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 380, damping: 28 };
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Logo flip wall">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        One wall, one pool of brands, one flip at a time
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {counts.map((n, c) => {
          const brand = BRANDS[mod(n + c * 2, BRANDS.length)];
          return (
            <div key={c} className="relative h-14 sm:h-16" style={{ perspective: 500 }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={brand}
                  initial={{ rotateX: -90, opacity: 0 }}
                  animate={{ rotateX: 0, opacity: 1 }}
                  exit={{ rotateX: 90, opacity: 0 }}
                  transition={flip}
                  className="absolute inset-0 flex items-center justify-center gap-2 rounded-md border border-border bg-card shadow-sm opacity-75 transition-opacity hover:opacity-100"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-muted text-[11px] font-black text-primary">
                    {brand[0]}
                  </span>
                  <span className="text-xs font-bold tracking-wide text-foreground sm:text-sm">{brand}</span>
                </motion.div>
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        A single clock advances exactly one column per tick, so two tiles never swap at once.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 20. DiagonalImageMarquee - tilted band, two opposite photo rows     */
/* ------------------------------------------------------------------ */
export function DiagonalImageMarquee() {
  const seeds = ["goat-lake", "goat-dunes", "goat-forest", "goat-coast", "goat-valley", "goat-peak"];
  const row = (key: string, hidden: boolean, offset: number) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {seeds.map((sd, i) => (
        <img
          key={sd + i}
          src={img(seeds[(i + offset) % seeds.length], 220, 150)}
          alt=""
          className="mx-1.5 h-16 w-24 rounded-md border border-border object-cover sm:h-20 sm:w-32"
          draggable={false}
        />
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Diagonal photo marquee">
      <div className="overflow-hidden rounded-md border border-border bg-card py-7 shadow-sm sm:py-9">
        <div className="-rotate-3 space-y-3 sm:-rotate-6">
          <div className="mf-run mf-pause flex w-max" style={{ ["--mf-dur" as never]: "30s" }}>
            {row("a", false, 0)}
            {row("b", true, 0)}
          </div>
          <div className="mf-run mf-rev mf-pause flex w-max" style={{ ["--mf-dur" as never]: "38s" }}>
            {row("c", false, 3)}
            {row("d", true, 3)}
          </div>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        A tilted band of shots drifting in opposite directions. Hover to hold a row.
      </p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 21. StatTickerMarquee - stat tiles looping; values count up in view */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: 48210, label: "Active users", delta: "+12.4%" },
  { value: 99.98, label: "Uptime %", delta: "+0.02" },
  { value: 32, label: "Countries", delta: "+3" },
  { value: 12480, label: "Reviews", delta: "+640" },
  { value: 4.9, label: "Avg rating", delta: "+0.1" },
  { value: 214, label: "Deploys / day", delta: "+18" },
];

function fmtStat(n: number, v: number) {
  return n % 1 !== 0 ? v.toFixed(2).replace(/\.?0+$/, "") : Math.round(v).toLocaleString("en-US");
}

function StatTile({ s, run, hidden }: { s: (typeof STATS)[number]; run: boolean; hidden?: boolean }) {
  const [shown, setShown] = useState(run ? 0 : s.value);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  useEffect(() => {
    if (!run || !inView) return;
    if (reduce) {
      setShown(s.value);
      return;
    }
    const c = animate(0, s.value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(v),
    });
    return () => c.stop();
  }, [run, inView, reduce, s.value]);
  return (
    <span
      ref={ref}
      aria-hidden={hidden}
      className="mx-2 flex w-36 shrink-0 flex-col gap-0.5 rounded-md border border-border bg-card px-4 py-3 shadow-sm"
    >
      <span className="text-xl font-bold tabular-nums text-foreground">{fmtStat(s.value, shown)}</span>
      <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">{s.label}</span>
      <span className="text-[10px] font-semibold tabular-nums text-primary">{s.delta}</span>
    </span>
  );
}

export function StatTickerMarquee() {
  const row = (run: boolean, hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch py-1">
      {STATS.map((s) => (
        <StatTile key={s.label} s={s} run={run} hidden={hidden} />
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Key numbers">
      <div className="mf-run mf-pause mf-fade overflow-hidden rounded-md border border-border bg-muted/40 py-2" style={{ ["--mf-dur" as never]: "30s" }}>
        <div className="mf-track-x flex w-max">
          {row(true)}
          {row(false, true)}
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Live numbers, counting up as they scroll into view. Hover to hold.
      </p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 22. TestimonialCardsMarquee - two rows of review cards drifting    */
/* opposite ways; hover holds a row                                   */
/* ------------------------------------------------------------------ */

function ReviewCard({ r }: { r: (typeof REVIEWS)[number] }) {
  return (
    <figure className="mx-2 flex w-60 shrink-0 flex-col gap-2 rounded-md border border-border bg-card p-3.5 shadow-sm">
      <span className="flex gap-0.5" aria-label={`${r.stars} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <HugeiconsIcon
            key={i}
            icon={StarIcon}
            size={11}
            className={i < r.stars ? "fill-primary text-primary" : "text-muted-foreground/30"}
          />
        ))}
      </span>
      <blockquote className="m-0 line-clamp-2 text-[11px] leading-snug text-foreground">{r.text}</blockquote>
      <figcaption className="text-[10px] font-semibold text-muted-foreground">{r.name}</figcaption>
    </figure>
  );
}

export function TestimonialCardsMarquee() {
  const rowA = REVIEWS.slice(0, 3);
  const rowB = REVIEWS.slice(3);
  const row = (items: typeof REVIEWS, hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch py-1.5">
      {items.map((r) => (
        <ReviewCard key={r.name} r={r} />
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Customer reviews">
      <div className="space-y-1 overflow-hidden rounded-md border border-border bg-muted/40 py-1">
        <div className="mf-run mf-pause mf-fade" style={{ ["--mf-dur" as never]: "26s" }}>
          <div className="mf-track-x flex w-max">
            {row(rowA)}
            {row(rowA, true)}
          </div>
        </div>
        <div className="mf-rev mf-pause mf-fade" style={{ ["--mf-dur" as never]: "30s" }}>
          <div className="mf-track-x flex w-max">
            {row(rowB)}
            {row(rowB, true)}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 23. ScoreTickerMarquee - live match scores drifting by; hover hold */
/* ------------------------------------------------------------------ */

const MATCHES = [
  { league: "Premier League", home: "ARS", away: "CHE", hs: 2, as: 1, status: "LIVE 67'", live: true },
  { league: "Premier League", home: "LIV", away: "MCI", hs: 0, as: 0, status: "HT", live: true },
  { league: "La Liga", home: "RMA", away: "BAR", hs: 3, as: 2, status: "FT", live: false },
  { league: "Serie A", home: "INT", away: "JUV", hs: 1, as: 1, status: "LIVE 54'", live: true },
  { league: "Bundesliga", home: "BAY", away: "BVB", hs: 4, as: 0, status: "FT", live: false },
  { league: "ISL", home: "KBFC", away: "MUM", hs: 1, as: 0, status: "LIVE 23'", live: true },
];

function MatchCard({ m }: { m: (typeof MATCHES)[number] }) {
  return (
    <figure className="mx-2 flex w-44 shrink-0 flex-col gap-1.5 rounded-md border border-border bg-card px-3 py-2.5 shadow-sm">
      <span className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1 text-[9px] font-medium uppercase tracking-wide text-muted-foreground">
          <HugeiconsIcon icon={FootballIcon} size={10} className="shrink-0" />
          <span className="truncate">{m.league}</span>
        </span>
        <span className={`flex shrink-0 items-center gap-1 text-[9px] font-bold ${m.live ? "text-primary" : "text-muted-foreground"}`}>
          {m.live && <span className="h-1 w-1 animate-pulse rounded-full bg-primary" />}
          {m.status}
        </span>
      </span>
      <span className="flex items-center justify-between text-xs font-semibold text-foreground">
        <span>{m.home}</span>
        <span className="tabular-nums">{m.hs} - {m.as}</span>
        <span>{m.away}</span>
      </span>
    </figure>
  );
}

export function ScoreTickerMarquee() {
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch py-1.5">
      {MATCHES.map((m) => (
        <MatchCard key={m.home + m.away} m={m} />
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Live scores">
      <div className="mf-run mf-pause mf-fade overflow-hidden rounded-md border border-border bg-muted/40 py-1" style={{ ["--mf-dur" as never]: "34s" }}>
        <div className="mf-track-x flex w-max">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 24. AnnouncementRotator - slim bar cycling announcements with a    */
/* vertical spring flip; step manually, pause on hover, dismiss       */
/* ------------------------------------------------------------------ */

const NOTES = [
  "Component 672 shipped: WeatherBento joins the bento family",
  "Theming guide rewritten with token recipes",
  "Office hours Friday: bring your gnarliest layout",
  "New: every carousel now ships reduced-motion fallbacks",
];

export function AnnouncementRotator() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (paused || hidden) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % NOTES.length), 4000);
    return () => clearInterval(id);
  }, [paused, hidden]);
  if (hidden) return null;
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Announcements">
      <div
        className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-3 pr-1.5 shadow-sm"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <HugeiconsIcon icon={FlashIcon} size={13} className="shrink-0 text-primary" />
        <div className="relative h-5 min-w-0 flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={index}
              initial={reduce ? { opacity: 0 } : { y: 14, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: -14, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute inset-0 block truncate text-[11px] font-medium leading-5 text-foreground"
            >
              {NOTES[index]}
            </motion.span>
          </AnimatePresence>
        </div>
        <button type="button" aria-label="Previous announcement" onClick={() => setIndex((i) => (i - 1 + NOTES.length) % NOTES.length)} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HugeiconsIcon icon={ArrowUp01Icon} size={13} strokeWidth={2} />
        </button>
        <button type="button" aria-label="Next announcement" onClick={() => setIndex((i) => (i + 1) % NOTES.length)} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HugeiconsIcon icon={ArrowDown01Icon} size={13} strokeWidth={2} />
        </button>
        <button type="button" aria-label="Dismiss announcements" onClick={() => setHidden(true)} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 25. CryptoTickerMarquee - coin prices with up/down change chips    */
/* ------------------------------------------------------------------ */

const COINS = [
  { sym: "BTC", name: "Bitcoin", price: "97,410", chg: 2.3 },
  { sym: "ETH", name: "Ethereum", price: "3,884", chg: 1.1 },
  { sym: "SOL", name: "Solana", price: "212.40", chg: -0.8 },
  { sym: "ADA", name: "Cardano", price: "1.06", chg: 3.2 },
  { sym: "DOT", name: "Polkadot", price: "8.92", chg: -1.4 },
  { sym: "LINK", name: "Chainlink", price: "22.18", chg: 0.6 },
];

function CoinChip({ c }: { c: (typeof COINS)[number] }) {
  const up = c.chg >= 0;
  return (
    <span className="mx-2 flex shrink-0 items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[9px] font-bold text-primary">{c.sym}</span>
      <span className="flex flex-col">
        <span className="text-[9px] font-medium text-muted-foreground">{c.name}</span>
        <span className="text-xs font-bold tabular-nums text-foreground">${c.price}</span>
      </span>
      <span className={`flex items-center gap-0.5 text-[10px] font-bold tabular-nums ${up ? "text-primary" : "text-destructive"}`}>
        <HugeiconsIcon icon={up ? ArrowUpRight01Icon : ArrowDownRight01Icon} size={11} strokeWidth={2.4} />
        {up ? "+" : ""}{c.chg}%
      </span>
    </span>
  );
}

export function CryptoTickerMarquee() {
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch py-1.5">
      {COINS.map((c) => (
        <CoinChip key={c.sym} c={c} />
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Market ticker">
      <div className="mf-run mf-pause mf-fade overflow-hidden rounded-md border border-border bg-muted/40 py-1" style={{ ["--mf-dur" as never]: "30s" }}>
        <div className="mf-track-x flex w-max">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 26. ShortcutsMarquee - keyboard shortcut chips with kbd styling    */
/* ------------------------------------------------------------------ */

const SHORTCUTS = [
  { keys: ["Cmd", "K"], action: "Search components" },
  { keys: ["Cmd", "C"], action: "Copy source" },
  { keys: ["Cmd", "Shift", "T"], action: "Toggle theme" },
  { keys: ["G", "H"], action: "Go home" },
  { keys: ["Cmd", "P"], action: "Command palette" },
  { keys: ["?"], action: "All shortcuts" },
];

function Kbd({ k }: { k: string }) {
  return (
    <kbd className="flex h-5 min-w-5 items-center justify-center rounded-[4px] border border-border bg-muted px-1 text-[9px] font-bold text-foreground shadow-[0_1px_0_hsl(var(--border))]">
      {k}
    </kbd>
  );
}

export function ShortcutsMarquee() {
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="mf-track flex shrink-0 items-center py-1.5">
      {SHORTCUTS.map((s) => (
        <span key={s.action} className="mx-2 flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 shadow-sm">
          <span className="flex items-center gap-0.5">
            {s.keys.map((k) => (
              <Kbd key={k} k={k} />
            ))}
          </span>
          <span className="text-[11px] font-medium text-foreground">{s.action}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Keyboard shortcuts">
      <div className="mf-run mf-pause mf-fade overflow-hidden rounded-md border border-border bg-muted/40 py-1" style={{ ["--mf-dur" as never]: "26s" }}>
        <div className="mf-track-x flex w-max">
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 27. WorldClockMarquee - live city times on a drifting track         */
/* ------------------------------------------------------------------ */

const CITIES = [
  { city: "Bengaluru", tz: "Asia/Calcutta" },
  { city: "London", tz: "Europe/London" },
  { city: "New York", tz: "America/New_York" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "Singapore", tz: "Asia/Singapore" },
  { city: "Tokyo", tz: "Asia/Tokyo" },
  { city: "Berlin", tz: "Europe/Berlin" },
  { city: "San Francisco", tz: "America/Los_Angeles" },
  { city: "Sydney", tz: "Australia/Sydney" },
  { city: "Auckland", tz: "Pacific/Auckland" },
];

function cityTime(tz: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: tz,
    timeZoneName: "short",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("hour")}:${get("minute")} ${get("timeZoneName")}`;
}

export function WorldClockMarquee() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {CITIES.map((c) => (
        <span
          key={c.city}
          className="mx-2 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Globe02Icon} size={12} className="text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.city}</span>
          <span className="text-[11px] font-medium tabular-nums text-muted-foreground">{cityTime(c.tz, now)}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="World clock marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Live times · hover to hold the track</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 28. JobCardsMarquee - open roles drifting on the track              */
/* ------------------------------------------------------------------ */

const ROLES = [
  { role: "Product Designer", co: "Northwind", loc: "Remote, IST", fresh: true },
  { role: "Frontend Engineer", co: "Vertex", loc: "Bengaluru", fresh: true },
  { role: "Motion Designer", co: "Lumina", loc: "Remote", fresh: false },
  { role: "Design Engineer", co: "Framely", loc: "Hyderabad", fresh: true },
  { role: "Content Writer", co: "Solace", loc: "Kochi", fresh: false },
  { role: "Backend Engineer", co: "Hexlab", loc: "Remote, IST", fresh: false },
  { role: "QA Engineer", co: "Ozone", loc: "Chennai", fresh: true },
  { role: "Data Analyst", co: "Acme Co", loc: "Mumbai", fresh: false },
];

export function JobCardsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch">
      {ROLES.map((r) => (
        <span
          key={r.role + r.co}
          className="mx-2 flex w-52 shrink-0 flex-col rounded-md border border-border bg-card p-3 shadow-sm sm:mx-2.5"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-bold text-foreground">{r.role}</span>
            {r.fresh && <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">New</span>}
          </span>
          <span className="mt-1 text-[11px] text-muted-foreground">{r.co} · {r.loc}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Open roles marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">{ROLES.length} open roles · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 29. CafeMenuMarquee - menu items with dotted leaders and prices     */
/* ------------------------------------------------------------------ */

const MENU_ITEMS = [
  { name: "Filter coffee", price: "\u20B960" },
  { name: "Masala dosa", price: "\u20B9120" },
  { name: "Idli vada", price: "\u20B980" },
  { name: "Chikoo shake", price: "\u20B9140" },
  { name: "Ghee roast", price: "\u20B9150" },
  { name: "Curd rice", price: "\u20B9110" },
  { name: "Badam milk", price: "\u20B990" },
  { name: "Mysore bonda", price: "\u20B970" },
];

export function CafeMenuMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {MENU_ITEMS.map((m) => (
        <span
          key={m.name}
          className="mx-2 flex items-baseline gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 shadow-sm sm:mx-2.5"
        >
          <span className="text-xs font-semibold text-foreground">{m.name}</span>
          <span className="w-5 border-b border-dotted border-border" aria-hidden="true" />
          <span className="text-[11px] font-bold tabular-nums text-primary">{m.price}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Cafe menu marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Served till 9 PM · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 30. DonationTickerMarquee - latest supporters drifting by           */
/* ------------------------------------------------------------------ */

const DONORS = [
  { name: "Asha", amt: "\u20B9500", ago: "2m" },
  { name: "Vikram", amt: "\u20B92,000", ago: "6m" },
  { name: "Fatima", amt: "\u20B9250", ago: "11m" },
  { name: "Joseph", amt: "\u20B91,000", ago: "18m" },
  { name: "Meena", amt: "\u20B9750", ago: "24m" },
  { name: "Arjun", amt: "\u20B95,000", ago: "31m" },
  { name: "Sana", amt: "\u20B9300", ago: "40m" },
  { name: "Deepa", amt: "\u20B91,500", ago: "52m" },
];

export function DonationTickerMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {DONORS.map((d) => (
        <span
          key={d.name}
          className="mx-2 flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-2 pr-3 shadow-sm sm:mx-2.5"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FavouriteIcon} size={11} />
          </span>
          <span className="text-xs font-semibold text-foreground">{d.name}</span>
          <span className="text-[11px] font-bold tabular-nums text-primary">{d.amt}</span>
          <span className="text-[10px] text-muted-foreground">{d.ago}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Latest supporters marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Kudremukh trail fund · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 31. WordOfDayMarquee - dictionary cards drifting by                 */
/* ------------------------------------------------------------------ */

const WORDS = [
  { word: "serein", pos: "noun", gloss: "fine rain falling from a clear sky" },
  { word: "petrichor", pos: "noun", gloss: "the smell of earth after rain" },
  { word: "sonder", pos: "noun", gloss: "realising every passerby has a full life" },
  { word: "halcyon", pos: "adj.", gloss: "calm, golden, peacefully past" },
  { word: "mellifluous", pos: "adj.", gloss: "sweet-sounding, flowing like honey" },
  { word: "limerence", pos: "noun", gloss: "the dizzy early days of a crush" },
  { word: "ephemeral", pos: "adj.", gloss: "lasting a very short time" },
];

export function WordOfDayMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-stretch">
      {WORDS.map((w) => (
        <span
          key={w.word}
          className="mx-2 flex w-56 shrink-0 flex-col rounded-md border border-border bg-card p-3 shadow-sm sm:mx-2.5"
        >
          <span className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-foreground">{w.word}</span>
            <span className="font-mono text-[9px] italic text-primary">{w.pos}</span>
          </span>
          <span className="mt-1 text-[11px] leading-snug text-muted-foreground">{w.gloss}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Word of the day marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Seven words for the week · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 32. ArrivalsBoardMarquee - station arrivals drifting by             */
/* ------------------------------------------------------------------ */

const ARRIVALS = [
  { no: "12627", from: "KSR Bengaluru", time: "11:40", status: "On time" },
  { no: "16345", from: "Mangaluru Jn", time: "11:52", status: "12m late" },
  { no: "22685", from: "Mysuru Jn", time: "12:05", status: "On time" },
  { no: "16526", from: "Kannur", time: "12:18", status: "On time" },
  { no: "12678", from: "Ernakulam Jn", time: "12:31", status: "4m late" },
  { no: "16575", from: "Yeshvantpur", time: "12:44", status: "On time" },
];

export function ArrivalsBoardMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {ARRIVALS.map((a) => (
        <span
          key={a.no}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <span className="font-mono text-[10px] font-bold text-primary">#{a.no}</span>
          <span className="text-xs font-semibold text-foreground">{a.from}</span>
          <span className="text-[11px] tabular-nums text-muted-foreground">{a.time}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${a.status === "On time" ? "bg-primary/10 text-primary" : "bg-accent text-foreground"}`}>{a.status}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Station arrivals marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Kochuveli arrivals · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 33. MandiPricesMarquee - mandi crop prices drifting by              */
/* ------------------------------------------------------------------ */

const MANDI = [
  { crop: "Tomato", market: "Kolar", price: "\u20B91,850", up: true },
  { crop: "Onion", market: "Lasalgaon", price: "\u20B92,400", up: false },
  { crop: "Paddy", market: "Raichur", price: "\u20B92,183", up: true },
  { crop: "Tur dal", market: "Kalaburagi", price: "\u20B99,700", up: false },
  { crop: "Ragi", market: "Tumakuru", price: "\u20B93,560", up: true },
  { crop: "Coconut", market: "Tiptur", price: "\u20B912,400", up: true },
];

export function MandiPricesMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {MANDI.map((m) => (
        <span
          key={m.crop}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <span className="text-xs font-semibold text-foreground">{m.crop}</span>
          <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{m.market}</span>
          <span className="text-[11px] font-bold tabular-nums text-foreground">{m.price}</span>
          <span className={`flex items-center gap-0.5 rounded-full px-1.5 py-px text-[9px] font-bold ${m.up ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
            <HugeiconsIcon icon={m.up ? ArrowUp01Icon : ArrowDown01Icon} size={10} />
            {m.up ? "up" : "down"}
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Mandi prices marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Modal prices, per quintal · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 34. FestivalDatesMarquee - upcoming festival dates drifting by      */
/* ------------------------------------------------------------------ */

const FESTIVALS = [
  { name: "Makar Sankranti", date: "14 Jan", where: "All India" },
  { name: "Pongal", date: "14 Jan", where: "Tamil Nadu" },
  { name: "Vasant Panchami", date: "23 Jan", where: "North India" },
  { name: "Ratha Saptami", date: "25 Jan", where: "South India" },
  { name: "Maha Shivaratri", date: "15 Feb", where: "All India" },
  { name: "Holi", date: "4 Mar", where: "North India" },
  { name: "Ugadi", date: "19 Mar", where: "Karnataka, Andhra" },
];

export function FestivalDatesMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {FESTIVALS.map((f) => (
        <span
          key={f.name}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={MoonStarIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{f.name}</span>
          <span className="text-[11px] font-bold tabular-nums text-primary">{f.date}</span>
          <span className="text-[10px] text-muted-foreground">{f.where}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Festival dates marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Upcoming festival dates · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 35. DistrictAlertsMarquee - weather alerts drifting by              */
/* ------------------------------------------------------------------ */

const ALERTS = [
  { district: "Kodagu", level: "Heavy rain", advice: "Avoid ghat roads after dark", tone: "warn" },
  { district: "Udupi", level: "Rough sea", advice: "Fishing boats stay ashore", tone: "warn" },
  { district: "Kalaburagi", level: "Heat wave", advice: "No outdoor work 12 to 3", tone: "hot" },
  { district: "Wayanad", level: "Landslide watch", advice: "Night travel discouraged", tone: "warn" },
  { district: "Anantapur", level: "Hot winds", advice: "Keep livestock in shade", tone: "hot" },
  { district: "Kozhikode", level: "Thunderstorm", advice: "Expect evening showers", tone: "info" },
];

export function DistrictAlertsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {ALERTS.map((a) => (
        <span
          key={a.district}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Alert02Icon} size={13} className={`shrink-0 ${a.tone === "info" ? "text-primary" : "text-destructive"}`} />
          <span className="text-xs font-semibold text-foreground">{a.district}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${a.tone === "info" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>{a.level}</span>
          <span className="text-[10px] text-muted-foreground">{a.advice}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="District weather alerts marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">District alerts, next 24 hours · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 36. SchoolCircularsMarquee - school notices drifting by             */
/* ------------------------------------------------------------------ */

const CIRCULARS = [
  { school: "St. Mary's", note: "Half day on Saturday, parent meet", date: "Nov 29" },
  { school: "Kendriya Vidyalaya", note: "Sports day practice from Monday", date: "Dec 1" },
  { school: "Little Flowers", note: "Bring empty cartons for craft week", date: "Dec 2" },
  { school: "DAV Public", note: "Unit test portions on the portal", date: "Dec 3" },
  { school: "Sacred Heart", note: "Bus route 4 merged with route 7", date: "Dec 4" },
  { school: "Baldwin Boys", note: "Carol auditions after lunch break", date: "Dec 5" },
];

export function SchoolCircularsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {CIRCULARS.map((c) => (
        <span
          key={c.school}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Megaphone01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.school}</span>
          <span className="text-[10px] text-muted-foreground">{c.note}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold tabular-nums text-foreground">{c.date}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="School circulars marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">This week's circulars · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 37. BullionRatesMarquee - gold and silver rates drifting            */
/* ------------------------------------------------------------------ */

const RATES = [
  { metal: "Gold 24K", unit: "10 g", price: "₹78,420", move: "+₹310" },
  { metal: "Gold 22K", unit: "10 g", price: "₹71,890", move: "+₹285" },
  { metal: "Silver", unit: "1 kg", price: "₹94,600", move: "-₹420" },
  { metal: "Gold 18K", unit: "10 g", price: "₹58,815", move: "+₹230" },
  { metal: "Silver coin", unit: "50 g", price: "₹4,730", move: "-₹20" },
];

export function BullionRatesMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {RATES.map((r) => (
        <span
          key={r.metal}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={GoldIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{r.metal}</span>
          <span className="text-[9px] text-muted-foreground">{r.unit}</span>
          <span className="text-xs font-bold tabular-nums text-foreground">{r.price}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold tabular-nums ${r.move.startsWith("+") ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>{r.move}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Gold and silver rates marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Today's bullion rates, jeweller board · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 38. LostFoundMarquee - apartment lost and found notices             */
/* ------------------------------------------------------------------ */

const LOST_FOUND = [
  { kind: "Found", item: "Bunch of keys, red keychain", where: "near B-block lift", when: "Today 8 AM" },
  { kind: "Lost", item: "Blue water bottle, steel", where: "terrace gym", when: "Yesterday" },
  { kind: "Found", item: "Kid's cycle, green", where: "basement parking", when: "Sunday" },
  { kind: "Lost", item: "Umbrella, checked pattern", where: "club house", when: "Saturday" },
  { kind: "Found", item: "Aadhaar card, name starts R", where: "main gate", when: "Friday" },
  { kind: "Lost", item: "Cricket bat, SS Ton", where: "children's park", when: "Thursday" },
];

export function LostFoundMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {LOST_FOUND.map((l) => (
        <span
          key={l.item}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Search01Icon} size={13} className={`shrink-0 ${l.kind === "Found" ? "text-primary" : "text-destructive"}`} />
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold uppercase ${l.kind === "Found" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>{l.kind}</span>
          <span className="text-xs font-semibold text-foreground">{l.item}</span>
          <span className="text-[10px] text-muted-foreground">{l.where}</span>
          <span className="text-[9px] tabular-nums text-muted-foreground">{l.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Lost and found marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Society notice board · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 39. FlatmateWantedMarquee - PG and flatmate posts                   */
/* ------------------------------------------------------------------ */

const POSTS = [
  { area: "Koramangala 4th Block", room: "1 room in 2BHK", rent: "₹14,000", note: "No broker, veg kitchen" },
  { area: "HSR Sector 2", room: "Single occupancy PG", rent: "₹11,500", note: "Food included, Wi-Fi" },
  { area: "Indiranagar 100ft Road", room: "Sharing room", rent: "₹8,000", note: "Boys, near metro" },
  { area: "Whitefield, ITPL gate", room: "1RK semi-furnished", rent: "₹12,000", note: "Couples ok, lift" },
  { area: "Malleshwaram", room: "Room in family home", rent: "₹9,500", note: "Girls, curfew 10" },
  { area: "Electronic City Ph 1", room: "2BHK needs third", rent: "₹7,200", note: "Balcony, washing machine" },
];

export function FlatmateWantedMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {POSTS.map((p) => (
        <span
          key={p.area}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Home01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{p.area}</span>
          <span className="text-[10px] text-muted-foreground">{p.room}</span>
          <span className="text-xs font-bold tabular-nums text-foreground">{p.rent}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-semibold text-foreground">{p.note}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Flatmate wanted marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">This week's posts, rents per month · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 40. RationStockMarquee - ration shop stock arrivals                 */
/* ------------------------------------------------------------------ */

const STOCK = [
  { item: "Rice, Sona Masoori", qty: "25 kg bags", status: "In stock" },
  { item: "Sugar", qty: "2 kg per card", status: "In stock" },
  { item: "Toor dal", qty: "1 kg per card", status: "Low stock" },
  { item: "Palm oil", qty: "1 litre pouch", status: "In stock" },
  { item: "Wheat, whole", qty: "10 kg bags", status: "Arrives Tuesday" },
  { item: "Ragi flour", qty: "2 kg", status: "Low stock" },
];

export function RationStockMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {STOCK.map((s) => (
        <span
          key={s.item}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={WheatIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{s.item}</span>
          <span className="text-[10px] text-muted-foreground">{s.qty}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${s.status === "In stock" ? "bg-primary/10 text-primary" : s.status === "Low stock" ? "bg-destructive/10 text-destructive" : "bg-muted text-foreground"}`}>{s.status}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Ration shop stock marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Fair price shop no. 214, this week · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 41. FuelPriceMarquee - fuel prices by city                          */
/* ------------------------------------------------------------------ */

const FUEL = [
  { city: "Bangalore", petrol: "₹102.86", diesel: "₹89.02", move: "unchanged" },
  { city: "Chennai", petrol: "₹100.75", diesel: "₹92.34", move: "+₹0.12" },
  { city: "Hyderabad", petrol: "₹107.41", diesel: "₹95.65", move: "unchanged" },
  { city: "Mumbai", petrol: "₹104.21", diesel: "₹90.03", move: "-₹0.08" },
  { city: "Delhi", petrol: "₹94.72", diesel: "₹87.62", move: "unchanged" },
  { city: "Kochi", petrol: "₹105.10", diesel: "₹93.49", move: "+₹0.05" },
];

export function FuelPriceMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {FUEL.map((f) => (
        <span
          key={f.city}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={FuelStationIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{f.city}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">P {f.petrol}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">D {f.diesel}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold tabular-nums ${f.move === "unchanged" ? "bg-muted text-foreground" : f.move.startsWith("+") ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>{f.move}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Fuel prices marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Today's pump prices per litre · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 42. PanchangMarquee - weekly panchangam ticker                      */
/* ------------------------------------------------------------------ */

const PANCHANG = [
  { day: "Mon 1 Dec", tithi: "Pratipada", star: "Ashwini", rahu: "7:30-9:00" },
  { day: "Tue 2 Dec", tithi: "Dwitiya", star: "Bharani", rahu: "3:00-4:30" },
  { day: "Wed 3 Dec", tithi: "Tritiya", star: "Krittika", rahu: "12:00-1:30" },
  { day: "Thu 4 Dec", tithi: "Chaturthi", star: "Rohini", rahu: "1:30-3:00" },
  { day: "Fri 5 Dec", tithi: "Panchami", star: "Mrigashira", rahu: "10:30-12:00" },
  { day: "Sat 6 Dec", tithi: "Shashthi", star: "Ardra", rahu: "9:00-10:30" },
];

export function PanchangMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {PANCHANG.map((p) => (
        <span
          key={p.day}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Sun01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{p.day}</span>
          <span className="text-[10px] text-muted-foreground">{p.tithi}</span>
          <span className="text-[10px] text-muted-foreground">{p.star}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold tabular-nums text-foreground">Rahu {p.rahu}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Panchangam marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">This week's panchangam, sunrise to sunset · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 43. TempleDarshanMarquee - temple darshan timings ticker            */
/* ------------------------------------------------------------------ */

const TEMPLES = [
  { name: "Gavi Gangadhareshwara", opens: "6:00 AM", closes: "12:30 PM", special: "Reopens 5:00" },
  { name: "Bull Temple", opens: "6:00 AM", closes: "8:00 PM", special: "Parishe in Nov" },
  { name: "ISKCON", opens: "4:15 AM", closes: "8:30 PM", special: "Sunday prasadam" },
  { name: "Banashankari", opens: "6:00 AM", closes: "9:00 PM", special: "Tuesday crowd" },
  { name: "Dodda Ganapathi", opens: "7:00 AM", closes: "7:30 PM", special: "Benne alankara" },
  { name: "Ragigudda", opens: "6:30 AM", closes: "8:00 PM", special: "Steps close at 1" },
];

export function TempleDarshanMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {TEMPLES.map((t) => (
        <span
          key={t.name}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={BellIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{t.name}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">{t.opens} - {t.closes}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold text-foreground">{t.special}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Temple darshan marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Darshan timings around the city · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 44. LocalTrainsMarquee - morning local trains ticker                */
/* ------------------------------------------------------------------ */

const LOCALS = [
  { time: "6:12 AM", kind: "Slow", dest: "KSR Bengaluru", plat: "PF 2" },
  { time: "6:24 AM", kind: "Fast", dest: "KSR Bengaluru", plat: "PF 2" },
  { time: "6:41 AM", kind: "Slow", dest: "Whitefield", plat: "PF 1" },
  { time: "7:05 AM", kind: "Fast", dest: "KSR Bengaluru", plat: "PF 2" },
  { time: "7:18 AM", kind: "Slow", dest: "Hosur", plat: "PF 3" },
  { time: "7:40 AM", kind: "MEMU", dest: "Tumakuru", plat: "PF 4" },
];

export function LocalTrainsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {LOCALS.map((t) => (
        <span
          key={t.time}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Train01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold tabular-nums text-foreground">{t.time}</span>
          <span className="text-[10px] text-muted-foreground">{t.dest}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${t.kind === "Fast" ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}>{t.kind}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">{t.plat}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Local trains marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Morning locals from the home station · hover to hold</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 45. PowerCutsMarquee - scheduled power shutdown ticker              */
/* ------------------------------------------------------------------ */

const CUTS = [
  { area: "6th Cross", window: "9-11 AM", work: "Feeder work" },
  { area: "Gandhi Nagar", window: "10 AM-12 PM", work: "Transformer change" },
  { area: "Temple Street", window: "2-4 PM", work: "Tree trimming" },
  { area: "Railway Layout", window: "11 AM-1 PM", work: "Cable jointing" },
  { area: "Market Road", window: "9:30-11:30 AM", work: "Meter replacement" },
  { area: "Lake View", window: "3-5 PM", work: "Load balancing" },
];

export function PowerCutsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {CUTS.map((c) => (
        <span
          key={c.area}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={EnergyIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.area}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">{c.window}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold text-foreground">{c.work}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Power cuts marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Tomorrow's maintenance shutdowns · charge everything tonight</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 46. KabadiRatesMarquee - scrap buyer rates ticker                   */
/* ------------------------------------------------------------------ */

const RADDI = [
  { item: "Newspaper", rate: "₹14 / kg" },
  { item: "Iron", rate: "₹28 / kg" },
  { item: "Cardboard", rate: "₹9 / kg" },
  { item: "Plastic", rate: "₹7 / kg" },
  { item: "Bottles", rate: "₹2 / pc" },
  { item: "Copper", rate: "₹420 / kg" },
];

export function KabadiRatesMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {RADDI.map((r) => (
        <span
          key={r.item}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Recycle01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{r.item}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{r.rate}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Kabadi rates marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Saturday kabadiwala rates · pile the papers by the gate</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 47. ClinicTimingsMarquee - doctor OP hours ticker                   */
/* ------------------------------------------------------------------ */

const OPDS = [
  { doc: "Dr. Rao", spec: "General", time: "10 AM - 1 PM" },
  { doc: "Dr. Meena", spec: "Skin", time: "5 - 8 PM" },
  { doc: "Dr. Iyer", spec: "Ortho", time: "11 AM - 2 PM" },
  { doc: "Dr. Farida", spec: "Kids", time: "9 AM - 12 PM" },
  { doc: "Dr. Kulkarni", spec: "Eye", time: "6 - 9 PM" },
  { doc: "Dr. Shobha", spec: "Dental", time: "10 AM - 8 PM" },
];

export function ClinicTimingsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {OPDS.map((d) => (
        <span
          key={d.doc}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Stethoscope02Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{d.doc}</span>
          <span className="rounded-full bg-muted px-1.5 py-px text-[9px] font-bold text-foreground">{d.spec}</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">{d.time}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Clinic timings marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">This week's OP hours at the clinic · tokens from half an hour before</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 48. TankerTimingsMarquee - water tanker rounds ticker               */
/* ------------------------------------------------------------------ */

const TANKERS = [
  { street: "6th Cross", time: "7:30 AM" },
  { street: "Gandhi Nagar", time: "8:15 AM" },
  { street: "Temple Street", time: "9:00 AM" },
  { street: "Railway Layout", time: "10:30 AM" },
  { street: "Market Road", time: "12:00 PM" },
  { street: "Lake View", time: "2:15 PM" },
];

export function TankerTimingsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {TANKERS.map((t) => (
        <span
          key={t.street}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={DropletIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{t.street}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{t.time}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Tanker timings marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Thursday water-tanker rounds · keep the pots out by the gate</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 49. MaidScheduleMarquee - household help timings ticker             */
/* ------------------------------------------------------------------ */

const HELP = [
  { who: "Lakshmi (cook)", slot: "7 - 8 AM" },
  { who: "Rathnamma (cleaning)", slot: "9 - 10 AM" },
  { who: "Mariya (clothes wash)", slot: "Tue, Fri" },
  { who: "Shankarappa (garden)", slot: "Sun morning" },
  { who: "Salma (deep clean)", slot: "1st Saturday" },
  { who: "Ravi (car wash)", slot: "Daily 6 AM" },
];

export function MaidScheduleMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {HELP.map((h) => (
        <span
          key={h.who}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={CleanIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{h.who}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{h.slot}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Maid schedule marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Who comes when · a day off is told a day before</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 50. PNRStatusMarquee - train PNR status ticker                      */
/* ------------------------------------------------------------------ */

const PNRS = [
  { pnr: "PNR 842-3156", status: "CNF B2-34" },
  { pnr: "PNR 871-0092", status: "RAC 5" },
  { pnr: "PNR 806-5541", status: "WL 3, moving" },
  { pnr: "PNR 853-7720", status: "CNF S4-61" },
  { pnr: "PNR 812-4477", status: "WL 12" },
  { pnr: "PNR 890-2214", status: "CNF A1-9" },
];

export function PNRStatusMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {PNRS.map((p) => (
        <span
          key={p.pnr}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Ticket01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold tabular-nums text-foreground">{p.pnr}</span>
          <span className={`rounded-full px-1.5 py-px text-[9px] font-bold ${p.status.startsWith("CNF") ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}>{p.status}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="PNR status marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Saturday night trains · chart prepares at 4 PM</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 51. PulsePolioMarquee - pulse polio booth ticker                    */
/* ------------------------------------------------------------------ */

const BOOTHS = [
  { booth: "Govt school booth", when: "Sun 9 - 5" },
  { booth: "PHC, 6th Cross", when: "Sun 9 - 5" },
  { booth: "Anganwadi centre", when: "Sun 9 - 5" },
  { booth: "Bus stand booth", when: "Sun 9 - 5" },
  { booth: "Community hall", when: "Sun 9 - 5" },
  { booth: "Door-to-door", when: "Mon, Tue" },
];

export function PulsePolioMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {BOOTHS.map((b) => (
        <span
          key={b.booth}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={SyringeIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{b.booth}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{b.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Pulse polio marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Pulse polio this Sunday · under-fives, two drops</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 52. GarbageTruckMarquee - waste collection rounds ticker            */
/* ------------------------------------------------------------------ */

const ROUNDS = [
  { street: "1st to 4th Cross", when: "Wet daily, 7 AM" },
  { street: "5th to 8th Cross", when: "Wet daily, 7:30" },
  { street: "Main road shops", when: "Dry Tue, Fri" },
  { street: "Temple street", when: "Dry Tue, Fri" },
  { street: "Layout phase 2", when: "Wet daily, 8 AM" },
  { street: "Garden block", when: "Leaves Sunday" },
];

export function GarbageTruckMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {ROUNDS.map((r) => (
        <span
          key={r.street}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={DumpTruckIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{r.street}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{r.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Garbage truck marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Keep wet and dry separate · truck waits two minutes</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 53. SchoolAdmissionsMarquee - admission dates ticker                */
/* ------------------------------------------------------------------ */

const ADMISSIONS = [
  { school: "Govt high school", when: "Forms till Apr 30" },
  { school: "St. Mary's", when: "KG list May 5" },
  { school: "KV, cantonment", when: "Online only" },
  { school: "Little Flowers", when: "LKG interview Sat" },
  { school: "Saraswati Vidya", when: "RTE seats open" },
  { school: "PU college", when: "Cut-off June 10" },
];

export function SchoolAdmissionsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {ADMISSIONS.map((a) => (
        <span
          key={a.school}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={DiplomaIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{a.school}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{a.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="School admissions marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Admission season · carry photos, marks card, Aadhaar copies</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 54. MilkTokensMarquee - milk booth token ticker                     */
/* ------------------------------------------------------------------ */

const MILK_BOOTHS = [
  { booth: "Nandini booth", when: "Tokens till 7 AM" },
  { booth: "KMF depot", when: "Blue cards only" },
  { booth: "Mother Dairy", when: "Half litre ₹24" },
  { booth: "Society gate", when: "Monthly card ₹720" },
  { booth: "Junction booth", when: "Curd from 6 AM" },
  { booth: "Saturday double", when: "Two litres a card" },
];

export function MilkTokensMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {MILK_BOOTHS.map((b) => (
        <span
          key={b.booth}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={MilkBottleIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{b.booth}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{b.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Milk tokens marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Tokens first, queue later · keep the card dry</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 55. WaterCansMarquee - water can delivery rounds ticker             */
/* ------------------------------------------------------------------ */

const CAN_ROUNDS = [
  { round: "1st to 3rd Cross", when: "Morning, by 9" },
  { round: "4th to 6th Cross", when: "By 10" },
  { round: "Layout phase 1", when: "Evening round" },
  { round: "Shops, main road", when: "Two cans each" },
  { round: "Temple street", when: "Festival extra" },
  { round: "New can deposit", when: "₹150, refunded" },
];

export function WaterCansMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {CAN_ROUNDS.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={DropletIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Water cans marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Twenty-litre cans, ₹40 each · empties by the gate</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 56. EyeCampMarquee - free eye camp announcements ticker             */
/* ------------------------------------------------------------------ */

const EYE_CAMP = [
  { round: "Lions Club camp", when: "Sun 9 - 1" },
  { round: "Govt hospital OPD", when: "Free screening" },
  { round: "Cataract surgery list", when: "Names by Wed" },
  { round: "Spectacles, students", when: "Half price" },
  { round: "Diabetic retina check", when: "Bring reports" },
  { round: "Transport from ward", when: "Van at 8" },
];

export function EyeCampMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {EYE_CAMP.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={EyeIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Eye camp marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Free eye camp this Sunday · carry the Aadhaar card</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 57. BloodDonationMarquee - blood donation camp ticker               */
/* ------------------------------------------------------------------ */

const BLOOD_CAMP = [
  { round: "Rotary blood camp", when: "Sat 9 - 2" },
  { round: "Red Cross van", when: "Collectorate ground" },
  { round: "B negative needed", when: "Urgent, call ahead" },
  { round: "Donors get", when: "Card + refreshments" },
  { round: "Age 18 to 60", when: "50 kg and above" },
  { round: "Last donation", when: "3 months gap" },
];

export function BloodDonationMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {BLOOD_CAMP.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={GiveBloodIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Blood donation marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Donate blood this Saturday · eat before you come</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 58. SpecialTrainsMarquee - festival special trains ticker           */
/* ------------------------------------------------------------------ */

const SPECIAL_TRAINS = [
  { round: "Yesvantpur - Hubballi", when: "Fri, Sun special" },
  { round: "KSR - Mangaluru", when: "Festival extra" },
  { round: "Chennai Express special", when: "Waitlist clears" },
  { round: "Booking opens", when: "10 days ahead" },
  { round: "Tatkal window", when: "10 AM sharp" },
  { round: "Platform board", when: "Check before leaving" },
];

export function SpecialTrainsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {SPECIAL_TRAINS.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Train01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Special trains marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Festival special trains announced · book before the waitlist grows</p>
    </section>
  );
}



/* ------------------------------------------------------------------ */
/* 59. MovieShowsMarquee - single screen showtimes ticker              */
/* ------------------------------------------------------------------ */

const MOVIE_SHOWS = [
  { round: "Urvashi Talkies", when: "Matinee 2:30 PM" },
  { round: "Lakshmi Theatre", when: "Evening 6:15 PM" },
  { round: "Veeresh Cinema", when: "Night 9:45 PM" },
  { round: "Balcony ₹150", when: "Fan section ₹80" },
  { round: "Sunday first show", when: "Book by Friday" },
  { round: "Interval samosa", when: "Worth the queue" },
];

export function MovieShowsMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {MOVIE_SHOWS.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={Ticket01Icon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Movie shows marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">This week's shows at the single screens · balcony fills first</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 60. WeeklySantheMarquee - weekly market days ticker                 */
/* ------------------------------------------------------------------ */

const SANTHE_DAYS = [
  { round: "Gandhi Bazaar", when: "Tuesday" },
  { round: "Malleshwaram", when: "Saturday" },
  { round: "Yelahanka", when: "Friday" },
  { round: "Greens cheapest", when: "After 7 PM" },
  { round: "Carry bags", when: "Two cloth ones" },
  { round: "Flower line", when: "Early morning" },
];

export function WeeklySantheMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {SANTHE_DAYS.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={WheatIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Weekly santhe marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Weekly santhe days around home · greens go cheap after seven</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 61. JatreSeasonMarquee - jatre and fair season ticker               */
/* ------------------------------------------------------------------ */

const JATRES = [
  { round: "Gavi Gangadhara jatre", when: "Full moon week" },
  { round: "Banashankari jaatre", when: "January" },
  { round: "Groundnut fair", when: "Kadlekai parishe" },
  { round: "Giant wheel", when: "₹50 a round" },
  { round: "Parking", when: "School ground" },
  { round: "Best time", when: "After 6 PM" },
];

export function JatreSeasonMarquee() {
  const row = (key: string, hidden?: boolean) => (
    <div key={key} aria-hidden={hidden} className="mf-track flex shrink-0 items-center">
      {JATRES.map((c) => (
        <span
          key={c.round}
          className="mx-2 flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2 shadow-sm sm:mx-2.5"
        >
          <HugeiconsIcon icon={StarIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-xs font-semibold text-foreground">{c.round}</span>
          <span className="rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold tabular-nums text-primary">{c.when}</span>
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Jatre season marquee">
      <div className="mf-run mf-pause mf-fade flex overflow-hidden">
        {row("a")}
        {row("b", true)}
      </div>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Jatre season around the city · go after six for the lights</p>
    </section>
  );
}

export const MARQUEE_FAMILY = [
  { id: "v01", name: "LogoMarquee", Component: LogoMarquee },
  { id: "v02", name: "VelocityMarquee", Component: VelocityMarquee },
  { id: "v03", name: "ReverseRowsMarquee", Component: ReverseRowsMarquee },
  { id: "v04", name: "VerticalMarquee", Component: VerticalMarquee },
  { id: "v05", name: "DraggableMarquee", Component: DraggableMarquee },
  { id: "v06", name: "TickerMarquee", Component: TickerMarquee },
  { id: "v07", name: "ImageMarquee", Component: ImageMarquee },
  { id: "v08", name: "StepsMarquee", Component: StepsMarquee },
  { id: "v09", name: "PerspectiveMarquee", Component: PerspectiveMarquee },
  { id: "v10", name: "SpeedMarquee", Component: SpeedMarquee },
  { id: "v11", name: "OutlineTextMarquee", Component: OutlineTextMarquee },
  { id: "v12", name: "SkewVelocityMarquee", Component: SkewVelocityMarquee },
  { id: "v13", name: "RevealMarquee", Component: RevealMarquee },
  { id: "v14", name: "CircularTextBadge", Component: CircularTextBadge },
  { id: "v15", name: "FocusMarquee", Component: FocusMarquee },
  { id: "v16", name: "WaveMarquee", Component: WaveMarquee },
  { id: "v17", name: "ScrollFlipMarquee", Component: ScrollFlipMarquee },
  { id: "v18", name: "LiveFeedMarquee", Component: LiveFeedMarquee },
  { id: "v19", name: "LogoFlipWall", Component: LogoFlipWall },
  { id: "v20", name: "DiagonalImageMarquee", Component: DiagonalImageMarquee },
  { id: "v21", name: "StatTickerMarquee", Component: StatTickerMarquee },
  { id: "v22", name: "TestimonialCardsMarquee", Component: TestimonialCardsMarquee },
  { id: "v23", name: "ScoreTickerMarquee", Component: ScoreTickerMarquee },
  { id: "v24", name: "AnnouncementRotator", Component: AnnouncementRotator },
  { id: "v25", name: "CryptoTickerMarquee", Component: CryptoTickerMarquee },
  { id: "v26", name: "ShortcutsMarquee", Component: ShortcutsMarquee },
  { id: "v27", name: "WorldClockMarquee", Component: WorldClockMarquee },
  { id: "v28", name: "JobCardsMarquee", Component: JobCardsMarquee },
  { id: "v29", name: "CafeMenuMarquee", Component: CafeMenuMarquee },
  { id: "v30", name: "DonationTickerMarquee", Component: DonationTickerMarquee },
  { id: "v31", name: "WordOfDayMarquee", Component: WordOfDayMarquee },
  { id: "v32", name: "ArrivalsBoardMarquee", Component: ArrivalsBoardMarquee },
  { id: "v33", name: "MandiPricesMarquee", Component: MandiPricesMarquee },
  { id: "v34", name: "FestivalDatesMarquee", Component: FestivalDatesMarquee },
  { id: "v35", name: "DistrictAlertsMarquee", Component: DistrictAlertsMarquee },
  { id: "v36", name: "SchoolCircularsMarquee", Component: SchoolCircularsMarquee },
  { id: "v37", name: "BullionRatesMarquee", Component: BullionRatesMarquee },
  { id: "v38", name: "LostFoundMarquee", Component: LostFoundMarquee },
  { id: "v39", name: "FlatmateWantedMarquee", Component: FlatmateWantedMarquee },
  { id: "v40", name: "RationStockMarquee", Component: RationStockMarquee },
  { id: "v41", name: "FuelPriceMarquee", Component: FuelPriceMarquee },
  { id: "v42", name: "PanchangMarquee", Component: PanchangMarquee },
  { id: "v43", name: "TempleDarshanMarquee", Component: TempleDarshanMarquee },
  { id: "v44", name: "LocalTrainsMarquee", Component: LocalTrainsMarquee },
  { id: "v45", name: "PowerCutsMarquee", Component: PowerCutsMarquee },
  { id: "v46", name: "KabadiRatesMarquee", Component: KabadiRatesMarquee },
  { id: "v47", name: "ClinicTimingsMarquee", Component: ClinicTimingsMarquee },
  { id: "v48", name: "TankerTimingsMarquee", Component: TankerTimingsMarquee },
  { id: "v49", name: "MaidScheduleMarquee", Component: MaidScheduleMarquee },
  { id: "v50", name: "PNRStatusMarquee", Component: PNRStatusMarquee },
  { id: "v51", name: "PulsePolioMarquee", Component: PulsePolioMarquee },
  { id: "v52", name: "GarbageTruckMarquee", Component: GarbageTruckMarquee },
  { id: "v53", name: "SchoolAdmissionsMarquee", Component: SchoolAdmissionsMarquee },
  { id: "v54", name: "MilkTokensMarquee", Component: MilkTokensMarquee },
  { id: "v55", name: "WaterCansMarquee", Component: WaterCansMarquee },
  { id: "v56", name: "EyeCampMarquee", Component: EyeCampMarquee },
  { id: "v57", name: "BloodDonationMarquee", Component: BloodDonationMarquee },
  { id: "v58", name: "SpecialTrainsMarquee", Component: SpecialTrainsMarquee },
  { id: "v59", name: "MovieShowsMarquee", Component: MovieShowsMarquee },
  { id: "v60", name: "WeeklySantheMarquee", Component: WeeklySantheMarquee },
  { id: "v61", name: "JatreSeasonMarquee", Component: JatreSeasonMarquee },
];
