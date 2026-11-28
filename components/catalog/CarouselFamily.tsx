"use client";

/* ============================================================
   GOAT UI - Carousel Family
   Copy-paste components. CSS lives in CarouselFamily.css.
   Spring physics, damped drag, prefers-reduced-motion fallbacks.
   Theme tokens only (bg-card, border-border, text-foreground...).
   Left/right controls are always chevrons, never arrows.
   ============================================================ */

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Radio01Icon,
  Bus01Icon,
  Building03Icon,
  DishIcon,
  MusicNote01Icon,
  Book02Icon,
  SteeringIcon,
  ScissorIcon,
  FlowerIcon,
  BicycleIcon,
  Store01Icon,
  Camera01Icon,
  Key01Icon,
  HangerIcon,
  ShoesIcon,
  DeliveryBox01Icon,
  PrinterIcon,
  ScissorsIcon,
  SmartPhone01Icon,
  Leaf01Icon,
  Medicine01Icon,
  TeaIcon,
  GlassesIcon,
  DrinkIcon,
  Bread01Icon,
  ToolsIcon,
  HammerIcon,
  PaintBucketIcon,
  CandyIcon,
  ComputerIcon,
  GraduateMaleIcon,
  GymnasticIcon,
  Coins01Icon,
  Bug01Icon,
  BatteryCharging01Icon,
  Plant01Icon,
  AppleIcon,
  Sofa01Icon,
  MilkBottleIcon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  ArrowDown01Icon,
  Cancel01Icon,
  FavouriteIcon,
  PlayIcon,
  PauseIcon,
  DragDropIcon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import "./CarouselFamily.css";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mod = (n: number, m: number) => ((n % m) + m) % m;
const pad2 = (n: number) => String(n).padStart(2, "0");

const SPRING = { type: "spring", stiffness: 380, damping: 32, mass: 0.8 } as const;
const SOFT = { type: "spring", stiffness: 200, damping: 26, mass: 0.9 } as const;

type Slide = { seed: string; title: string; tag: string };

const NATURE: Slide[] = [
  { seed: "goat-lake", title: "Alpine lake", tag: "Nature" },
  { seed: "goat-dunes", title: "Desert dunes", tag: "Travel" },
  { seed: "goat-forest", title: "Pine forest", tag: "Nature" },
  { seed: "goat-coast", title: "North coast", tag: "Ocean" },
  { seed: "goat-valley", title: "Green valley", tag: "Hiking" },
  { seed: "goat-peak", title: "Snow peak", tag: "Mountain" },
];

const CITY: Slide[] = [
  { seed: "goat-tokyo", title: "Night district", tag: "City" },
  { seed: "goat-bridge", title: "Old bridge", tag: "City" },
  { seed: "goat-cafe", title: "Corner cafe", tag: "Food" },
  { seed: "goat-museum", title: "Modern museum", tag: "Art" },
  { seed: "goat-street", title: "Market street", tag: "City" },
];

const img = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

/** Spring transition that collapses to instant when the user prefers reduced motion. */
function useT(base: Record<string, unknown> = SPRING) {
  const reduce = useReducedMotion();
  return (reduce ? { duration: 0 } : base) as never;
}

/** Round icon button that reads from theme tokens. */
function CircleBtn({
  onClick,
  label,
  children,
  className = "",
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}

/** Dot indicators; the active dot stretches into a pill. */
function Dots({
  count,
  index,
  onPick,
}: {
  count: number;
  index: number;
  onPick: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Slides">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          role="tab"
          aria-selected={i === index}
          aria-label={`Go to slide ${i + 1}`}
          onClick={() => onPick(i)}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === index ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
          }`}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. PeekCarousel - scroll-snap track, neighbours peek in             */
/* ------------------------------------------------------------------ */

export function PeekCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const n = NATURE.length;

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    if (!card) return;
    const step = card.offsetWidth + 12;
    setIndex(clamp(Math.round(el.scrollLeft / step), 0, n - 1));
  }, [n]);

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const card = el.querySelector<HTMLElement>("[data-card]");
      if (!card) return;
      el.scrollTo({ left: clamp(i, 0, n - 1) * (card.offsetWidth + 12), behavior: "smooth" });
    },
    [n]
  );

  return (
    <section
      className="w-full max-w-3xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Peek carousel"
    >
      <div className="relative">
        <div
          ref={track}
          onScroll={onScroll}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") go(index - 1);
            if (e.key === "ArrowRight") go(index + 1);
          }}
          className="cf-noscroll flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-1 outline-none"
        >
          {NATURE.map((s, i) => (
            <figure
              key={s.seed}
              data-card
              aria-hidden={i !== index}
              className="w-[78%] shrink-0 snap-center overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-[46%] lg:w-[31.5%]"
            >
              <img
                src={img(s.seed, 640, 420)}
                alt={s.title}
                draggable={false}
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="flex items-center justify-between gap-2 p-3 sm:p-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{s.tag}</p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
                  {pad2(i + 1)}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-background to-transparent" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 px-1">
        <Dots count={n} index={index} onPick={go} />
        <div className="flex gap-2">
          <CircleBtn label="Previous slide" onClick={() => go(index - 1)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
          <CircleBtn label="Next slide" onClick={() => go(index + 1)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. CoverflowCarousel - 3D coverflow, click sides to focus           */
/* ------------------------------------------------------------------ */

export function CoverflowCarousel() {
  const [index, setIndex] = useState(0);
  const n = CITY.length;
  const t = useT();

  return (
    <section
      className="w-full max-w-3xl select-none outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Coverflow carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setIndex((i) => mod(i - 1, n));
        if (e.key === "ArrowRight") setIndex((i) => mod(i + 1, n));
      }}
    >
      <div className="relative h-[260px] [perspective:1100px] sm:h-[340px]">
        {CITY.map((s, i) => {
          const off = i - index;
          const wrapped = ((off + n / 2 + n) % n) - n / 2; // signed distance on the ring
          const d = clamp(wrapped, -2.5, 2.5);
          const active = d === 0;
          return (
            <motion.button
              key={s.seed}
              type="button"
              aria-label={`${s.title}${active ? ", current slide" : ""}`}
              onClick={() => setIndex(i)}
              initial={false}
              animate={{
                x: `${d * 62}%`,
                z: active ? 60 : -Math.abs(d) * 130,
                rotateY: clamp(d * -38, -55, 55),
                scale: active ? 1 : 0.86 - Math.abs(d) * 0.04,
                opacity: Math.abs(d) > 2 ? 0 : 1,
                zIndex: 20 - Math.round(Math.abs(d) * 4),
              }}
              transition={t}
              className="absolute left-1/2 top-1/2 block w-[220px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-md border border-border bg-card shadow-lg sm:w-[280px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={img(s.seed, 560, 640)}
                alt=""
                draggable={false}
                className="aspect-[7/8] w-full object-cover"
                loading="lazy"
              />
              <span
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-left transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="block text-sm font-semibold text-white">{s.title}</span>
                <span className="block text-xs text-white/70">{s.tag}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <CircleBtn label="Previous slide" onClick={() => setIndex((i) => mod(i - 1, n))}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <Dots count={n} index={index} onPick={setIndex} />
        <CircleBtn label="Next slide" onClick={() => setIndex((i) => mod(i + 1, n))}>
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. CardStackCarousel - swipe the top card away                      */
/* ------------------------------------------------------------------ */

export function CardStackCarousel() {
  const [cards, setCards] = useState(NATURE);
  const [gone, setGone] = useState(0);
  const [exiting, setExiting] = useState<{ s: Slide; dir: number; startX: number } | null>(null);
  const reduce = useReducedMotion();

  const flyOut = useCallback(
    (dir: number, startX = 0) => {
      setExiting((cur) => {
        if (cur) return cur;
        setGone((g) => g + 1);
        return { s: cards[0], dir, startX };
      });
    },
    [cards]
  );

  return (
    <section
      className="flex w-full max-w-sm flex-col items-center select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Card stack carousel"
    >
      <div className="relative h-[340px] w-[260px] sm:h-[380px] sm:w-[300px]">
        {cards.slice(exiting ? 1 : 0, exiting ? 4 : 3).map((s, i) => (
          <motion.figure
            key={s.seed}
            initial={false}
            animate={{ y: i * 12, scale: 1 - i * 0.05, x: 0, rotate: 0 }}
            transition={SOFT as never}
            style={{ zIndex: 10 - i }}
            drag={i === 0 && !exiting ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, info: PanInfo) => {
              if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) {
                flyOut(info.offset.x >= 0 ? 1 : -1, info.offset.x);
              }
            }}
            whileDrag={{ rotate: 4, cursor: "grabbing" }}
            className="absolute inset-0 cursor-grab overflow-hidden rounded-md border border-border bg-card shadow-lg"
          >
            <img
              src={img(s.seed, 600, 740)}
              alt={s.title}
              draggable={false}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
              <div>
                <p className="text-sm font-semibold text-white">{s.title}</p>
                <p className="text-xs text-white/70">{s.tag}</p>
              </div>
              {i === 0 && <HugeiconsIcon icon={DragDropIcon} size={18} className="text-white/60" />}
            </figcaption>
          </motion.figure>
        ))}
        <AnimatePresence
          onExitComplete={() => {
            setCards((cs) => [...cs.slice(1), cs[0]]);
            setExiting(null);
          }}
        >
          {exiting && (
            <motion.figure
              key={`exit-${exiting.s.seed}-${gone}`}
              initial={{ x: exiting.startX, y: 0, scale: 1, opacity: 1, rotate: 0 }}
              animate={{
                x: exiting.dir * 380,
                rotate: exiting.dir * 14,
                opacity: 0,
                transition: { duration: reduce ? 0 : 0.3, ease: "easeIn" },
              }}
              style={{ zIndex: 20 }}
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-md border border-border bg-card shadow-lg"
            >
              <img src={img(exiting.s.seed, 600, 740)} alt="" draggable={false} className="h-full w-full object-cover" />
            </motion.figure>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-5 flex items-center gap-4">
        <CircleBtn label="Dismiss card" onClick={() => flyOut(-1)}>
          <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <span className="text-xs font-medium text-muted-foreground" aria-live="polite">
          {gone} swiped
        </span>
        <CircleBtn label="Keep card" onClick={() => flyOut(1)}>
          <HugeiconsIcon icon={FavouriteIcon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. ParallaxCarousel - drag with parallax image shift                */
/* ------------------------------------------------------------------ */

export function ParallaxCarousel() {
  const [index, setIndex] = useState(0);
  const n = NATURE.length;
  const t = useT(SOFT);

  const go = useCallback((i: number) => setIndex(clamp(i, 0, n - 1)), [n]);

  return (
    <section
      className="w-full max-w-3xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Parallax carousel"
    >
      <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <motion.div
          className="flex"
          animate={{ x: `${-index * 100}%` }}
          transition={t}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={(_, info: PanInfo) => {
            if (info.offset.x < -70 || info.velocity.x < -500) go(index + 1);
            else if (info.offset.x > 70 || info.velocity.x > 500) go(index - 1);
          }}
        >
          {NATURE.map((s, i) => (
            <div key={s.seed} className="relative w-full shrink-0 overflow-hidden">
              <motion.img
                src={img(s.seed, 1200, 620)}
                alt={s.title}
                draggable={false}
                loading="lazy"
                className="aspect-[16/9] w-full scale-[1.14] object-cover sm:aspect-[2/1]"
                animate={{ x: i === index ? 0 : i < index ? -36 : 36 }}
                transition={t}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 pt-14 sm:p-5 sm:pt-16">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/70">{s.tag}</p>
                  <p className="truncate text-base font-bold text-white sm:text-lg">{s.title}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold tabular-nums text-white/80">
                  {pad2(i + 1)} / {pad2(n)}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
        <div className="absolute right-3 top-3 flex gap-2 sm:right-4 sm:top-4">
          <CircleBtn label="Previous slide" onClick={() => go(index - 1)} className="border-white/20 bg-black/35 text-white hover:bg-black/50">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
          <CircleBtn label="Next slide" onClick={() => go(index + 1)} className="border-white/20 bg-black/35 text-white hover:bg-black/50">
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
      <div className="mt-4">
        <Dots count={n} index={index} onPick={go} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. FadeCarousel - autoplay crossfade with progress bars             */
/* ------------------------------------------------------------------ */

export function FadeCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const n = CITY.length;
  const DURATION = 4.2;

  useEffect(() => {
    if (!playing || hover || reduce) return;
    const id = setInterval(() => setIndex((i) => mod(i + 1, n)), DURATION * 1000);
    return () => clearInterval(id);
  }, [playing, hover, reduce, n]);

  return (
    <section
      className="w-full max-w-2xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Autoplay fade carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card shadow-sm sm:aspect-[16/8]">
        <AnimatePresence mode="sync">
          <motion.img
            key={CITY[index].seed}
            src={img(CITY[index].seed, 1000, 520)}
            alt={CITY[index].title}
            draggable={false}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{CITY[index].title}</p>
            <p className="text-xs text-white/70">{CITY[index].tag}</p>
          </div>
          <button
            type="button"
            aria-label={playing ? "Pause autoplay" : "Start autoplay"}
            onClick={() => setPlaying((p) => !p)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white transition-colors hover:bg-black/50 active:scale-95"
          >
            <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={15} strokeWidth={2} />
          </button>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        {CITY.map((s, i) => (
          <button
            key={s.seed}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="relative h-1.5 w-8 overflow-hidden rounded-full bg-muted-foreground/25"
          >
            {i === index && (
              <motion.span
                key={`p-${index}-${playing}-${hover}`}
                className="absolute inset-y-0 left-0 rounded-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: playing && !hover && !reduce ? "100%" : "0%" }}
                transition={{ duration: playing && !hover && !reduce ? DURATION : 0.25, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. ThumbsCarousel - viewer with a filmstrip of thumbnails           */
/* ------------------------------------------------------------------ */

export function ThumbsCarousel() {
  const [index, setIndex] = useState(0);
  const n = NATURE.length;
  const reduce = useReducedMotion();
  const strip = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (i: number) => {
      const next = clamp(i, 0, n - 1);
      setIndex(next);
      const el = strip.current?.children[next] as HTMLElement | undefined;
      el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    },
    [n]
  );

  return (
    <section
      className="w-full max-w-2xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Carousel with thumbnails"
    >
      <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <AnimatePresence mode="wait">
          <motion.img
            key={NATURE[index].seed}
            src={img(NATURE[index].seed, 1000, 560)}
            alt={NATURE[index].title}
            draggable={false}
            initial={{ opacity: 0, x: reduce ? 0 : 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -28 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="aspect-[16/9] w-full object-cover"
          />
        </AnimatePresence>
        <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold text-white">
          {NATURE[index].title}
        </span>
        <div className="absolute inset-y-0 left-2 flex items-center">
          <CircleBtn label="Previous slide" onClick={() => go(index - 1)} className="border-white/20 bg-black/35 text-white hover:bg-black/50">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
        </div>
        <div className="absolute inset-y-0 right-2 flex items-center">
          <CircleBtn label="Next slide" onClick={() => go(index + 1)} className="border-white/20 bg-black/35 text-white hover:bg-black/50">
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
      <div ref={strip} className="cf-noscroll mt-3 flex gap-2 overflow-x-auto px-0.5 py-0.5">
        {NATURE.map((s, i) => (
          <button
            key={s.seed}
            type="button"
            aria-label={`Show ${s.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`shrink-0 overflow-hidden rounded-lg border transition-all ${
              i === index
                ? "border-primary ring-2 ring-primary/40"
                : "border-border opacity-60 hover:opacity-100"
            }`}
          >
            <img src={img(s.seed, 160, 100)} alt="" draggable={false} loading="lazy" className="h-12 w-20 object-cover sm:h-14 sm:w-24" />
          </button>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. VerticalCarousel - wheel / drag up and down                      */
/* ------------------------------------------------------------------ */

export function VerticalCarousel() {
  const [index, setIndex] = useState(0);
  const n = CITY.length;
  const t = useT(SOFT);
  const lock = useRef(0);

  const go = useCallback(
    (i: number) => {
      const now = Date.now();
      if (now - lock.current < 350) return;
      lock.current = now;
      setIndex(clamp(i, 0, n - 1));
    },
    [n]
  );

  return (
    <section
      className="flex w-full max-w-2xl items-stretch gap-3 select-none sm:gap-4"
      role="region"
      aria-roledescription="carousel"
      aria-label="Vertical carousel"
    >
      <div
        className="relative min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-card shadow-sm"
        onWheel={(e) => go(index + (e.deltaY > 0 ? 1 : -1))}
      >
        <motion.div
          className="flex h-[300px] flex-col sm:h-[400px]"
          animate={{ y: `${-index * 100}%` }}
          transition={t}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.12}
          onDragEnd={(_, info: PanInfo) => {
            if (info.offset.y < -60 || info.velocity.y < -450) go(index + 1);
            else if (info.offset.y > 60 || info.velocity.y > 450) go(index - 1);
          }}
        >
          {CITY.map((s) => (
            <div key={s.seed} className="relative h-full w-full shrink-0">
              <img src={img(s.seed, 900, 500)} alt={s.title} draggable={false} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10">
                <p className="text-sm font-semibold text-white">{s.title}</p>
                <p className="text-xs text-white/70">{s.tag}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex shrink-0 flex-col items-center justify-between py-1">
        <CircleBtn label="Previous slide" onClick={() => go(index - 1)}>
          <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <div className="flex flex-col gap-2">
          {CITY.map((s, i) => (
            <button
              key={s.seed}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={`text-[11px] font-semibold tabular-nums transition-colors ${
                i === index ? "text-primary" : "text-muted-foreground/50 hover:text-muted-foreground"
              }`}
            >
              {pad2(i + 1)}
            </button>
          ))}
        </div>
        <CircleBtn label="Next slide" onClick={() => go(index + 1)}>
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. ScaleCenterCarousel - the centred card grows                     */
/* ------------------------------------------------------------------ */

export function ScaleCenterCarousel() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      el.querySelectorAll<HTMLElement>("[data-grow]").forEach((card) => {
        const c = card.offsetLeft + card.offsetWidth / 2;
        const d = clamp(1 - Math.abs(mid - c) / (el.clientWidth * 0.62), 0, 1);
        card.style.transform = `scale(${0.9 + d * 0.1})`;
        card.style.opacity = String(0.55 + d * 0.45);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      className="w-full max-w-3xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Scaling center carousel"
    >
      <div
        ref={track}
        tabIndex={0}
        className="cf-noscroll flex snap-x snap-proximity gap-3 overflow-x-auto px-[18%] py-4 outline-none sm:gap-4 sm:px-[26%]"
      >
        {CITY.concat(NATURE.slice(0, 2)).map((s) => (
          <figure
            key={s.seed}
            data-grow
            className="w-40 shrink-0 snap-center overflow-hidden rounded-md border border-border bg-card shadow-sm transition-opacity duration-150 will-change-transform sm:w-48"
          >
            <img src={img(s.seed, 400, 260)} alt={s.title} draggable={false} loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <figcaption className="p-3">
              <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>
              <p className="text-xs text-muted-foreground">{s.tag}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-1 text-center text-xs text-muted-foreground">Scroll or drag - the centred card comes forward</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. MomentumDragCarousel - free drag with inertia and progress bar   */
/* ------------------------------------------------------------------ */

export function MomentumDragCarousel() {
  const wrap = useRef<HTMLDivElement>(null);
  const [bound, setBound] = useState(0);
  const x = useMotionValue(0);
  const [prog, setProg] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setBound(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const un = x.on("change", (v) => setProg(bound ? clamp(-v / bound, 0, 1) : 0));
    return un;
  }, [x, bound]);

  return (
    <section
      className="w-full max-w-3xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Momentum drag carousel"
    >
      <div ref={wrap} className="cf-edges overflow-hidden py-1">
        <motion.div
          className="flex w-max cursor-grab gap-3 active:cursor-grabbing sm:gap-4"
          drag="x"
          dragConstraints={{ left: -bound, right: 0 }}
          dragTransition={{ power: 0.28, timeConstant: reduce ? 0 : 180 }}
          style={{ x }}
        >
          {NATURE.concat(CITY.slice(0, 2)).map((s, i) => (
            <figure
              key={s.seed}
              className="w-52 shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-60"
            >
              <img src={img(s.seed, 480, 300)} alt={s.title} draggable={false} loading="lazy" className="aspect-[8/5] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-2 p-3">
                <p className="truncate text-sm font-semibold text-foreground">{s.title}</p>
                <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
      <div className="mx-auto mt-4 h-1 w-36 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${12 + prog * 88}%` }} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. QuoteCarousel - text slides with direction-aware motion         */
/* ------------------------------------------------------------------ */

const QUOTES = [
  { text: "The components dropped straight into our app and just worked. The motion feels hand-tuned.", name: "Maya R.", role: "Product engineer" },
  { text: "Copy, paste, ship. We replaced a whole UI dependency with a handful of these files.", name: "Jonas K.", role: "Founder" },
  { text: "Finally a library where the dark mode is not an afterthought. Everything reads from tokens.", name: "Priya S.", role: "Design lead" },
  { text: "The carousels alone saved us a sprint. Drag physics feel exactly right on mobile.", name: "Theo M.", role: "Mobile dev" },
];

export function QuoteCarousel() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const n = QUOTES.length;
  const t = useT(SOFT);
  const reduce = useReducedMotion();

  const go = useCallback(
    (i: number) => {
      const next = mod(i, n);
      setState(([p]) => [next, next === 0 && p === n - 1 ? 1 : next === n - 1 && p === 0 ? -1 : next > p ? 1 : -1]);
    },
    [n]
  );

  const q = QUOTES[index];

  return (
    <section
      className="w-full max-w-xl select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="relative overflow-hidden rounded-md border border-border bg-card p-5 shadow-sm sm:p-8">
        <span aria-hidden className="absolute -top-2 left-4 text-7xl font-black leading-none text-primary/15 sm:left-6">
          &ldquo;
        </span>
        <div className="relative min-h-[132px] sm:min-h-[120px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.blockquote
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: reduce ? 0 : dir >= 0 ? 46 : -46 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduce ? 0 : dir >= 0 ? -46 : 46 }}
              transition={t}
              className="absolute inset-0"
            >
              <p className="text-sm leading-relaxed text-foreground sm:text-base">{q.text}</p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {q.name[0]}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">{q.name}</span>
                  <span className="block text-xs text-muted-foreground">{q.role}</span>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between px-1">
        <Dots count={n} index={index} onPick={go} />
        <div className="flex gap-2">
          <CircleBtn label="Previous testimonial" onClick={() => go(index - 1)}>
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
          <CircleBtn label="Next testimonial" onClick={() => go(index + 1)}>
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 11. RingCarousel - 3D ring, drag or chevrons to spin                */
/* ------------------------------------------------------------------ */
const RING_N = 8;
const RING_ANGLE = 360 / RING_N;

export function RingCarousel() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const t = useT(SOFT);
  const spin = (d: number) => setStep((s) => s + d);

  return (
    <section className="flex w-full max-w-sm select-none flex-col items-center gap-4" aria-label="Ring carousel">
      <div className="cf-ringstage relative h-[240px] w-full overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative h-36 w-28"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateY: -step * RING_ANGLE }}
            transition={t}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_e, info: PanInfo) => {
              if (info.offset.x < -40) spin(1);
              else if (info.offset.x > 40) spin(-1);
            }}
          >
            {Array.from({ length: RING_N }).map((_, i) => (
              <div
                key={i}
                className="absolute inset-0 overflow-hidden rounded-md border border-border bg-muted"
                style={{ transform: `rotateY(${i * RING_ANGLE}deg) translateZ(180px)`, backfaceVisibility: "hidden" }}
              >
                <img src={img(`goat-ring-${i}`, 224, 288)} alt={`Ring panel ${i + 1}`} className="h-full w-full object-cover" draggable={false} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <CircleBtn onClick={() => spin(-1)} label="Previous panel">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <span className="w-12 text-center text-xs font-semibold tabular-nums text-muted-foreground">
          {mod(step, RING_N) + 1} / {RING_N}
        </span>
        <CircleBtn onClick={() => spin(1)} label="Next panel">
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. CubeCarousel - 3D cube, up/down chevrons tumble it              */
/* ------------------------------------------------------------------ */
const CUBE_H = 224; /* px, matches h-56 */

export function CubeCarousel() {
  const [face, setFace] = useState(0);
  const t = useT(SOFT);
  const slides = NATURE.slice(0, 4);
  return (
    <section className="flex w-full max-w-sm select-none flex-col items-center gap-4" aria-label="Cube carousel">
      <div className="cf-cubestage relative h-56 w-full overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} animate={{ rotateX: -face * 90 }} transition={t}>
          {slides.map((s, i) => (
            <figure key={s.seed} className="absolute inset-0 m-0" style={{ transform: `rotateX(${i * 90}deg) translateZ(${CUBE_H / 2}px)`, backfaceVisibility: "hidden" }}>
              <img src={img(s.seed, 640, 448)} alt={s.title} className="h-full w-full object-cover" draggable={false} />
              <figcaption className="absolute bottom-2 left-2 rounded-md bg-background/85 px-2 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">{s.title}</figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
      <div className="flex items-center gap-3">
        <CircleBtn onClick={() => setFace((f) => f - 1)} label="Previous side">
          <HugeiconsIcon icon={ArrowUp01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <Dots count={slides.length} index={mod(face, slides.length)} onPick={(i) => setFace(i)} />
        <CircleBtn onClick={() => setFace((f) => f + 1)} label="Next side">
          <HugeiconsIcon icon={ArrowDown01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 13. AutoplayCarousel - plays itself, progress bar, pause on hover   */
/* ------------------------------------------------------------------ */
export function AutoplayCarousel({ interval = 4000 }: { interval?: number }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [hovering, setHovering] = useState(false);
  const run = playing && !hovering;

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setIndex((i) => mod(i + 1, CITY.length)), interval);
    return () => clearInterval(id);
  }, [run, interval]);

  return (
    <section className="w-full max-w-md select-none" aria-label="Autoplay carousel" onPointerEnter={() => setHovering(true)} onPointerLeave={() => setHovering(false)}>
      <div className="relative h-52 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:h-64">
        {CITY.map((s, i) => (
          <motion.figure
            key={s.seed}
            className="absolute inset-0 m-0"
            initial={false}
            animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.04 }}
            transition={reduce ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
          >
            <img src={img(s.seed, 768, 512)} alt={s.title} className="h-full w-full object-cover" draggable={false} />
            <figcaption className="absolute bottom-0 left-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-10">
              <p className="text-sm font-bold text-white">{s.title}</p>
              <p className="text-[11px] text-white/75">{s.tag}</p>
            </figcaption>
          </motion.figure>
        ))}
        <span className="absolute right-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur-sm">
          {pad2(index + 1)} / {pad2(CITY.length)}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <CircleBtn onClick={() => setPlaying((p) => !p)} label={playing ? "Pause autoplay" : "Start autoplay"}>
          <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={15} strokeWidth={2} />
        </CircleBtn>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <motion.div
            key={`${index}-${run}`}
            className="h-full rounded-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: run ? "100%" : "0%" }}
            transition={run && !reduce ? { duration: interval / 1000, ease: "linear" } : { duration: 0.2 }}
          />
        </div>
        <CircleBtn onClick={() => setIndex((i) => mod(i - 1, CITY.length))} label="Previous slide">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <CircleBtn onClick={() => setIndex((i) => mod(i + 1, CITY.length))} label="Next slide">
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 14. FlipCarousel - card flips over to reveal the next slide         */
/* ------------------------------------------------------------------ */
export function FlipCarousel() {
  const reduce = useReducedMotion();
  const [flips, setFlips] = useState(0);
  const parity = mod(flips, 2);
  const slides = NATURE;
  const front = slides[mod(flips + (parity === 0 ? 0 : 1), slides.length)];
  const back = slides[mod(flips + (parity === 1 ? 0 : 1), slides.length)];
  const t = (reduce ? { duration: 0 } : { duration: 0.45, ease: [0.4, 0, 0.2, 1] }) as never;

  const face = (s: Slide) => (
    <figure className="absolute inset-0 m-0 overflow-hidden rounded-md border border-border bg-card" style={{ backfaceVisibility: "hidden" }}>
      <img src={img(s.seed, 520, 640)} alt={s.title} className="h-full w-full object-cover" draggable={false} />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8">
        <p className="text-sm font-bold text-white">{s.title}</p>
        <p className="text-[11px] text-white/75">{s.tag}</p>
      </figcaption>
    </figure>
  );

  return (
    <section className="flex w-full max-w-[260px] select-none flex-col items-center gap-4" aria-label="Flip carousel">
      <div className="cf-flipstage relative h-[320px] w-full">
        <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }} animate={{ rotateY: flips * 180 }} transition={t}>
          {face(front)}
          <div className="absolute inset-0" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
            {face(back)}
          </div>
        </motion.div>
      </div>
      <div className="flex items-center gap-3">
        <CircleBtn onClick={() => setFlips((f) => f - 1)} label="Previous card">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <span className="w-12 text-center text-xs font-semibold tabular-nums text-muted-foreground">
          {mod(flips, slides.length) + 1} / {slides.length}
        </span>
        <CircleBtn onClick={() => setFlips((f) => f + 1)} label="Next card">
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v15 DepthCarousel - depth of field: centre sharp, sides blur         */
/* ------------------------------------------------------------------ */
export function DepthCarousel() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const n = CITY.length;
  const go = (d: number) => setIndex((i) => mod(i + d, n));
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Depth of field carousel">
      <div
        className="cf-depthstage relative h-64 touch-pan-y overflow-hidden rounded-md sm:h-72"
        role="region"
        aria-roledescription="carousel"
      >
        <motion.div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={(_e, info: PanInfo) => {
            if (info.offset.x < -60 || info.velocity.x < -400) go(1);
            else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
          }}
        >
          {CITY.map((s, i) => {
            const off = i - index;
            const a = Math.abs(off);
            return (
              <motion.figure
                key={s.seed}
                className="absolute inset-y-4 left-1/2 w-[68%] max-w-sm overflow-hidden rounded-md border border-border bg-card shadow-sm"
                initial={false}
                animate={{
                  x: "-50%",
                  translateX: off * 150,
                  scale: 1 - Math.min(a * 0.12, 0.3),
                  opacity: 1 - Math.min(a * 0.25, 0.6),
                  filter: "blur(" + Math.min(a * 2.5, 6) + "px)",
                  zIndex: 20 - a,
                }}
                transition={t}
                aria-hidden={off !== 0}
              >
                <img src={img(s.seed, 640, 420)} alt={off === 0 ? s.title : ""} className="h-full w-full object-cover" draggable={false} />
                <figcaption className="absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
                  {s.title} · {s.tag}
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => go(-1)} label="Previous slide"><HugeiconsIcon icon={ArrowLeft01Icon} size={18} /></CircleBtn>
        <Dots count={n} index={index} onPick={(i) => setIndex(i)} />
        <CircleBtn onClick={() => go(1)} label="Next slide"><HugeiconsIcon icon={ArrowRight01Icon} size={18} /></CircleBtn>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v16 WheelCarousel - vertical dial, drag or wheel to spin             */
/* ------------------------------------------------------------------ */
const WHEEL = [
  { t: "Copy the file", d: "One TSX, zero install" },
  { t: "Paste it in", d: "Works with your tokens" },
  { t: "Theme it", d: "Colours follow the site" },
  { t: "Ship it", d: "Responsive from 360px" },
  { t: "Tweak motion", d: "Springs, hand-tuned" },
  { t: "Repeat", d: "605 components and counting" },
];
export function WheelCarousel() {
  const t = useT();
  const [index, setIndex] = useState(0);
  const n = WHEEL.length;
  const go = (d: number) => setIndex((i) => mod(i + d, n));
  return (
    <section className="w-full max-w-md select-none" aria-label="Wheel carousel">
      <div
        className="cf-wheelstage relative h-56 overflow-hidden rounded-md border border-border bg-card"
        role="region"
        aria-roledescription="carousel"
      >
        <motion.div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.15}
          onDragEnd={(_e, info: PanInfo) => {
            if (info.offset.y < -40 || info.velocity.y < -300) go(1);
            else if (info.offset.y > 40 || info.velocity.y > 300) go(-1);
          }}
          onWheel={(e) => { if (Math.abs(e.deltaY) > 24) go(e.deltaY > 0 ? 1 : -1); }}
        >
          {WHEEL.map((w, i) => {
            const off = i - index;
            const a = Math.abs(off);
            if (a > 2) return null;
            return (
              <motion.div
                key={w.t}
                className="cf-wheelcard absolute inset-x-6 top-1/2 flex h-20 items-center justify-between gap-3 rounded-md border border-border bg-card px-4 shadow-sm"
                initial={false}
                animate={{
                  top: "calc(50% + " + off * 64 + "px)",
                  y: "-50%",
                  rotateX: off * -32,
                  scale: 1 - a * 0.07,
                  opacity: 1 - a * 0.3,
                  zIndex: 10 - a,
                }}
                transition={t}
                aria-hidden={off !== 0}
              >
                <div>
                  <p className="text-sm font-bold text-foreground">{w.t}</p>
                  <p className="text-xs text-muted-foreground">{w.d}</p>
                </div>
                <span className="text-xs font-bold tabular-nums text-muted-foreground">{pad2(i + 1)}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => go(-1)} label="Previous item"><HugeiconsIcon icon={ArrowUp01Icon} size={18} /></CircleBtn>
        <span className="text-xs font-semibold tabular-nums text-muted-foreground">{index + 1} / {n}</span>
        <CircleBtn onClick={() => go(1)} label="Next item"><HugeiconsIcon icon={ArrowDown01Icon} size={18} /></CircleBtn>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v17 CurveCarousel - cards ride an arc, edges dip and tilt            */
/* ------------------------------------------------------------------ */
export function CurveCarousel() {
  const t = useT();
  const [index, setIndex] = useState(2);
  const n = CITY.length;
  const go = (d: number) => setIndex((i) => mod(i + d, n));
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Curved carousel">
      <div className="relative h-72 touch-pan-y overflow-hidden rounded-md" role="region" aria-roledescription="carousel">
        <motion.div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          onDragEnd={(_e, info: PanInfo) => {
            if (info.offset.x < -60 || info.velocity.x < -400) go(1);
            else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
          }}
        >
          {CITY.map((s, i) => {
            const off = i - index;
            const a = Math.abs(off);
            return (
              <motion.figure
                key={s.seed}
                className="absolute left-1/2 top-5 w-44 overflow-hidden rounded-md border border-border bg-card shadow-sm sm:w-52"
                initial={false}
                animate={{
                  x: "-50%",
                  translateX: off * 118,
                  translateY: a * a * 13,
                  rotate: off * 7,
                  scale: 1 - Math.min(a * 0.09, 0.27),
                  opacity: 1 - Math.min(a * 0.22, 0.55),
                  zIndex: 20 - a,
                }}
                transition={t}
                aria-hidden={off !== 0}
              >
                <img src={img(s.seed, 416, 300)} alt={off === 0 ? s.title : ""} className="h-40 w-full object-cover sm:h-44" draggable={false} />
                <figcaption className="p-2 text-center text-[11px] font-semibold text-foreground">{s.title}</figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => go(-1)} label="Previous slide"><HugeiconsIcon icon={ArrowLeft01Icon} size={18} /></CircleBtn>
        <Dots count={n} index={index} onPick={(i) => setIndex(i)} />
        <CircleBtn onClick={() => go(1)} label="Next slide"><HugeiconsIcon icon={ArrowRight01Icon} size={18} /></CircleBtn>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v18 MemoryDeckCarousel - fanned deck, drag the top card away        */
/* ------------------------------------------------------------------ */
export function MemoryDeckCarousel() {
  const t = useT();
  const reduce = useReducedMotion();
  const [order, setOrder] = useState<number[]>(CITY.map((_, i) => i));
  const top = order[0];
  const cycle = (d: number) =>
    setOrder((o) => (d > 0 ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, o.length - 1)]));
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Memory deck carousel">
      <div className="relative mx-auto h-72 w-full max-w-xs" role="region" aria-roledescription="carousel">
        {order.map((ci, pos) => {
          const s = CITY[ci];
          const isTop = pos === 0;
          return (
            <motion.figure
              key={s.seed}
              className="absolute inset-x-4 top-4 overflow-hidden rounded-md border border-border bg-card shadow-md"
              style={{ zIndex: CITY.length - pos, cursor: isTop ? "grab" : "default" }}
              initial={false}
              animate={{
                rotate: reduce ? 0 : (pos - 1.2) * 5,
                x: pos * 8 - 8,
                y: pos * 7,
                scale: 1 - pos * 0.045,
              }}
              transition={t}
              drag={isTop && !reduce ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_e, info: PanInfo) => {
                if (info.offset.x < -70 || info.velocity.x < -450) cycle(1);
                else if (info.offset.x > 70 || info.velocity.x > 450) cycle(-1);
              }}
            >
              <img src={img(s.seed, 400, 260)} alt={isTop ? s.title : ""} className="h-44 w-full object-cover" draggable={false} />
              <figcaption className="flex items-center justify-between p-3">
                <span className="text-xs font-semibold text-foreground">{s.title}</span>
                <span className="text-[10px] text-muted-foreground">{pos === 0 ? "top of deck" : `card ${pos + 1}`}</span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => cycle(-1)} label="Previous photo"><HugeiconsIcon icon={ArrowLeft01Icon} size={18} /></CircleBtn>
        <Dots
          count={CITY.length}
          index={top}
          onPick={(i) =>
            setOrder((o) => {
              const at = o.indexOf(i);
              return [...o.slice(at), ...o.slice(0, at)];
            })
          }
        />
        <CircleBtn onClick={() => cycle(1)} label="Next photo"><HugeiconsIcon icon={ArrowRight01Icon} size={18} /></CircleBtn>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Drag the top card aside to shuffle the deck.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v19 DragStripCarousel - draggable numbered photo strip              */
/* ------------------------------------------------------------------ */
export function DragStripCarousel() {
  const t = useT();
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const [maxDrag, setMaxDrag] = useState(0);
  const [step, setStep] = useState(172);
  useEffect(() => {
    const measure = () => {
      const wrap = wrapRef.current;
      const track = trackRef.current;
      if (!wrap || !track) return;
      setMaxDrag(Math.max(0, track.scrollWidth - wrap.offsetWidth));
      const first = track.children[0] as HTMLElement | undefined;
      if (first) setStep(first.offsetWidth + 12);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const snapTo = (i: number) => {
    const clamped = clamp(i, 0, CITY.length - 1);
    setIndex(clamped);
    const target = clamp(-clamped * step, -maxDrag, 0);
    if (reduce) x.set(target);
    else animate(x, target, t);
  };
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Drag strip carousel">
      <div ref={wrapRef} className="overflow-hidden rounded-md" role="region" aria-roledescription="carousel">
        <motion.div
          ref={trackRef}
          className="flex w-max cursor-grab gap-3 active:cursor-grabbing"
          style={{ x }}
          drag={reduce ? false : "x"}
          dragConstraints={{ left: -maxDrag, right: 0 }}
          dragElastic={0.08}
          onDragEnd={() => {
            const nearest = clamp(Math.round(-x.get() / step), 0, CITY.length - 1);
            snapTo(nearest);
          }}
        >
          {CITY.map((s, i) => (
            <figure key={s.seed} className="w-40 shrink-0 overflow-hidden rounded-md border border-border bg-card sm:w-48">
              <img src={img(s.seed, 384, 260)} alt={s.title} className="h-28 w-full object-cover sm:h-32" draggable={false} />
              <figcaption className="flex items-baseline justify-between p-2">
                <span className="text-[11px] font-semibold text-foreground">{s.title}</span>
                <span className="text-[10px] font-bold tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => snapTo(index - 1)} label="Previous photo"><HugeiconsIcon icon={ArrowLeft01Icon} size={18} /></CircleBtn>
        <span className="text-xs font-semibold tabular-nums text-muted-foreground">
          {String(index + 1).padStart(2, "0")} / {String(CITY.length).padStart(2, "0")}
        </span>
        <CircleBtn onClick={() => snapTo(index + 1)} label="Next photo"><HugeiconsIcon icon={ArrowRight01Icon} size={18} /></CircleBtn>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Drag the strip or step through with the chevrons.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v20 CompareSlider - draggable before/after divider (aidxn Compare)  */
/* ------------------------------------------------------------------ */
export function CompareSlider() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState(55);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = (cx: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp(((cx - r.left) / r.width) * 100, 4, 96));
  };
  const nudge = (d: number) => setPos((p) => clamp(p + d, 4, 96));

  return (
    <section className="w-full max-w-2xl select-none" aria-label="Before and after compare slider">
      <div
        ref={ref}
        className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-md border border-border shadow-sm"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          setFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) setFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <img
          src={img("goat-bridge", 800, 600)}
          alt="Old bridge before editing"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "grayscale(1) brightness(0.82)" }}
          draggable={false}
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <img
            src={img("goat-bridge", 800, 600)}
            alt="Old bridge after editing"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
        </div>
        <span className="absolute left-3 top-3 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground backdrop-blur-sm">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-foreground backdrop-blur-sm">
          After
        </span>
        <div
          className="absolute inset-y-0 w-0.5 bg-background shadow-[0_0_0_1px_rgba(0,0,0,0.15)]"
          style={{ left: `${pos}%`, transition: reduce ? "none" : undefined }}
        >
          <button
            type="button"
            role="slider"
            aria-label="Comparison position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") nudge(-4);
              else if (e.key === "ArrowRight") nudge(4);
              else if (e.key === "Home") setPos(4);
              else if (e.key === "End") setPos(96);
            }}
            className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex items-center">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </span>
          </button>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Drag the divider, click anywhere to jump, or use the arrow keys on the handle.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v21 ExpandCardsCarousel - tap a card, it springs open (Aceternity)  */
/* ------------------------------------------------------------------ */
export function ExpandCardsCarousel() {
  const t = useT();
  const [open, setOpen] = useState<number | null>(null);
  const n = NATURE.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="w-full max-w-3xl select-none" aria-label="Expanding cards carousel">
      <div className="cf-noscroll flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 py-1">
        {NATURE.map((s, i) => (
          <button
            key={s.seed}
            type="button"
            onClick={() => setOpen(i)}
            className="group w-40 shrink-0 snap-start overflow-hidden rounded-md border border-border bg-card text-left shadow-sm transition-shadow hover:shadow-md sm:w-48"
            aria-haspopup="dialog"
          >
            <img src={img(s.seed, 320, 200)} alt="" className="h-28 w-full object-cover" draggable={false} />
            <span className="block p-3">
              <span className="block text-xs font-semibold text-foreground">{s.title}</span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">{s.tag} - tap to expand</span>
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={NATURE[open].title}
              className="w-full max-w-sm overflow-hidden rounded-md border border-border bg-card shadow-xl"
              initial={{ scale: 0.9, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={t}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={img(NATURE[open].seed, 640, 360)} alt={NATURE[open].title} className="h-52 w-full object-cover" draggable={false} />
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <p className="text-sm font-bold text-foreground">{NATURE[open].title}</p>
                  <p className="text-xs text-muted-foreground">{NATURE[open].tag} collection</p>
                </div>
                <div className="flex items-center gap-2">
                  <CircleBtn onClick={() => setOpen((o) => (o === null ? null : mod(o - 1, n)))} label="Previous photo">
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
                  </CircleBtn>
                  <CircleBtn onClick={() => setOpen((o) => (o === null ? null : mod(o + 1, n)))} label="Next photo">
                    <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
                  </CircleBtn>
                  <CircleBtn onClick={() => setOpen(null)} label="Close">
                    <HugeiconsIcon icon={Cancel01Icon} size={16} />
                  </CircleBtn>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Scroll the strip, tap a card to open it.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v22 FreeScrollMediaStrip - native momentum, drag-to-scroll, no snap */
/* ------------------------------------------------------------------ */
export function FreeScrollMediaStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ x: number; left: number } | null>(null);
  const items = [...CITY, ...NATURE];
  const widths = [210, 150, 190, 165, 235, 175];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Free scroll media strip">
      <div
        ref={ref}
        onPointerDown={(e) => {
          dragState.current = { x: e.clientX, left: ref.current?.scrollLeft ?? 0 };
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (dragState.current && ref.current) {
            ref.current.scrollLeft = dragState.current.left - (e.clientX - dragState.current.x);
          }
        }}
        onPointerUp={() => {
          dragState.current = null;
        }}
        onPointerCancel={() => {
          dragState.current = null;
        }}
        className="cf-noscroll cf-edges flex cursor-grab gap-3 overflow-x-auto px-1 py-1 active:cursor-grabbing"
      >
        {items.map((s, i) => (
          <figure
            key={s.seed}
            className="shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
            style={{ width: widths[i % widths.length] }}
          >
            <img src={img(s.seed, 480, 300)} alt="" className="h-32 w-full object-cover" draggable={false} />
            <figcaption className="flex items-center justify-between px-3 py-2">
              <span className="text-xs font-semibold text-foreground">{s.title}</span>
              <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{s.tag}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Free scroll, no snapping - drag it or use a trackpad.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v23 FilterPillStrip - pill scroller filters the cards beneath       */
/* ------------------------------------------------------------------ */
export function FilterPillStrip() {
  const t = useT();
  const tags = ["All", ...Array.from(new Set([...CITY, ...NATURE].map((s) => s.tag)))];
  const [tag, setTag] = useState("All");
  const railRef = useRef<HTMLDivElement>(null);
  const items = [...CITY, ...NATURE].filter((s) => tag === "All" || s.tag === tag);
  const nudge = (d: number) => railRef.current?.scrollBy({ left: d * 140, behavior: "smooth" });
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Filter pill strip">
      <div className="relative flex items-center gap-2">
        <CircleBtn onClick={() => nudge(-1)} label="Scroll filters left" className="h-7 w-7 shrink-0">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
        </CircleBtn>
        <div ref={railRef} className="cf-noscroll cf-edges flex flex-1 gap-2 overflow-x-auto py-1">
          {tags.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setTag(g)}
              aria-pressed={tag === g}
              className={`shrink-0 rounded-md border px-3 py-1.5 text-xs font-bold transition-colors ${
                tag === g
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
        <CircleBtn onClick={() => nudge(1)} label="Scroll filters right" className="h-7 w-7 shrink-0">
          <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
        </CircleBtn>
      </div>
      <motion.div layout className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((s) => (
            <motion.figure
              key={s.seed}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={t}
              className="overflow-hidden rounded-md border border-border bg-card shadow-sm"
            >
              <img src={img(s.seed, 400, 260)} alt={s.title} className="h-24 w-full object-cover" draggable={false} />
              <figcaption className="flex items-center justify-between px-2.5 py-1.5">
                <span className="text-[11px] font-semibold text-foreground">{s.title}</span>
                <span className="text-[9px] uppercase tracking-wide text-muted-foreground">{s.tag}</span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Pick a pill to filter the collection.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v24 KenBurnsCarousel - autoplay crossfade, slow pan/zoom per slide  */
/* ------------------------------------------------------------------ */
const KB_MOVES = [
  { scale: [1, 1.16], x: [0, -18], y: [0, -12] },
  { scale: [1.16, 1], x: [-14, 0], y: [-8, 0] },
  { scale: [1, 1.18], x: [0, 16], y: [0, 10] },
];

export function KenBurnsCarousel() {
  const t = useT({ duration: 0.7, ease: "easeInOut" });
  const reduce = useReducedMotion();
  const slides = NATURE;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex((i) => mod(i + 1, slides.length)), 4200);
    return () => clearInterval(id);
  }, [paused, reduce, slides.length]);
  const s = slides[index];
  const kb = KB_MOVES[index % KB_MOVES.length];
  return (
    <section
      className="w-full max-w-2xl select-none"
      aria-label="Ken Burns carousel"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <AnimatePresence mode="sync">
          <motion.figure
            key={s.seed}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={t}
          >
            <motion.img
              src={img(s.seed, 960, 600)}
              alt={s.title}
              draggable={false}
              className="h-full w-full object-cover"
              initial={false}
              animate={reduce ? undefined : { scale: kb.scale, x: kb.x, y: kb.y }}
              transition={reduce ? { duration: 0 } : { duration: 4.6, ease: "linear" }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-10">
              <span className="text-sm font-bold text-white">{s.title}</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">
                {pad2(index + 1)} / {pad2(slides.length)}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="absolute left-2 top-1/2 -translate-y-1/2">
          <CircleBtn onClick={() => setIndex((i) => mod(i - 1, slides.length))} label="Previous slide">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
          </CircleBtn>
        </div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2">
          <CircleBtn onClick={() => setIndex((i) => mod(i + 1, slides.length))} label="Next slide">
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
          </CircleBtn>
        </div>
      </div>
      <div className="mt-3">
        <Dots count={slides.length} index={index} onPick={setIndex} />
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Each photo drifts and breathes while it is on stage. Hover to hold.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v25 PagedGridCarousel - pages of 2x2 cards slide with direction     */
/* ------------------------------------------------------------------ */
const PAGE_VARIANTS = {
  enter: (d: number) => ({ x: d * 56, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -56, opacity: 0 }),
};

export function PagedGridCarousel() {
  const t = useT();
  const items = [...CITY, ...NATURE];
  const pages: Slide[][] = [];
  for (let i = 0; i < items.length; i += 4) pages.push(items.slice(i, i + 4));
  const [[page, dir], setPage] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setPage(([p]) => [mod(p + d, pages.length), d]);
  const cells = pages[page];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Paged grid carousel" aria-roledescription="carousel">
      <div className="relative overflow-hidden rounded-md border border-border bg-muted/40 p-3 shadow-sm">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={page}
            custom={dir}
            variants={PAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={t}
            className="grid grid-cols-2 gap-3"
            aria-live="polite"
          >
            {cells.map((s) => (
              <figure key={s.seed} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
                <img src={img(s.seed, 400, 240)} alt={s.title} className="h-24 w-full object-cover sm:h-28" draggable={false} />
                <figcaption className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                  <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{s.title}</span>
                  <span className="shrink-0 text-[9px] uppercase tracking-wide text-muted-foreground">{s.tag}</span>
                </figcaption>
              </figure>
            ))}
            {cells.length < 4 &&
              Array.from({ length: 4 - cells.length }).map((_, i) => (
                <div key={`pad-${i}`} aria-hidden className="invisible h-24 sm:h-28" />
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <CircleBtn onClick={() => go(-1)} label="Previous page">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
        </CircleBtn>
        <Dots count={pages.length} index={page} onPick={(i) => setPage([i, i > page ? 1 : -1])} />
        <CircleBtn onClick={() => go(1)} label="Next page">
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
        </CircleBtn>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        A paged shelf of cards; pages slide in the direction you travel.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v26 StoriesProgressCarousel - segmented bars auto-advance, hold     */
/* ------------------------------------------------------------------ */
export function StoriesProgressCarousel() {
  const t = useT({ duration: 0.45, ease: "easeOut" });
  const reduce = useReducedMotion();
  const slides = NATURE.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const progress = useMotionValue(0);
  const lastIndex = useRef(index);
  const SLIDE_S = 4.2;

  useEffect(() => {
    if (reduce || held) return;
    if (lastIndex.current !== index) {
      progress.set(0);
      lastIndex.current = index;
    }
    const controls = animate(progress, 1, {
      duration: SLIDE_S * (1 - progress.get()),
      ease: "linear",
      onComplete: () => setIndex((i) => mod(i + 1, slides.length)),
    });
    return () => controls.stop();
  }, [index, held, reduce, progress, slides.length]);

  const go = (d: number) => setIndex((i) => mod(i + d, slides.length));
  const s = slides[index];
  return (
    <section className="w-full max-w-md select-none" aria-label="Stories carousel" aria-roledescription="carousel">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-card shadow-sm"
        onPointerDown={() => setHeld(true)}
        onPointerUp={() => setHeld(false)}
        onPointerLeave={() => setHeld(false)}
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={s.seed}
            src={img(s.seed, 640, 800)}
            alt={s.title}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={t}
          />
        </AnimatePresence>
        <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 to-transparent px-3 pb-10 pt-2.5">
          <div className="flex gap-1">
            {slides.map((_, i) => (
              <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-white/30">
                {i < index && <span className="block h-full w-full bg-white" />}
                {i === index &&
                  (reduce ? (
                    <span className="block h-full w-full bg-white" />
                  ) : (
                    <motion.span className="block h-full w-full origin-left bg-white" style={{ scaleX: progress }} />
                  ))}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[9px] font-black text-foreground">
              G
            </span>
            <span className="text-[11px] font-bold text-white">goat.ui</span>
            <span className="text-[10px] text-white/70">2h</span>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-10">
          <span className="text-sm font-bold text-white">{s.title}</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{s.tag}</span>
        </div>
        <div className="absolute left-2 top-1/2 -translate-y-1/2" onPointerDown={(e) => e.stopPropagation()}>
          <CircleBtn onClick={() => go(-1)} label="Previous story">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
          </CircleBtn>
        </div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2" onPointerDown={(e) => e.stopPropagation()}>
          <CircleBtn onClick={() => go(1)} label="Next story">
            <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
          </CircleBtn>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Segments fill and advance on their own. Press and hold to pause.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v27 TimelineSlider - year rail with springing active pill           */
/* ------------------------------------------------------------------ */
const TL_YEARS = [
  { year: "2019", s: 0, note: "First hundred components ship." },
  { year: "2020", s: 1, note: "Theme tokens replace hard colours." },
  { year: "2021", s: 2, note: "Motion engine rewritten on springs." },
  { year: "2022", s: 3, note: "Bento grids join the catalog." },
  { year: "2023", s: 4, note: "Full keyboard and screen-reader pass." },
  { year: "2024", s: 5, note: "Six hundred components and counting." },
];

export function TimelineSlider() {
  const t = useT();
  const reduce = useReducedMotion();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setIndex(([i]) => [mod(i + d, TL_YEARS.length), d]);
  const pick = (i: number) => setIndex(([p]) => [i, i > p ? 1 : -1]);
  const cur = TL_YEARS[index];
  const slide = CITY[cur.s % CITY.length];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Timeline slider" aria-roledescription="carousel">
      <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.figure
            key={cur.year}
            custom={dir}
            variants={PAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={t}
          >
            <div className="relative">
              <img src={img(slide.seed, 900, 420)} alt={slide.title} className="h-44 w-full object-cover sm:h-56" draggable={false} />
              <span className="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 font-mono text-xs font-bold text-white">
                {cur.year}
              </span>
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-3 py-2.5">
              <span className="min-w-0 truncate text-xs font-semibold text-foreground">{cur.note}</span>
              <span className="shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground">{slide.title}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <CircleBtn onClick={() => go(-1)} label="Previous year" className="h-7 w-7 shrink-0">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
        </CircleBtn>
        <div className="flex flex-1 items-center justify-between gap-1" role="tablist" aria-label="Years">
          {TL_YEARS.map((y, i) => (
            <button
              key={y.year}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => pick(i)}
              className="relative flex-1 rounded-md px-1 py-1.5 text-[10px] font-bold sm:text-[11px]"
            >
              {i === index && (
                <motion.span
                  layoutId="tl-active"
                  transition={reduce ? { duration: 0 } : SPRING}
                  className="absolute inset-0 rounded-md bg-primary"
                />
              )}
              <span className={`relative ${i === index ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {y.year.slice(2)}
              </span>
            </button>
          ))}
        </div>
        <CircleBtn onClick={() => go(1)} label="Next year" className="h-7 w-7 shrink-0">
          <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
        </CircleBtn>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        A release timeline; the active year pill springs along the rail.
      </p>
    </section>
  );
}


/* v28 DeviceFrameCarousel - screenshots inside a CSS-drawn phone frame: crossfade, swipe, chevrons, dots */
const DF_SHOTS: Slide[] = [
  { seed: "goat-app-home", title: "Home dashboard", tag: "App" },
  { seed: "goat-app-map", title: "Trail map", tag: "App" },
  { seed: "goat-app-stats", title: "Season stats", tag: "App" },
  { seed: "goat-app-profile", title: "Profile", tag: "App" },
];

const DF_VARIANTS = {
  enter: (d: number) => ({ x: d * 40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -40, opacity: 0 }),
};

export function DeviceFrameCarousel() {
  const t = useT();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = useCallback(
    (d: number) => setIndex(([i]) => [mod(i + d, DF_SHOTS.length), d]),
    []
  );
  useEffect(() => {
    DF_SHOTS.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 360, 480);
    });
  }, []);
  const shot = DF_SHOTS[index];
  return (
    <section className="w-full max-w-[15rem] select-none" aria-label="App screenshot carousel" aria-roledescription="carousel">
      <div className="rounded-[2.4rem] border border-border bg-muted/60 p-2 shadow-sm">
        <div className="relative overflow-hidden rounded-[1.9rem] border border-border bg-card">
          <div className="absolute left-1/2 top-2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-foreground/10" aria-hidden />
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.figure
              key={shot.seed}
              custom={dir}
              variants={DF_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={t}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info: PanInfo) => {
                if (info.offset.x < -56) go(1);
                else if (info.offset.x > 56) go(-1);
              }}
              className="relative m-0 cursor-grab active:cursor-grabbing"
              aria-live="polite"
            >
              <img
                src={img(shot.seed, 360, 480)}
                alt={shot.title}
                className="aspect-[3/4] w-full object-cover"
                draggable={false}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2.5 pt-8">
                <span className="min-w-0 truncate text-xs font-semibold text-white">{shot.title}</span>
                <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{pad2(index + 1)} / {pad2(DF_SHOTS.length)}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <CircleBtn onClick={() => go(-1)} label="Previous screenshot" className="absolute left-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
          </CircleBtn>
          <CircleBtn onClick={() => go(1)} label="Next screenshot" className="absolute right-2 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
      <div className="mt-3">
        <Dots count={DF_SHOTS.length} index={index} onPick={(i) => setIndex(([c]) => [i, i > c ? 1 : -1])} />
      </div>
    </section>
  );
}

/* v29 QuoteCrossfadeCarousel - large-type quote rotator: crossfade, autoplay with pause, chevrons, dots */
const QC_QUOTES = [
  {
    text: "We replaced three internal tools with goat.ui blocks in a single sprint. The components just read the theme and worked.",
    name: "Mara Ives",
    role: "Head of Product, Northwind",
    initials: "MI",
  },
  {
    text: "The motion is the part nobody believes is copy-paste. Springs, drags, all of it shipped exactly as previewed.",
    name: "Tomás Ribeiro",
    role: "Staff Engineer, Fieldset",
    initials: "TR",
  },
  {
    text: "Our marketing site and dashboard finally share one visual language, and we never opened a design tool to get there.",
    name: "Priya Nair",
    role: "Founder, Cartline",
    initials: "PN",
  },
  {
    text: "Accessibility was the surprise win. Keyboard paths and reduced-motion fallbacks came baked in, not bolted on.",
    name: "Jonas Weber",
    role: "Design Lead, Klarheit",
    initials: "JW",
  },
];

export function QuoteCrossfadeCarousel() {
  const t = useT();
  const [paused, setPaused] = useState(false);
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = useCallback(
    (d: number) => setIndex(([i]) => [mod(i + d, QC_QUOTES.length), d]),
    []
  );
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [paused, go]);
  const q = QC_QUOTES[index];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Testimonials" aria-roledescription="carousel">
      <div className="rounded-md border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="min-h-[9.5rem] sm:min-h-[8rem]" aria-live="polite">
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.blockquote
              key={index}
              custom={dir}
              initial={{ opacity: 0, y: dir * 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: dir * -10 }}
              transition={t}
              className="m-0"
            >
              <p className="text-lg font-medium leading-snug text-foreground sm:text-xl">
                &ldquo;{q.text}&rdquo;
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[11px] font-bold text-primary" aria-hidden>
                  {q.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">{q.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{q.role}</span>
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <CircleBtn onClick={() => go(-1)} label="Previous quote" className="h-8 w-8">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
            </CircleBtn>
            <CircleBtn onClick={() => go(1)} label="Next quote" className="h-8 w-8">
              <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
            </CircleBtn>
            <CircleBtn onClick={() => setPaused((p) => !p)} label={paused ? "Resume autoplay" : "Pause autoplay"} className="h-8 w-8">
              <HugeiconsIcon icon={paused ? PlayIcon : PauseIcon} size={13} strokeWidth={2} />
            </CircleBtn>
          </div>
          <Dots count={QC_QUOTES.length} index={index} onPick={(i) => setIndex(([c]) => [i, i > c ? 1 : -1])} />
        </div>
      </div>
    </section>
  );
}


/* v30 CoverflowSlider - 3D coverflow: perspective + rotateY, flattened under reduced motion */
export function CoverflowSlider() {
  const reduce = useReducedMotion();
  const t = useT(SOFT);
  const slides = [...CITY, ...NATURE].slice(0, 7);
  const [index, setIndex] = useState(0);
  const go = useCallback((d: number) => setIndex((i) => mod(i + d, slides.length)), [slides.length]);
  useEffect(() => {
    slides.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 400, 260);
    });
  }, [slides]);
  return (
    <section className="w-full max-w-xl select-none" aria-label="Coverflow" aria-roledescription="carousel">
      <div className="relative h-56 overflow-hidden rounded-md border border-border bg-muted/40 shadow-sm" style={{ perspective: 900 }}>
        {slides.map((s, i) => {
          const off = i - index;
          const abs = Math.abs(off);
          return (
            <motion.button
              key={s.seed}
              type="button"
              aria-label={`Show ${s.title}`}
              aria-current={off === 0}
              onClick={() => setIndex(i)}
              initial={false}
              animate={
                reduce
                  ? { x: off * 120, scale: off === 0 ? 1 : 0.82, opacity: abs > 2 ? 0 : 1 }
                  : { x: off * 118, rotateY: clamp(off * -38, -58, 58), scale: off === 0 ? 1 : 0.8, opacity: abs > 2 ? 0 : 1 }
              }
              transition={t}
              style={{ zIndex: 20 - abs, transformPerspective: 900, marginLeft: "-7.5rem", marginTop: "-5rem" }}
              className="absolute left-1/2 top-1/2 h-40 w-60 cursor-pointer overflow-hidden rounded-md border border-border bg-card shadow-md"
            >
              <img src={img(s.seed, 400, 260)} alt={s.title} draggable={false} className="h-full w-full object-cover" />
              <span className={`pointer-events-none absolute inset-0 bg-foreground/45 transition-opacity duration-300 ${off === 0 ? "opacity-0" : "opacity-100"}`} aria-hidden />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/55 to-transparent px-2.5 pb-1.5 pt-5">
                <span className="min-w-0 truncate text-[11px] font-semibold text-white">{s.title}</span>
                <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{s.tag}</span>
              </span>
            </motion.button>
          );
        })}
        <CircleBtn onClick={() => go(-1)} label="Previous slide" className="absolute left-2 top-1/2 z-30 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <CircleBtn onClick={() => go(1)} label="Next slide" className="absolute right-2 top-1/2 z-30 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
      </div>
      <div className="mt-3">
        <Dots count={slides.length} index={index} onPick={setIndex} />
      </div>
    </section>
  );
}

/* v31 StackedSwipeDeck - drag the top card off the pile (or use the buttons); it cycles to the back */
export function StackedSwipeDeck() {
  const t = useT();
  const base = [...NATURE, ...CITY].slice(0, 6);
  const [deck, setDeck] = useState(base);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const busy = useRef(false);

  const cycle = useCallback(
    (dir: number) => {
      if (busy.current) return;
      busy.current = true;
      animate(x, dir * 480, {
        duration: 0.35,
        ease: [0.3, 0, 0.6, 1],
        onComplete: () => {
          setDeck((d) => [...d.slice(1), d[0]]);
          x.set(0);
          busy.current = false;
        },
      });
    },
    [x]
  );

  useEffect(() => {
    base.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 400, 480);
    });
  }, [base]);

  return (
    <section className="w-full max-w-xs select-none" aria-label="Swipe deck" aria-roledescription="carousel">
      <div className="relative h-[23rem]">
        {deck.slice(0, 3).map((s, i) => {
          const top = i === 0;
          const card = (
            <motion.figure
              key={s.seed}
              initial={false}
              animate={{ y: i * 12, scale: 1 - i * 0.05, opacity: 1 - i * 0.18 }}
              transition={t}
              style={{ zIndex: 10 - i, ...(top ? { x, rotate } : {}) }}
              drag={top ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.85}
              onDragEnd={
                top
                  ? (_, info: PanInfo) => {
                      if (info.offset.x > 90) cycle(1);
                      else if (info.offset.x < -90) cycle(-1);
                      else animate(x, 0, SPRING);
                    }
                  : undefined
              }
              className={`absolute inset-x-4 top-2 m-0 overflow-hidden rounded-md border border-border bg-card shadow-md ${top ? "cursor-grab active:cursor-grabbing" : ""}`}
            >
              <img src={img(s.seed, 400, 480)} alt={s.title} draggable={false} className="aspect-[5/6] w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8">
                <span className="min-w-0 truncate text-xs font-semibold text-white">{s.title}</span>
                <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{s.tag}</span>
              </figcaption>
            </motion.figure>
          );
          return card;
        })}
      </div>
      <div className="relative z-20 mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => cycle(-1)} label="Pass">
          <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
        </CircleBtn>
        <CircleBtn onClick={() => cycle(1)} label="Keep">
          <HugeiconsIcon icon={FavouriteIcon} size={16} strokeWidth={2} />
        </CircleBtn>
      </div>
      <p className="relative z-20 mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
        <HugeiconsIcon icon={DragDropIcon} size={12} /> Drag the top card either way; it cycles to the back.
      </p>
    </section>
  );
}


/* v32 HeroFullscreenSlider - full-bleed hero slides with a frosted content card; user-paced, directional */
type HeroSlide = { seed: string; eyebrow: string; title: string; desc: string; cta: string };
const HERO_SLIDES: HeroSlide[] = [
  { seed: "goat-peak", eyebrow: "New in v3", title: "Springs, not tweens", desc: "Every control in the library moves with real physics. Drag it, fling it, interrupt it.", cta: "Browse motion" },
  { seed: "goat-coast", eyebrow: "Theming", title: "One token file, every surface", desc: "Components read your CSS variables. Light, dark and every brand in between.", cta: "Read the guide" },
  { seed: "goat-forest", eyebrow: "Copy-paste", title: "Own every line you ship", desc: "No runtime lock-in. Paste the file, change what you like, delete what you don't.", cta: "See how it works" },
  { seed: "goat-tokyo", eyebrow: "Showcase", title: "Built with goat.ui", desc: "Sites shipped by the community this month, from portfolios to full dashboards.", cta: "View showcase" },
];

const HERO_VARIANTS = {
  enter: (d: number) => ({ x: d * 48, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d * -48, opacity: 0 }),
};

export function HeroFullscreenSlider() {
  const t = useT(SOFT);
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = useCallback((d: number) => setIndex(([i]) => [mod(i + d, HERO_SLIDES.length), d]), []);
  useEffect(() => {
    HERO_SLIDES.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 720, 480);
    });
  }, []);
  const s = HERO_SLIDES[index];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Featured" aria-roledescription="carousel">
      <div className="relative h-96 overflow-hidden rounded-md border border-border shadow-sm">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={s.seed}
            custom={dir}
            variants={HERO_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={t}
            className="absolute inset-0"
          >
            <img src={img(s.seed, 720, 480)} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-black/25" aria-hidden />
            <div className="absolute inset-0 flex items-center justify-center p-5">
              <div className="w-full max-w-[15rem] rounded-md border border-white/25 bg-background/75 p-5 shadow-lg backdrop-blur-md sm:max-w-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{s.eyebrow}</span>
                <h3 className="mt-1.5 text-lg font-bold leading-tight text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{s.desc}</p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
                  {s.cta}
                  <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2.2} />
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <CircleBtn onClick={() => go(-1)} label="Previous slide" className="absolute left-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <CircleBtn onClick={() => go(1)} label="Next slide" className="absolute right-3 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <div className="absolute inset-x-0 bottom-3 z-10">
          <Dots count={HERO_SLIDES.length} index={index} onPick={(i) => setIndex(([c]) => [i, i > c ? 1 : -1])} />
        </div>
      </div>
    </section>
  );
}

/* v33 PricingPlanSlider - plans grid on desktop, snap-scroll one-card carousel with dots on mobile */
const PLANS = [
  { name: "Starter", price: "$0", per: "forever", blurb: "For trying things out.", features: ["40 core components", "Light + dark themes", "Community support"], cta: "Start free", hot: false },
  { name: "Pro", price: "$18", per: "per month", blurb: "For people shipping solo.", features: ["All 660+ components", "New packs every week", "Figma token sync", "Priority support"], cta: "Go Pro", hot: true },
  { name: "Team", price: "$49", per: "per month", blurb: "For product teams.", features: ["Everything in Pro", "5 seats included", "Shared token libraries", "SSO + audit log"], cta: "Contact sales", hot: false },
];

export function PricingPlanSlider() {
  const scRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    const el = scRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    if (!card) return;
    const w = card.clientWidth + 12;
    setActive(clamp(Math.round(el.scrollLeft / w), 0, PLANS.length - 1));
  };
  const jump = (i: number) => {
    const el = scRef.current;
    const card = el?.querySelector("article");
    if (!el || !card) return;
    el.scrollTo({ left: i * (card.clientWidth + 12), behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Pricing plans" aria-roledescription="carousel">
      <div
        ref={scRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:snap-none sm:grid-cols-3 sm:overflow-visible"
      >
        {PLANS.map((pl) => (
          <article
            key={pl.name}
            className={`relative flex w-[82%] shrink-0 snap-center flex-col rounded-md border bg-card p-4 shadow-sm sm:w-auto ${
              pl.hot ? "border-primary ring-1 ring-primary" : "border-border"
            }`}
          >
            {pl.hot && (
              <span className="absolute -top-2.5 left-3 rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-primary-foreground">
                Most popular
              </span>
            )}
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-foreground">{pl.name}</h3>
              <span className="text-[10px] text-muted-foreground">{pl.blurb}</span>
            </div>
            <p className="mt-2">
              <span className="text-2xl font-bold tabular-nums text-foreground">{pl.price}</span>
              <span className="ml-1 text-[10px] text-muted-foreground">{pl.per}</span>
            </p>
            <ul className="mt-3 flex-1 space-y-1.5">
              {pl.features.map((f) => (
                <li key={f} className="flex items-start gap-1.5 text-[11px] text-foreground">
                  <HugeiconsIcon icon={Tick01Icon} size={12} className="mt-px shrink-0 text-primary" />
                  <span className="min-w-0">{f}</span>
                </li>
              ))}
            </ul>
            <span
              className={`mt-4 inline-flex items-center justify-center rounded-md px-3 py-1.5 text-[11px] font-semibold ${
                pl.hot ? "bg-primary text-primary-foreground" : "border border-border bg-muted text-foreground"
              }`}
            >
              {pl.cta}
            </span>
          </article>
        ))}
      </div>
      <div className="mt-3 sm:hidden">
        <Dots count={PLANS.length} index={active} onPick={jump} />
      </div>
    </section>
  );
}


/* v34 SyncedCompareCarousel - photo stage and spec card move in sync from one index */
const SYNC_ITEMS = [
  { seed: "goat-lake", title: "Alpine lake", spec: { label: "Elevation", value: "1,812 m" }, spec2: { label: "Best light", value: "06:00 - 07:30" } },
  { seed: "goat-dunes", title: "Desert dunes", spec: { label: "Elevation", value: "264 m" }, spec2: { label: "Best light", value: "17:40 - 19:00" } },
  { seed: "goat-coast", title: "North coast", spec: { label: "Elevation", value: "12 m" }, spec2: { label: "Best light", value: "05:50 - 07:00" } },
  { seed: "goat-forest", title: "Pine forest", spec: { label: "Elevation", value: "940 m" }, spec2: { label: "Best light", value: "all day, overcast" } },
];

export function SyncedCompareCarousel() {
  const t = useT();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = useCallback((d: number) => setIndex(([i]) => [mod(i + d, SYNC_ITEMS.length), d]), []);
  useEffect(() => {
    SYNC_ITEMS.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 640, 400);
    });
  }, []);
  const it = SYNC_ITEMS[index];
  return (
    <section className="w-full max-w-xl select-none" aria-label="Location scout" aria-roledescription="carousel">
      <div className="relative overflow-hidden rounded-md border border-border shadow-sm">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div key={it.seed} custom={dir} variants={PAGE_VARIANTS} initial="enter" animate="center" exit="exit" transition={t}>
            <img src={img(it.seed, 640, 400)} alt={it.title} draggable={false} className="aspect-[8/5] w-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <CircleBtn onClick={() => go(-1)} label="Previous location" className="absolute left-2.5 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <CircleBtn onClick={() => go(1)} label="Next location" className="absolute right-2.5 top-1/2 z-10 h-8 w-8 -translate-y-1/2 bg-card/90">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
      </div>
      <div className="mt-2 overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={it.seed}
            custom={dir}
            variants={PAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={t}
            className="flex items-center justify-between gap-3 px-3.5 py-3"
            aria-live="polite"
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-foreground">{it.title}</span>
              <span className="block text-[10px] tabular-nums text-muted-foreground">{pad2(index + 1)} / {pad2(SYNC_ITEMS.length)}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[9px] uppercase tracking-wide text-muted-foreground">{it.spec.label}</span>
              <span className="block text-xs font-semibold tabular-nums text-foreground">{it.spec.value}</span>
            </span>
            <span className="shrink-0 text-right">
              <span className="block text-[9px] uppercase tracking-wide text-muted-foreground">{it.spec2.label}</span>
              <span className="block text-xs font-semibold tabular-nums text-foreground">{it.spec2.value}</span>
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-3">
        <Dots count={SYNC_ITEMS.length} index={index} onPick={(i) => setIndex(([c]) => [i, i > c ? 1 : -1])} />
      </div>
    </section>
  );
}

/* v35 TeamFlipCarousel - team cards that flip to reveal a bio; peek carousel with chevrons */
const TEAM = [
  { seed: "goat-av-1", name: "Mara Ives", role: "Design systems", bio: "Ex-Northwind. Keeps the token file honest and the radii at 10." },
  { seed: "goat-av-2", name: "Tomás Ribeiro", role: "Motion", bio: "Springs over tweens. If it can't be interrupted, it doesn't ship." },
  { seed: "goat-av-3", name: "Priya Nair", role: "Founder", bio: "Writes the release notes, deletes more components than she adds." },
  { seed: "goat-av-4", name: "Jonas Weber", role: "Accessibility", bio: "Keyboard-first. Tests everything with the display asleep." },
];

export function TeamFlipCarousel() {
  const t = useT();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const [flipped, setFlipped] = useState(false);
  const go = useCallback((d: number) => {
    setFlipped(false);
    setIndex(([i]) => [mod(i + d, TEAM.length), d]);
  }, []);
  useEffect(() => {
    TEAM.forEach((m) => {
      const im = new Image();
      im.src = img(m.seed, 400, 480);
    });
  }, []);
  const m = TEAM[index];
  return (
    <section className="w-full max-w-xs select-none" aria-label="Team" aria-roledescription="carousel">
      <div className="relative h-72 overflow-hidden rounded-md" style={{ perspective: 900 }}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.button
            key={m.seed}
            type="button"
            custom={dir}
            variants={PAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={t}
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            aria-label={flipped ? `Hide ${m.name}'s bio` : `Show ${m.name}'s bio`}
            className="absolute inset-0 cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.span
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={t}
              style={{ transformStyle: "preserve-3d" }}
              className="absolute inset-0 block"
            >
              <span className="absolute inset-0 block overflow-hidden rounded-md border border-border bg-card shadow-sm" style={{ backfaceVisibility: "hidden" }}>
                <img src={img(m.seed, 400, 480)} alt={m.name} draggable={false} className="h-full w-full object-cover" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2.5 pt-8">
                  <span className="min-w-0 truncate text-xs font-semibold text-white">{m.name}</span>
                  <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{m.role}</span>
                </span>
              </span>
              <span
                className="absolute inset-0 flex flex-col justify-center gap-2 rounded-md border border-border bg-card p-5 shadow-sm"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <span className="text-sm font-bold text-foreground">{m.name}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-primary">{m.role}</span>
                <span className="text-xs leading-relaxed text-muted-foreground">{m.bio}</span>
                <span className="mt-1 text-[10px] text-muted-foreground">Tap to flip back</span>
              </span>
            </motion.span>
          </motion.button>
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <CircleBtn onClick={() => go(-1)} label="Previous member" className="h-8 w-8">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <Dots count={TEAM.length} index={index} onPick={(i) => { setFlipped(false); setIndex(([c]) => [i, i > c ? 1 : -1]); }} />
        <CircleBtn onClick={() => go(1)} label="Next member" className="h-8 w-8">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}

/* v36 OnboardingSlides - user-paced tour: icon, title, body, Back/Next/Skip, progress, final CTA */
const TOUR = [
  { icon: DragDropIcon, title: "Drag anything", body: "Every strip, deck and carousel responds to a real drag, with springs when you let go." },
  { icon: FavouriteIcon, title: "Save your set", body: "Star the components you use every week and they stay pinned at the top of the catalog." },
  { icon: PlayIcon, title: "Preview motion live", body: "Every variant page runs the real thing. What you record is what ships." },
  { icon: Tick01Icon, title: "You are set", body: "That is the whole tour. The library is yours - paste a file and start building." },
];

export function OnboardingSlides() {
  const t = useT();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const [done, setDone] = useState(false);
  const last = index === TOUR.length - 1;
  const go = (d: number) => setIndex(([i]) => [clamp(i + d, 0, TOUR.length - 1), d]);
  const s = TOUR[index];
  if (done) {
    return (
      <section className="w-full max-w-sm select-none" aria-label="Welcome">
        <div className="flex h-72 flex-col items-center justify-center gap-2 rounded-md border border-border bg-card p-6 text-center shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Tick01Icon} size={20} />
          </span>
          <p className="text-sm font-bold text-foreground">Welcome aboard</p>
          <p className="text-xs text-muted-foreground">The catalog is ready when you are.</p>
          <button type="button" onClick={() => { setDone(false); setIndex([0, -1]); }} className="mt-2 rounded-md border border-border bg-muted px-3 py-1.5 text-[11px] font-semibold text-foreground">
            Replay tour
          </button>
        </div>
      </section>
    );
  }
  return (
    <section className="w-full max-w-sm select-none" aria-label="Onboarding tour" aria-roledescription="carousel">
      <div className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between px-3.5 pt-3">
          <Dots count={TOUR.length} index={index} onPick={(i) => setIndex(([c]) => [i, i > c ? 1 : -1])} />
          <button type="button" onClick={() => setDone(true)} className="text-[11px] font-semibold text-muted-foreground hover:text-foreground">
            Skip
          </button>
        </div>
        <div className="min-h-[11.5rem]" aria-live="polite">
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -36 }}
              transition={t}
              className="flex flex-col items-center gap-2 px-6 pb-4 pt-5 text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <HugeiconsIcon icon={s.icon} size={20} />
              </span>
              <p className="text-sm font-bold text-foreground">{s.title}</p>
              <p className="text-xs leading-relaxed text-muted-foreground">{s.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border px-3.5 py-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            className="rounded-md border border-border bg-card px-3 py-1.5 text-[11px] font-semibold text-foreground disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => (last ? setDone(true) : go(1))}
            className="rounded-md bg-primary px-4 py-1.5 text-[11px] font-semibold text-primary-foreground"
          >
            {last ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}


/* v37 EventsCarousel - upcoming event cards, snap-scroll with chevrons */
const EVENTS = [
  { day: "05", mon: "Dec", title: "Design systems clinic", venue: "Online", tag: "Workshop" },
  { day: "09", mon: "Dec", title: "Motion deep-dive: springs", venue: "Bengaluru", tag: "Meetup" },
  { day: "12", mon: "Dec", title: "v3.2 launch stream", venue: "Online", tag: "Release" },
  { day: "18", mon: "Dec", title: "Community showcase", venue: "Online", tag: "Showcase" },
];

export function EventsCarousel() {
  const scRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const step = (d: number) => {
    const el = scRef.current;
    if (el) el.scrollBy({ left: d * (el.clientWidth * 0.78), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <section className="w-full max-w-xl select-none" aria-label="Upcoming events" aria-roledescription="carousel">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-muted-foreground">December</p>
        <div className="flex gap-1.5">
          <CircleBtn onClick={() => step(-1)} label="Scroll events back" className="h-7 w-7">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
          </CircleBtn>
          <CircleBtn onClick={() => step(1)} label="Scroll events forward" className="h-7 w-7">
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
          </CircleBtn>
        </div>
      </div>
      <div ref={scRef} className="mt-2 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {EVENTS.map((e) => (
          <article key={e.title} className="flex w-[72%] shrink-0 snap-start gap-3 rounded-md border border-border bg-card p-3 shadow-sm sm:w-[46%]">
            <span className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-md bg-primary/10">
              <span className="text-sm font-bold tabular-nums leading-none text-primary">{e.day}</span>
              <span className="mt-0.5 text-[8px] font-bold uppercase tracking-wide text-primary">{e.mon}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-bold text-foreground">{e.title}</span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">{e.venue}</span>
              <span className="mt-1.5 inline-block rounded-full border border-border bg-muted px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-muted-foreground">{e.tag}</span>
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

/* v38 ChaptersCarousel - book-style chapters: cover stays, chapter slides, reading progress */
const CHAPTERS = [
  { n: 1, title: "The lower gate", body: "Every trail starts with a decision to leave the car. Mine took twenty minutes and two coffees." },
  { n: 2, title: "Yellow blazes", body: "The marks appear on pine bark every hundred metres, faded to the colour of old parchment." },
  { n: 3, title: "The false summit", body: "The antenna is not the top. The cairn is. The mountain keeps this joke for everyone." },
  { n: 4, title: "Down by dusk", body: "Descents are where knees file complaints. The coast road lights came on as I reached the van." },
];

export function ChaptersCarousel() {
  const t = useT();
  const [[index, dir], setIndex] = useState<[number, number]>([0, 0]);
  const go = (d: number) => setIndex(([i]) => [clamp(i + d, 0, CHAPTERS.length - 1), d]);
  const ch = CHAPTERS[index];
  const pct = ((index + 1) / CHAPTERS.length) * 100;
  return (
    <section className="w-full max-w-md select-none" aria-label="Trail journal" aria-roledescription="carousel">
      <div className="flex gap-3 rounded-md border border-border bg-card p-3.5 shadow-sm">
        <span className="flex w-16 shrink-0 flex-col items-center justify-center rounded-md bg-primary/10 py-3">
          <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Trail</span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-primary">Notes</span>
        </span>
        <div className="min-h-[7.5rem] min-w-0 flex-1" aria-live="polite">
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.div
              key={ch.n}
              custom={dir}
              initial={{ opacity: 0, x: dir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -28 }}
              transition={t}
            >
              <span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">Chapter {ch.n}</span>
              <p className="mt-0.5 text-sm font-bold text-foreground">{ch.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{ch.body}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-3">
        <CircleBtn onClick={() => go(-1)} label="Previous chapter" className="h-8 w-8" >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
        <div className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="h-full rounded-full bg-primary" animate={{ width: pct + "%" }} transition={t} />
        </div>
        <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{ch.n} / {CHAPTERS.length}</span>
        <CircleBtn onClick={() => go(1)} label="Next chapter" className="h-8 w-8">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </CircleBtn>
      </div>
    </section>
  );
}


/* v39 TabbedMenuCarousel - course tabs switch a snap-scroll row of dish cards */
const MENU: Record<string, { name: string; desc: string; price: string }[]> = {
  Starters: [
    { name: "Charred corn soup", desc: "Smoked chilli oil, lime crema", price: "240" },
    { name: "Beetroot carpaccio", desc: "Goat cheese, candied walnut", price: "280" },
    { name: "Prawn toast", desc: "Sesame, spring onion, yuzu mayo", price: "320" },
  ],
  Mains: [
    { name: "Malabar fish curry", desc: "Seer fish, coconut, curry leaf", price: "540" },
    { name: "Jackfruit biryani", desc: "Seeraga samba rice, raita", price: "420" },
    { name: "Wood-fired chicken", desc: "12-hour marinade, ghee rice", price: "480" },
  ],
  Desserts: [
    { name: "Tender coconut pudding", desc: "Palm sugar, toasted coconut", price: "260" },
    { name: "Filter coffee affogato", desc: "Bean-to-cup, vanilla bean", price: "220" },
    { name: "Jaggery cheesecake", desc: "Cardamom crumb", price: "290" },
  ],
};

export function TabbedMenuCarousel() {
  const cats = Object.keys(MENU);
  const [cat, setCat] = useState(cats[0]);
  const scRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pick = (c: string) => {
    setCat(c);
    scRef.current?.scrollTo({ left: 0, behavior: "auto" });
  };
  return (
    <section className="w-full max-w-xl select-none" aria-label="Menu">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Courses">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => pick(c)}
            className={`relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
              cat === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat === c && <motion.span layoutId="menu-tab-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-primary" aria-hidden />}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <div ref={scRef} className="mt-2.5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MENU[cat].map((d) => (
          <article key={d.name} className="flex w-[78%] shrink-0 snap-start items-center justify-between gap-3 rounded-md border border-border bg-card p-3.5 shadow-sm sm:w-[58%]">
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold text-foreground">{d.name}</span>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{d.desc}</span>
            </span>
            <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">₹{d.price}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

/* v40 ArticlePeekCarousel - centered article card with peeking neighbors, snap + scale focus */
const ARTICLES = [
  { seed: "goat-forest", tag: "Field notes", title: "Why every trail journal needs a bad day", time: "6 min" },
  { seed: "goat-peak", tag: "Gear", title: "The three-layer system, explained by a cold person", time: "9 min" },
  { seed: "goat-coast", tag: "Routes", title: "Coast road in four days, without rushing", time: "12 min" },
  { seed: "goat-cafe", tag: "Food", title: "What to eat within reach of the trailhead", time: "5 min" },
  { seed: "goat-museum", tag: "Craft", title: "Notebooks that survive a monsoon pocket", time: "4 min" },
];

export function ArticlePeekCarousel() {
  const scRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const reduce = useReducedMotion();
  const onScroll = () => {
    const el = scRef.current;
    if (!el) return;
    const card = el.querySelector("article");
    if (!card) return;
    setIdx(clamp(Math.round(el.scrollLeft / (card.clientWidth + 10)), 0, ARTICLES.length - 1));
  };
  const jump = (i: number) => {
    const el = scRef.current;
    const card = el?.querySelector("article");
    if (!el || !card) return;
    el.scrollTo({ left: i * (card.clientWidth + 10), behavior: reduce ? "auto" : "smooth" });
  };
  useEffect(() => {
    ARTICLES.forEach((a) => {
      const im = new Image();
      im.src = img(a.seed, 440, 240);
    });
  }, []);
  return (
    <section className="w-full max-w-xl select-none" aria-label="Latest articles" aria-roledescription="carousel">
      <div ref={scRef} onScroll={onScroll} className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-[12%] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ARTICLES.map((a, i) => (
          <article
            key={a.seed}
            className={`w-[76%] shrink-0 snap-center overflow-hidden rounded-md border bg-card shadow-sm transition-all duration-300 ${
              i === idx ? "scale-100 border-border opacity-100" : "scale-[0.94] border-border/60 opacity-70"
            }`}
          >
            <img src={img(a.seed, 440, 240)} alt="" draggable={false} className="aspect-[16/9] w-full object-cover" />
            <div className="p-3">
              <span className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-bold uppercase tracking-wide text-primary">{a.tag}</span>
                <span className="shrink-0 text-[9px] tabular-nums text-muted-foreground">{a.time}</span>
              </span>
              <p className="mt-1 text-xs font-bold leading-snug text-foreground">{a.title}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-3">
        <Dots count={ARTICLES.length} index={idx} onPick={jump} />
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 41. BookshelfCarousel - typographic covers, reading progress        */
/* ------------------------------------------------------------------ */

type Book = { title: string; author: string; genre: string; pct: number | null; state: "Reading" | "Finished" | "Queued"; tone: string };

const BOOKS: Book[] = [
  { title: "The Design of Everyday Things", author: "Don Norman", genre: "Design", pct: 68, state: "Reading", tone: "bg-card" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Psychology", pct: null, state: "Finished", tone: "bg-accent" },
  { title: "A Pattern Language", author: "Christopher Alexander", genre: "Architecture", pct: 22, state: "Reading", tone: "bg-muted" },
  { title: "The Timeless Way of Building", author: "Christopher Alexander", genre: "Architecture", pct: null, state: "Queued", tone: "bg-card" },
  { title: "Notes on the Synthesis of Form", author: "Christopher Alexander", genre: "Method", pct: null, state: "Queued", tone: "bg-accent" },
  { title: "Interaction of Color", author: "Josef Albers", genre: "Art", pct: 41, state: "Reading", tone: "bg-muted" },
  { title: "The Elements of Typographic Style", author: "Robert Bringhurst", genre: "Type", pct: null, state: "Finished", tone: "bg-card" },
];

function BookCover({ book }: { book: Book }) {
  return (
    <div className="group w-36 shrink-0 snap-start sm:w-40">
      <div className={`flex aspect-[2/3] flex-col justify-between rounded-md border border-border p-3 shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 ${book.tone}`}>
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground">{book.genre}</p>
          <span className="mt-1.5 block h-px w-6 bg-primary/50" />
          <p className="mt-1.5 text-[13px] font-bold leading-snug text-foreground">{book.title}</p>
        </div>
        <p className="truncate text-[10px] font-medium text-muted-foreground">{book.author}</p>
      </div>
      <div className="mt-2 flex items-center gap-2">
        {book.state === "Reading" && book.pct !== null ? (
          <>
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full rounded-full bg-primary" style={{ width: `${book.pct}%` }} />
            </span>
            <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">{book.pct}%</span>
          </>
        ) : (
          <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${book.state === "Finished" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
            {book.state === "Finished" && <HugeiconsIcon icon={Tick01Icon} size={10} />}
            {book.state}
          </span>
        )}
      </div>
    </div>
  );
}

export function BookshelfCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const reading = BOOKS.filter((b) => b.state === "Reading").length;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Bookshelf carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Reading now</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{reading} in progress · {BOOKS.length} on the shelf</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll books back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll books forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BOOKS.map((b) => <BookCover key={b.title} book={b} />)}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 42. KanbanBoardCarousel - snap columns of task cards                */
/* ------------------------------------------------------------------ */

type KanbanCard = { title: string; tag: string; due: string; who: string };
type KanbanCol = { name: string; cards: KanbanCard[] };

const KANBAN: KanbanCol[] = [
  {
    name: "To do",
    cards: [
      { title: "Empty states for the bills page", tag: "Design", due: "Mon", who: "BM" },
      { title: "Rate-limit the invite endpoint", tag: "Backend", due: "Tue", who: "AK" },
      { title: "Write the changelog for 2.4", tag: "Docs", due: "Wed", who: "BM" },
      { title: "Pick a cover for the launch post", tag: "Marketing", due: "Thu", who: "RS" },
    ],
  },
  {
    name: "In progress",
    cards: [
      { title: "Kanban carousel component", tag: "Frontend", due: "Today", who: "BM" },
      { title: "Webhook retries with backoff", tag: "Backend", due: "Today", who: "AK" },
      { title: "Onboarding copy pass", tag: "Content", due: "Tomorrow", who: "RS" },
    ],
  },
  {
    name: "Done",
    cards: [
      { title: "Ship dark-mode tokens", tag: "Frontend", due: "Done", who: "BM" },
      { title: "Fix timezone drift in reports", tag: "Backend", due: "Done", who: "AK" },
      { title: "Quarterly pricing review", tag: "Ops", due: "Done", who: "RS" },
    ],
  },
];

export function KanbanBoardCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByCol = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const total = KANBAN.reduce((n, c) => n + c.cards.length, 0);
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Kanban board carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Sprint 24</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{total} tasks · ends Friday</p>
        </div>
        <div className="flex shrink-0 gap-2 sm:hidden">
          <CircleBtn onClick={() => scrollByCol(-1)} label="Scroll board back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByCol(1)} label="Scroll board forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {KANBAN.map((col) => (
          <div key={col.name} className="w-[82%] shrink-0 snap-start rounded-md border border-border bg-muted/40 p-2.5 sm:w-64">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-[11px] font-bold uppercase tracking-wide text-foreground">{col.name}</span>
              <span className="rounded-full bg-background px-2 py-0.5 text-[10px] font-semibold tabular-nums text-muted-foreground">{col.cards.length}</span>
            </div>
            <div className="flex flex-col gap-2">
              {col.cards.map((card) => (
                <div key={card.title} className="rounded-md border border-border bg-card p-3 shadow-sm">
                  <p className="text-xs font-semibold leading-snug text-foreground">{card.title}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{card.tag}</span>
                    <span className="flex items-center gap-1.5">
                      <span className={`text-[10px] font-medium ${card.due === "Done" ? "text-primary" : "text-muted-foreground"}`}>{card.due}</span>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[8px] font-bold text-primary">{card.who}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 43. FontPairingCarousel - type specimen cards, snap scroll          */
/* ------------------------------------------------------------------ */

type Pairing = { name: string; display: string; body: string; use: string; sample: string; tone: string };

const PAIRINGS: Pairing[] = [
  { name: "Editorial serif + grotesk", display: "Fraunces", body: "Inter", use: "Longform features", sample: "The slow web is still worth reading.", tone: "bg-card" },
  { name: "Mono accents + humanist", display: "IBM Plex Mono", body: "Source Sans", use: "Docs and dashboards", sample: "Ship small, ship often, measure twice.", tone: "bg-accent" },
  { name: "Slab headline + geometric", display: "Zilla Slab", body: "Work Sans", use: "Marketing pages", sample: "Tools that stay out of the way.", tone: "bg-muted" },
  { name: "Oldstyle + neo-grotesk", display: "Cormorant", body: "Archivo", use: "Portfolios", sample: "Every grid tells a story.", tone: "bg-card" },
  { name: "Condensed + text serif", display: "Oswald", body: "Lora", use: "News and blogs", sample: "Deadlines make type honest.", tone: "bg-accent" },
];

export function FontPairingCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Font pairing carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Pairings that work</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{PAIRINGS.length} tested combos · all open source</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll pairings back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll pairings forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PAIRINGS.map((p) => (
          <article key={p.name} className={`flex w-56 shrink-0 snap-start flex-col rounded-md border border-border p-4 shadow-sm sm:w-64 ${p.tone}`}>
            <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground">{p.use}</p>
            <p className="mt-2 text-[15px] font-bold leading-snug text-foreground">{p.sample}</p>
            <p className="mt-2 font-mono text-[10px] text-muted-foreground">{p.sample}</p>
            <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-2.5">
              <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{p.display} + {p.body}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 44. DateStripCarousel - scrollable day picker with prices           */
/* ------------------------------------------------------------------ */

type DayCell = { dow: string; day: number; mon: string; price: string | null };

const DAYS: DayCell[] = [
  { dow: "Sun", day: 29, mon: "Nov", price: "\u20B94,120" },
  { dow: "Mon", day: 30, mon: "Nov", price: "\u20B93,480" },
  { dow: "Tue", day: 1, mon: "Dec", price: "\u20B93,190" },
  { dow: "Wed", day: 2, mon: "Dec", price: "\u20B93,260" },
  { dow: "Thu", day: 3, mon: "Dec", price: "\u20B93,540" },
  { dow: "Fri", day: 4, mon: "Dec", price: "\u20B94,780" },
  { dow: "Sat", day: 5, mon: "Dec", price: "\u20B95,340" },
  { dow: "Sun", day: 6, mon: "Dec", price: "\u20B94,960" },
  { dow: "Mon", day: 7, mon: "Dec", price: "\u20B93,610" },
  { dow: "Tue", day: 8, mon: "Dec", price: "\u20B93,320" },
];

export function DateStripCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(2);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };
  const chosen = DAYS[sel];
  return (
    <section className="w-full max-w-xl select-none" aria-label="Date picker carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Pick a travel day</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Bengaluru to Kochi · lowest fares per day</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll days back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll days forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DAYS.map((d, i) => {
          const active = i === sel;
          return (
            <button
              key={`${d.mon}-${d.day}`}
              type="button"
              onClick={() => setSel(i)}
              aria-pressed={active}
              className={`flex w-[4.4rem] shrink-0 snap-start flex-col items-center gap-0.5 rounded-md border px-2 py-2.5 transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
            >
              <span className={`text-[9px] font-semibold uppercase tracking-wide ${active ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{d.dow} · {d.mon}</span>
              <span className="text-lg font-bold tabular-nums leading-none">{d.day}</span>
              <span className={`text-[10px] font-semibold tabular-nums ${active ? "text-primary-foreground" : "text-primary"}`}>{d.price}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-muted-foreground" aria-live="polite">
        {chosen.dow} {chosen.day} {chosen.mon} · from {chosen.price} · 2 seats at this fare
      </p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 45. CourseModulesCarousel - curriculum modules, snap scroll         */
/* ------------------------------------------------------------------ */

type Module = { n: string; title: string; lessons: number; mins: number; done: number };

const MODULES: Module[] = [
  { n: "01", title: "Foundations of layout", lessons: 6, mins: 42, done: 6 },
  { n: "02", title: "Spacing systems", lessons: 5, mins: 35, done: 3 },
  { n: "03", title: "Type scales", lessons: 4, mins: 28, done: 0 },
  { n: "04", title: "Color tokens", lessons: 7, mins: 51, done: 0 },
  { n: "05", title: "Motion basics", lessons: 5, mins: 38, done: 0 },
];

export function CourseModulesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const doneTotal = MODULES.reduce((n, m) => n + m.done, 0);
  const lessonTotal = MODULES.reduce((n, m) => n + m.lessons, 0);
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Course modules carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Interface Design Basics</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{doneTotal} of {lessonTotal} lessons done</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll modules back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll modules forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MODULES.map((m) => {
          const pct = Math.round((m.done / m.lessons) * 100);
          const finished = m.done === m.lessons;
          return (
            <article key={m.n} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm sm:w-52">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-muted-foreground">{m.n}</span>
                {finished && <HugeiconsIcon icon={Tick01Icon} size={14} className="text-primary" />}
              </div>
              <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{m.title}</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{m.lessons} lessons · {m.mins} min</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                  <span className={`block h-full rounded-full ${pct > 0 ? "bg-primary" : ""}`} style={{ width: `${Math.max(pct, 0)}%` }} />
                </span>
                <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">{finished ? "Done" : pct > 0 ? `${pct}%` : "New"}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 46. HomeControlsCarousel - smart home device toggles                */
/* ------------------------------------------------------------------ */

type Device = { name: string; room: string; detail: string; on: boolean };

const INITIAL_DEVICES: Device[] = [
  { name: "Ceiling fan", room: "Bedroom", detail: "Speed 2", on: true },
  { name: "Desk lamp", room: "Study", detail: "Warm 40%", on: true },
  { name: "Air purifier", room: "Living room", detail: "Auto mode", on: false },
  { name: "Night light", room: "Hallway", detail: "Dim 10%", on: false },
  { name: "Water heater", room: "Bathroom", detail: "62 C", on: true },
];

export function HomeControlsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const toggle = (i: number) => setDevices((prev) => prev.map((d, j) => (j === i ? { ...d, on: !d.on } : d)));
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const onCount = devices.filter((d) => d.on).length;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Home controls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Home</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground" aria-live="polite">{onCount} of {devices.length} devices on</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll devices back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll devices forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {devices.map((d, i) => (
          <article key={d.name} className={`flex w-40 shrink-0 snap-start flex-col justify-between rounded-md border p-3.5 shadow-sm transition-colors ${d.on ? "border-primary/40 bg-card" : "border-border bg-muted/40"}`}>
            <div className="flex items-start justify-between gap-2">
              <span className={`h-2 w-2 rounded-full ${d.on ? "bg-primary" : "bg-border"}`} aria-hidden="true" />
              <button
                type="button"
                role="switch"
                aria-checked={d.on}
                aria-label={`${d.name} power`}
                onClick={() => toggle(i)}
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${d.on ? "bg-primary" : "bg-border"}`}
              >
                <span className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all" style={{ left: d.on ? 18 : 2 }} />
              </button>
            </div>
            <div className="mt-4">
              <p className="text-xs font-bold text-foreground">{d.name}</p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{d.room} · {d.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 47. LanguagePhrasesCarousel - phrase of the day cards               */
/* ------------------------------------------------------------------ */

type Phrase = { kn: string; latin: string; en: string; cat: string };

const PHRASES: Phrase[] = [
  { kn: "\u0CA8\u0CAE\u0CB8\u0CCD\u0C95\u0CBE\u0CB0", latin: "namaskaara", en: "Hello, greetings", cat: "Basics" },
  { kn: "\u0CA7\u0CA8\u0CCD\u0CAF\u0CB5\u0CBE\u0CA6", latin: "dhanyavaada", en: "Thank you", cat: "Basics" },
  { kn: "\u0CB9\u0CC7\u0C97\u0CBF\u0CA6\u0CCD\u0CA6\u0CC0\u0CB0\u0CBE?", latin: "hegiddiiraa?", en: "How are you?", cat: "Small talk" },
  { kn: "\u0CA4\u0CC1\u0C82\u0CAC\u0CBE \u0C9A\u0CC6\u0CA8\u0CCD\u0CA8\u0CBE\u0C97\u0CBF\u0CA6\u0CC6", latin: "tumbaa chennaagide", en: "It is very nice", cat: "Small talk" },
  { kn: "\u0CA8\u0CBE\u0CB3\u0CC6 \u0CAD\u0CC7\u0C9F\u0CBF\u0CAF\u0CBE\u0C97\u0CCB\u0CA3", latin: "naale bhetiyaagona", en: "See you tomorrow", cat: "Farewells" },
  { kn: "\u0C8E\u0CB2\u0CCD\u0CB2\u0C97\u0CC6 \u0CB9\u0CCB\u0C97\u0CAC\u0CC7\u0C95\u0CC1?", latin: "ellage hogabeku?", en: "Which way should I go?", cat: "Travel" },
];

export function LanguagePhrasesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Kannada phrases carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Kannada, a little at a time</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{PHRASES.length} phrases for the week</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll phrases back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll phrases forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PHRASES.map((p) => (
          <article key={p.latin} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm sm:w-56">
            <span className="w-fit rounded-full bg-muted px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{p.cat}</span>
            <p className="mt-3 text-xl font-bold leading-snug text-foreground">{p.kn}</p>
            <p className="mt-1 font-mono text-[11px] text-primary">{p.latin}</p>
            <p className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">{p.en}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 48. ServiceLogCarousel - vehicle service history cards              */
/* ------------------------------------------------------------------ */

type ServiceEntry = { date: string; item: string; km: string; cost: string; note?: string };

const SERVICE_LOG: ServiceEntry[] = [
  { date: "12 Nov 26", item: "Engine oil + filter", km: "18,240 km", cost: "\u20B92,150" },
  { date: "03 Aug 26", item: "Brake pads, front", km: "15,860 km", cost: "\u20B93,400", note: "Squeal reported" },
  { date: "21 Apr 26", item: "General service", km: "12,300 km", cost: "\u20B94,800" },
  { date: "09 Jan 26", item: "Chain clean + lube", km: "9,940 km", cost: "\u20B9450" },
  { date: "17 Oct 25", item: "New tyres, pair", km: "7,120 km", cost: "\u20B96,200", note: "Switched to touring" },
];

export function ServiceLogCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const total = SERVICE_LOG.length;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Service log carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Himalayan · KA 05 MJ 4417</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{total} visits on record</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll log back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll log forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SERVICE_LOG.map((s, i) => (
          <article key={s.date} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{s.date}</span>
              <span className="rounded-full bg-muted px-1.5 py-px font-mono text-[9px] font-semibold text-muted-foreground">#{total - i}</span>
            </div>
            <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{s.item}</p>
            {s.note && <p className="mt-1 text-[10px] italic text-muted-foreground">{s.note}</p>}
            <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2.5" style={{ marginTop: "auto" }}>
              <span className="text-[10px] tabular-nums text-muted-foreground">{s.km}</span>
              <span className="text-xs font-bold tabular-nums text-foreground">{s.cost}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 49. PetProfilesCarousel - pet cards with next-vaccine info          */
/* ------------------------------------------------------------------ */

type Pet = { name: string; kind: string; breed: string; age: string; next: string };

const PETS: Pet[] = [
  { name: "Chikki", kind: "Dog", breed: "Indie", age: "3 yrs", next: "Rabies · Jan 12" },
  { name: "Milo", kind: "Cat", breed: "Persian mix", age: "2 yrs", next: "FVRCP · Feb 03" },
  { name: "Ziggy", kind: "Bird", breed: "Budgerigar", age: "1 yr", next: "Wing check · Dec 18" },
  { name: "Thatha", kind: "Dog", breed: "Labrador", age: "9 yrs", next: "Senior panel · Dec 30" },
  { name: "Ponnu", kind: "Cat", breed: "Indie", age: "4 yrs", next: "Dental · Mar 09" },
];

export function PetProfilesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pet profiles carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">The household</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{PETS.length} animals · vaccines tracked</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll pets back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll pets forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PETS.map((p) => (
          <article key={p.name} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-base font-bold text-primary">{p.name[0]}</span>
            <p className="mt-2.5 text-[13px] font-bold text-foreground">{p.name}</p>
            <p className="text-[10px] text-muted-foreground">{p.kind} · {p.breed} · {p.age}</p>
            <p className="mt-2.5 border-t border-border pt-2 text-[10px] font-medium text-muted-foreground">Next: <span className="font-semibold text-foreground">{p.next}</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 50. TrailConditionsCarousel - live-ish trail status cards           */
/* ------------------------------------------------------------------ */

type Trail = { name: string, dist: string, cond: "Open" | "Caution" | "Closed", report: string, diff: string };

const TRAILS: Trail[] = [
  { name: "Kudremukh peak", dist: "11 km", cond: "Open", report: "Dry, leeches gone", diff: "Hard" },
  { name: "Tadiandamol", dist: "8 km", cond: "Open", report: "Misty above 1,400 m", diff: "Moderate" },
  { name: "Kumara Parvatha", dist: "13 km", cond: "Caution", report: "Slippery rock section", diff: "Hard" },
  { name: "Skandagiri", dist: "8 km", cond: "Open", report: "Crowded on weekends", diff: "Easy" },
  { name: "Brahmagiri", dist: "10 km", cond: "Closed", report: "Forest fire watch", diff: "Moderate" },
];

export function TrailConditionsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const open = TRAILS.filter((t) => t.cond === "Open").length;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Trail conditions carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Trail board</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{open} of {TRAILS.length} open · reports this week</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll trails back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll trails forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TRAILS.map((t) => (
          <article key={t.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${t.cond === "Open" ? "bg-primary/10 text-primary" : t.cond === "Caution" ? "bg-accent text-foreground" : "bg-destructive/10 text-destructive"}`}>{t.cond}</span>
              <span className="text-[10px] text-muted-foreground">{t.diff}</span>
            </div>
            <p className="mt-2.5 text-[13px] font-bold leading-snug text-foreground">{t.name}</p>
            <p className="text-[10px] text-muted-foreground">{t.dist} round trip</p>
            <p className="mt-auto border-t border-border pt-2 text-[10px] italic text-muted-foreground" style={{ marginTop: "auto" }}>{t.report}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 51. WatchlistCarousel - film cards with ratings                     */
/* ------------------------------------------------------------------ */

type Film = { title: string; year: string; director: string; mins: string; rating: string; lang: string };

const FILMS: Film[] = [
  { title: "Kantara", year: "2022", director: "Rishab Shetty", mins: "2h 30m", rating: "8.2", lang: "Kannada" },
  { title: "Drishyam", year: "2013", director: "Jeethu Joseph", mins: "2h 40m", rating: "8.3", lang: "Malayalam" },
  { title: "Court", year: "2014", director: "Chaitanya Tamhane", mins: "1h 56m", rating: "7.9", lang: "Marathi" },
  { title: "Super Deluxe", year: "2019", director: "Thiagarajan Kumararaja", mins: "2h 56m", rating: "8.2", lang: "Tamil" },
  { title: "Ee.Ma.Yau.", year: "2018", director: "Lijo Jose Pellissery", mins: "2h 0m", rating: "8.1", lang: "Malayalam" },
];

export function WatchlistCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Film watchlist carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Watchlist, finally</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{FILMS.length} films queued for the holidays</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll films back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll films forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILMS.map((f) => (
          <article key={f.title} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] text-muted-foreground">{f.year}</span>
              <span className="rounded-full bg-primary/10 px-1.5 py-px text-[10px] font-bold tabular-nums text-primary">{f.rating}</span>
            </div>
            <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{f.title}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{f.director}</p>
            <p className="mt-auto border-t border-border pt-2 text-[10px] text-muted-foreground" style={{ marginTop: "auto" }}>{f.mins} · {f.lang}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 52. CoffeeBeansCarousel - roaster shelf cards                       */
/* ------------------------------------------------------------------ */

type Bean = { name: string; estate: string; roast: string; notes: string; price: string };

const BEANS: Bean[] = [
  { name: "Monsoon Malabar", estate: "Coast, Karnataka", roast: "Medium", notes: "Mellow, woody, low acid", price: "\u20B9520" },
  { name: "Baba Budan", estate: "Chikmagalur", roast: "Medium-dark", notes: "Chocolate, jaggery", price: "\u20B9640" },
  { name: "Araku Valley", estate: "Andhra", roast: "Light", notes: "Citrus, floral", price: "\u20B9580" },
  { name: "Wayanad Robusta", estate: "Kerala", roast: "Dark", notes: "Bold, earthy", price: "\u20B9440" },
  { name: "Nilgiri Peaberry", estate: "Tamil Nadu", roast: "Medium", notes: "Bright, sweet finish", price: "\u20B9710" },
];

export function CoffeeBeansCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Coffee beans carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">This season's beans</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">250 g bags · roasted Thursdays</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll beans back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll beans forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BEANS.map((b) => (
          <article key={b.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <span className="w-fit rounded-full bg-muted px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-muted-foreground">{b.roast}</span>
            <p className="mt-2.5 text-[13px] font-bold leading-snug text-foreground">{b.name}</p>
            <p className="text-[10px] text-muted-foreground">{b.estate}</p>
            <p className="mt-2 text-[10px] italic text-muted-foreground">{b.notes}</p>
            <p className="mt-auto flex items-center justify-between border-t border-border pt-2" style={{ marginTop: "auto" }}>
              <span className="text-[9px] uppercase tracking-wide text-muted-foreground">250 g</span>
              <span className="text-xs font-bold tabular-nums text-foreground">{b.price}</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 53. SpiceRackCarousel - spice tins with heat chips                  */
/* ------------------------------------------------------------------ */

type Spice = { name: string; from: string; heat: string; price: string };

const SPICES: Spice[] = [
  { name: "Byadgi chilli", from: "Haveri, Karnataka", heat: "Medium", price: "\u20B9140" },
  { name: "Malabar black pepper", from: "Wayanad, Kerala", heat: "Hot", price: "\u20B9310" },
  { name: "Lakadong turmeric", from: "Jaintia Hills, Meghalaya", heat: "Mild", price: "\u20B9180" },
  { name: "Guntur chilli", from: "Guntur, Andhra", heat: "Extra hot", price: "\u20B9120" },
  { name: "Green cardamom", from: "Idukki, Kerala", heat: "None", price: "\u20B9520" },
];

export function SpiceRackCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Spice rack carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">The spice rack</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{SPICES.length} tins, prices per 100 g</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll spices back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll spices forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SPICES.map((s) => (
          <article key={s.name} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <span className={`self-start rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${s.heat === "Extra hot" || s.heat === "Hot" ? "bg-destructive/10 text-destructive" : s.heat === "Medium" ? "bg-accent text-foreground" : "bg-primary/10 text-primary"}`}>{s.heat}</span>
            <p className="mt-2.5 text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.from}</p>
            <p className="mt-auto border-t border-border pt-2 text-xs font-bold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.price}<span className="text-[10px] font-normal text-muted-foreground"> /100 g</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 54. StreetFoodCarousel - stall dishes with veg marks                */
/* ------------------------------------------------------------------ */

type Dish = { name: string; city: string; price: string; veg: boolean };

const DISHES: Dish[] = [
  { name: "Benne dosa", city: "Bengaluru", price: "\u20B960", veg: true },
  { name: "Vada pav", city: "Mumbai", price: "\u20B920", veg: true },
  { name: "Kathi roll", city: "Kolkata", price: "\u20B990", veg: false },
  { name: "Poha jalebi", city: "Indore", price: "\u20B940", veg: true },
  { name: "Shawarma plate", city: "Hyderabad", price: "\u20B9140", veg: false },
  { name: "Momos, steamed", city: "Gangtok", price: "\u20B980", veg: true },
];

export function StreetFoodCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Street food carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Street food crawl</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{DISHES.length} stalls worth the queue</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll dishes back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll dishes forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DISHES.map((d) => (
          <article key={d.name} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{d.city}</span>
              <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${d.veg ? "border-primary" : "border-destructive"}`} title={d.veg ? "Vegetarian" : "Non-vegetarian"}>
                <span className={`h-1.5 w-1.5 rounded-full ${d.veg ? "bg-primary" : "bg-destructive"}`} />
              </span>
            </div>
            <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{d.name}</p>
            <p className="mt-auto border-t border-border pt-2 text-xs font-bold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{d.price}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 55. MetroLinesCarousel - city metro lines                           */
/* ------------------------------------------------------------------ */

type MetroLine = { name: string; city: string; color: string; stations: number; freq: string; stretch: string };

const METRO_LINES: MetroLine[] = [
  { name: "Green Line", city: "Bengaluru", color: "#16a34a", stations: 32, freq: "6 min", stretch: "Madavara to Silk Institute" },
  { name: "Blue Line", city: "Chennai", color: "#2563eb", stations: 41, freq: "6 min", stretch: "Wimco Nagar to Airport" },
  { name: "Yellow Line", city: "Delhi", color: "#ca8a04", stations: 37, freq: "4 min", stretch: "Samaypur Badli to Millennium City" },
  { name: "Red Line", city: "Mumbai", color: "#dc2626", stations: 17, freq: "8 min", stretch: "Dahisar to Gundavali" },
  { name: "Line 1", city: "Kochi", color: "#0d9488", stations: 24, freq: "7 min", stretch: "Aluva to Tripunithura" },
];

export function MetroLinesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Metro lines carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Metro lines ridden</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{METRO_LINES.length} cities so far</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll lines back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll lines forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {METRO_LINES.map((l) => (
          <article key={l.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: l.color }} />
              <span className="truncate text-[13px] font-bold text-foreground">{l.name}</span>
            </div>
            <p className="mt-1 text-[10px] text-muted-foreground">{l.city} · every {l.freq}</p>
            <p className="mt-2 text-[11px] leading-snug text-foreground">{l.stretch}</p>
            <p className="mt-auto border-t border-border pt-2 text-[10px] tabular-nums text-muted-foreground" style={{ marginTop: "auto" }}>{l.stations} stations</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 56. CricketFormCarousel - batters' recent form                      */
/* ------------------------------------------------------------------ */

type Batter = { name: string; team: string; innings: number[]; avg: string };

const BATTERS: Batter[] = [
  { name: "S. Yadav", team: "Mumbai", innings: [42, 67, 12, 89, 54], avg: "52.8" },
  { name: "R. Gaikwad", team: "Chennai", innings: [71, 8, 46, 63, 29], avg: "43.4" },
  { name: "Y. Jaiswal", team: "Rajasthan", innings: [104, 22, 57, 13, 78], avg: "54.8" },
  { name: "S. Gill", team: "Gujarat", innings: [31, 88, 45, 92, 16], avg: "54.4" },
];

export function CricketFormCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Cricket form carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Form guide</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Last five innings, domestic season</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll batters back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll batters forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BATTERS.map((b) => {
          const max = Math.max(...b.innings);
          return (
            <article key={b.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[13px] font-bold text-foreground">{b.name}</span>
                <span className="shrink-0 text-[10px] text-muted-foreground">{b.team}</span>
              </div>
              <div className="mt-3 flex h-12 items-end gap-1.5">
                {b.innings.map((r, i) => (
                  <span
                    key={i}
                    title={`${r} runs`}
                    className={`flex-1 rounded-sm ${r === max ? "bg-primary" : "bg-primary/30"}`}
                    style={{ height: Math.max(6, Math.round((r / max) * 48)) }}
                  />
                ))}
              </div>
              <div className="mt-1 flex justify-between text-[8px] tabular-nums text-muted-foreground">
                {b.innings.map((r, i) => (<span key={i}>{r}</span>))}
              </div>
              <p className="mt-auto border-t border-border pt-2 text-[10px] text-muted-foreground" style={{ marginTop: "auto" }}>Season avg <span className="font-bold tabular-nums text-foreground">{b.avg}</span></p>
            </article>
          );
        })}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 57. WeekendMarketsCarousel - market day cards                       */
/* ------------------------------------------------------------------ */

type Market = { name: string; day: string; area: string; best: string; timing: string };

const MARKETS: Market[] = [
  { name: "Russell Market", day: "Daily", area: "Shivajinagar", best: "Flowers at dawn", timing: "5 AM to 9 PM" },
  { name: "Sunday Soul Sante", day: "Sun", area: "Whitefield", best: "Bakes and crafts", timing: "10 AM to 8 PM" },
  { name: "Gandhi Bazaar", day: "Daily", area: "Basavanagudi", best: "Fresh greens", timing: "6 AM to 1 PM" },
  { name: "Mapusa Market", day: "Fri", area: "Mapusa, Goa", best: "Spices, chorizo", timing: "8 AM to 6 PM" },
  { name: "Laad Bazaar", day: "Daily", area: "Charminar", best: "Bangles, attar", timing: "11 AM to 11 PM" },
];

export function WeekendMarketsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Weekend markets carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Market days</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{MARKETS.length} markets worth planning around</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll markets back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll markets forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MARKETS.map((m) => (
          <article key={m.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-primary">{m.day}</span>
              <span className="text-[10px] text-muted-foreground">{m.area}</span>
            </div>
            <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{m.name}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Best for {m.best}</p>
            <p className="mt-auto border-t border-border pt-2 text-[10px] tabular-nums text-muted-foreground" style={{ marginTop: "auto" }}>{m.timing}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 58. FolkInstrumentsCarousel - instruments with family chips         */
/* ------------------------------------------------------------------ */

type Instrument = { name: string; region: string; family: string; made: string };

const INSTRUMENTS: Instrument[] = [
  { name: "Chende", region: "Kerala", family: "Percussion", made: "Jackwood, calf hide" },
  { name: "Nadaswaram", region: "Tamil Nadu", family: "Wind", made: "Aacha wood, brass bell" },
  { name: "Dholak", region: "North India", family: "Percussion", made: "Sheesham, goatskin" },
  { name: "Ektara", region: "Bengal", family: "String", made: "Gourd, bamboo, one string" },
  { name: "Kanjira", region: "Karnataka", family: "Percussion", made: "Jackfruit wood, lizard skin" },
  { name: "Algoza", region: "Rajasthan", family: "Wind", made: "Twin bamboo pipes" },
];

export function FolkInstrumentsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Folk instruments carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Folk instrument shelf</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{INSTRUMENTS.length} instruments heard at fairs</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll instruments back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll instruments forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {INSTRUMENTS.map((n) => (
          <article key={n.name} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <span className={`self-start rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide ${n.family === "Percussion" ? "bg-primary/10 text-primary" : n.family === "Wind" ? "bg-accent text-foreground" : "bg-muted text-foreground"}`}>{n.family}</span>
            <p className="mt-2.5 text-[13px] font-bold leading-snug text-foreground">{n.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{n.region}</p>
            <p className="mt-auto border-t border-border pt-2 text-[10px] leading-snug text-muted-foreground" style={{ marginTop: "auto" }}>{n.made}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 59. RadioStationsCarousel - FM station cards                        */
/* ------------------------------------------------------------------ */

type Station = { freq: string; name: string; now: string; genre: string };

const STATIONS: Station[] = [
  { freq: "98.3", name: "Radio Mirchi", now: "Morning drive with RJ Sana", genre: "Bollywood" },
  { freq: "91.1", name: "Radio City", now: "Retro hour, Kishore specials", genre: "Classics" },
  { freq: "94.3", name: "Red FM", now: "Bakra bites and requests", genre: "Comedy" },
  { freq: "92.7", name: "Big FM", now: "City headlines every 30", genre: "Talk" },
  { freq: "104.0", name: "Fever", now: "Non-stop 90s block", genre: "90s" },
];

export function RadioStationsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Radio stations carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Radio01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">On the dial</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{STATIONS.length} FM presets in the car</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll stations back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll stations forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STATIONS.map((s) => (
          <article key={s.freq} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xl font-bold tabular-nums text-foreground">{s.freq}</span>
              <span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">FM</span>
            </div>
            <p className="mt-1 text-[12px] font-semibold text-foreground">{s.name}</p>
            <span className="mt-2 self-start rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-primary">{s.genre}</span>
            <p className="mt-auto border-t border-border pt-2 text-[10px] leading-snug text-muted-foreground" style={{ marginTop: "auto" }}>Now: {s.now}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 60. SeasonalFruitsCarousel - fruits in season with SVG art          */
/* ------------------------------------------------------------------ */

const CP = "hsl(var(--primary))";
const CF = "hsl(var(--foreground))";

function FruitArt({ kind }: { kind: number }) {
  switch (kind % 6) {
    case 0: /* mango */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        <path d="M30 44 C22 30 34 16 52 16 C72 16 88 28 86 42 C84 56 64 62 48 58 C40 56 33 52 30 44 Z" fill={CP} fillOpacity="0.85" />
        <path d="M58 16 C60 10 66 6 74 6 C72 12 66 16 58 16 Z" fill={CF} fillOpacity="0.45" />
      </svg>);
    case 1: /* jackfruit */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        <ellipse cx="60" cy="38" rx="26" ry="30" fill={CP} fillOpacity="0.35" stroke={CF} strokeOpacity="0.4" strokeWidth="2" />
        {[...Array(5)].map((_, i) => (<path key={i} d={`M${42 + i * 9} 16 Q${46 + i * 9} 38 ${42 + i * 9} 60`} fill="none" stroke={CF} strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="2 4" />))}
      </svg>);
    case 2: /* litchi cluster */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        {[[46, 30], [62, 26], [56, 44], [72, 40]].map(([x, y], i) => (<g key={i}>
          <circle cx={x} cy={y} r="11" fill={CP} fillOpacity={0.5 + i * 0.12} stroke={CF} strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx={x - 3} cy={y - 3} r="1.5" fill={CF} fillOpacity="0.4" />
        </g>))}
        <path d="M56 15 Q60 8 68 6" fill="none" stroke={CF} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </svg>);
    case 3: /* jamun */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        {[[44, 40], [58, 30], [72, 42], [58, 50]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="8" ry="11" fill={CP} fillOpacity={0.55 + (i % 2) * 0.25} stroke={CF} strokeOpacity="0.3" strokeWidth="1.5" />
        ))}
        <path d="M58 20 Q60 12 66 8" fill="none" stroke={CF} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </svg>);
    case 4: /* custard apple */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        <path d="M60 14 C78 14 88 28 86 42 C84 56 72 62 60 62 C48 62 36 56 34 42 C32 28 42 14 60 14 Z" fill={CP} fillOpacity="0.3" stroke={CF} strokeOpacity="0.45" strokeWidth="2" />
        {[...Array(3)].map((_, r) => ([...Array(4)].map((_, c) => (
          <circle key={`${r}-${c}`} cx={46 + c * 10 + (r % 2) * 5} cy={28 + r * 11} r="3.5" fill="none" stroke={CF} strokeOpacity="0.35" strokeWidth="1.5" />
        ))))}
      </svg>);
    default: /* guava */
      return (<svg viewBox="0 0 120 72" className="block h-14 w-auto" aria-hidden="true">
        <circle cx="60" cy="38" r="24" fill={CP} fillOpacity="0.4" stroke={CF} strokeOpacity="0.4" strokeWidth="2" />
        {[[52, 32], [64, 30], [70, 42], [56, 46], [48, 42]].map(([x, y], i) => (<circle key={i} cx={x} cy={y} r="1.8" fill={CF} fillOpacity="0.5" />))}
        <path d="M60 14 Q62 8 70 6" fill="none" stroke={CF} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </svg>);
  }
}

type Fruit = { name: string; month: string; from: string; note: string };

const FRUITS: Fruit[] = [
  { name: "Alphonso mango", month: "Apr to Jun", from: "Ratnagiri", note: "Worth the wait and the price" },
  { name: "Jackfruit", month: "May to Jul", from: "Panruti", note: "One feeds the whole lane" },
  { name: "Litchi", month: "May to Jun", from: "Muzaffarpur", note: "Chill them before peeling" },
  { name: "Jamun", month: "Jun to Jul", from: "Local trees", note: "Stained tongue guaranteed" },
  { name: "Custard apple", month: "Aug to Oct", from: "Beed", note: "Eat with a spoon, not pride" },
  { name: "Guava", month: "Nov to Feb", from: "Allahabad", note: "With chilli salt, obviously" },
];

export function SeasonalFruitsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Seasonal fruits carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Eat with the season</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{FRUITS.length} fruits, each in its own months</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll fruits back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll fruits forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FRUITS.map((f, i) => (
          <article key={f.name} className="flex w-44 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex h-16 items-center justify-center rounded-md bg-muted/60"><FruitArt kind={i} /></div>
            <p className="mt-2.5 text-[13px] font-bold leading-snug text-foreground">{f.name}</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">{f.month}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{f.from}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[10px] leading-snug text-muted-foreground" style={{ marginTop: "auto" }}>{f.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 61. SleeperBusesCarousel - overnight bus cards                      */
/* ------------------------------------------------------------------ */

type Bus = { op: string; route: string; dep: string; arr: string; berth: string; fare: string };

const BUSES: Bus[] = [
  { op: "Kallada", route: "Bangalore to Kochi", dep: "10:15 PM", arr: "6:40 AM", berth: "Sleeper", fare: "₹1,150" },
  { op: "VRL", route: "Hubli to Mumbai", dep: "9:30 PM", arr: "7:05 AM", berth: "Sleeper", fare: "₹1,400" },
  { op: "Orange", route: "Hyderabad to Chennai", dep: "11:00 PM", arr: "6:15 AM", berth: "Semi-sleeper", fare: "₹890" },
  { op: "SRS", route: "Mangalore to Bangalore", dep: "9:45 PM", arr: "5:50 AM", berth: "Sleeper", fare: "₹760" },
  { op: "IntrCity", route: "Pune to Goa", dep: "10:30 PM", arr: "6:20 AM", berth: "Sleeper", fare: "₹1,050" },
];

export function SleeperBusesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Sleeper buses carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Bus01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Night buses this Friday</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{BUSES.length} operators with lower berths left</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll buses back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll buses forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BUSES.map((b) => (
          <article key={b.op + b.route} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13px] font-bold text-foreground">{b.op}</span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${b.berth === "Sleeper" ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}>{b.berth}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">{b.route}</p>
            <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold tabular-nums text-foreground">
              <span>{b.dep}</span>
              <span className="h-px flex-1 bg-border" />
              <span>{b.arr}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[12px] font-bold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{b.fare} <span className="text-[10px] font-medium text-muted-foreground">lower berth</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 62. WeddingHallsCarousel - kalyana mantapa cards                    */
/* ------------------------------------------------------------------ */

type Hall = { name: string; area: string; cap: string; catering: string; rent: string };

const HALLS: Hall[] = [
  { name: "Shankara Kalyana Mantapa", area: "Basavanagudi", cap: "600 guests", catering: "Veg only", rent: "₹1.8 lakh a day" },
  { name: "Rajajinagar Convention Hall", area: "Rajajinagar", cap: "900 guests", catering: "Both kitchens", rent: "₹2.6 lakh a day" },
  { name: "Annapoorna Party Hall", area: "Malleshwaram", cap: "350 guests", catering: "Veg only", rent: "₹95,000 a day" },
  { name: "Lakeside Mantapa", area: "Hebbal", cap: "1,200 guests", catering: "Both kitchens", rent: "₹4.2 lakh a day" },
  { name: "Srinivasa Kalyana Nilaya", area: "Jayanagar", cap: "500 guests", catering: "Veg only", rent: "₹1.4 lakh a day" },
];

export function WeddingHallsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Wedding halls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Building03Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Muhurtham season halls</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{HALLS.length} halls still open for Feb dates</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll halls back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll halls forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {HALLS.map((h) => (
          <article key={h.name} className="flex w-56 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{h.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{h.area}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{h.cap}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{h.catering}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{h.rent}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 63. TiffinServicesCarousel - dabba delivery cards                   */
/* ------------------------------------------------------------------ */

type Tiffin = { name: string; area: string; meals: string; price: string; trial: string };

const TIFFINS: Tiffin[] = [
  { name: "Annapoorna Dabba", area: "HSR Layout", meals: "Lunch and dinner", price: "₹2,400 a month", trial: "3-day trial" },
  { name: "Ghar Ka Khana", area: "Koramangala", meals: "Lunch only", price: "₹1,800 a month", trial: "1-day trial" },
  { name: "Madras Mess", area: "Indiranagar", meals: "Full day with curd", price: "₹2,900 a month", trial: "Week trial" },
  { name: "Punjabi Tadka Dabba", area: "Whitefield", meals: "Dinner only", price: "₹2,100 a month", trial: "3-day trial" },
  { name: "Auntie's Kitchen", area: "BTM Layout", meals: "Lunch, Sundays off", price: "₹1,650 a month", trial: "No trial" },
];

export function TiffinServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tiffin services carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DishIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Dabba services nearby</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{TIFFINS.length} kitchens that deliver to the block</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll tiffins back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll tiffins forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TIFFINS.map((t) => (
          <article key={t.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{t.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{t.area}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{t.meals}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{t.trial}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{t.price}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 64. MusicClassesCarousel - music class cards                        */
/* ------------------------------------------------------------------ */

type MusicClass = { name: string; teacher: string; level: string; when: string; fee: string };

const MUSIC_CLASSES: MusicClass[] = [
  { name: "Veena, beginner batch", teacher: "Smt. Rajeshwari", level: "Beginner", when: "Sat 10 AM", fee: "₹1,200 a month" },
  { name: "Tabla, grade 3 and up", teacher: "Ustad Feroz", level: "Intermediate", when: "Sun 8 AM", fee: "₹1,500 a month" },
  { name: "Carnatic vocals", teacher: "Vid. Meena Iyer", level: "Beginner", when: "Tue Thu 6 PM", fee: "₹1,000 a month" },
  { name: "Keyboard, western", teacher: "Joel D'Souza", level: "Any", when: "Mon Wed 5 PM", fee: "₹1,800 a month" },
  { name: "Mridangam, juniors", teacher: "Sri K. Venkat", level: "Beginner", when: "Sat 7 AM", fee: "₹1,100 a month" },
];

export function MusicClassesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Music classes carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={MusicNote01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Classes within walking distance</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{MUSIC_CLASSES.length} teachers taking new students</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll classes back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll classes forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MUSIC_CLASSES.map((m) => (
          <article key={m.name} className="flex w-48 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <span className="self-start rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-primary">{m.level}</span>
            <p className="mt-2 text-[13px] font-bold leading-snug text-foreground">{m.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{m.teacher}</p>
            <p className="mt-1.5 text-[10px] font-semibold text-foreground">{m.when}</p>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{m.fee}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 65. PlatformBookstallsCarousel - bookstall cards                    */
/* ------------------------------------------------------------------ */

type Stall = { name: string; station: string; best: string; since: string; note: string };

const STALLS: Stall[] = [
  { name: "Wheeler Bookstall", station: "Platform 1, City Jn", best: "Exam guides", since: "1958", note: "Ask for the back shelf" },
  { name: "Sapna Book House", station: "Concourse, Majestic", best: "Kannada novels", since: "1971", note: "Keeps last week's magazines" },
  { name: "Higginbothams", station: "Platform 4, Central", best: "Railway fiction", since: "1905", note: "Wrapped in brown paper" },
  { name: "Nagashree Stall", station: "Entry, Yeshwantpur", best: "Children's comics", since: "1984", note: "Tinkle by the bundle" },
  { name: "New India Traders", station: "Platform 2, Cantonment", best: "Used paperbacks", since: "1967", note: "Two for one hundred" },
];

export function PlatformBookstallsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Platform bookstalls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Book02Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Bookstalls for the journey</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{STALLS.length} stalls worth missing a train for</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll bookstalls back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll bookstalls forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STALLS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate text-[13px] font-bold text-foreground">{s.name}</span>
              <span className="shrink-0 text-[9px] tabular-nums text-muted-foreground">est. {s.since}</span>
            </div>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.station}</p>
            <span className="mt-2 self-start rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-bold text-primary">{s.best}</span>
            <p className="mt-auto border-t border-border pt-2 text-[10px] leading-snug text-muted-foreground" style={{ marginTop: "auto" }}>{s.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 66. DrivingSchoolsCarousel - driving school cards                   */
/* ------------------------------------------------------------------ */

type School = { name: string; area: string; car: string; lessons: string; fee: string };

const SCHOOLS: School[] = [
  { name: "Maruti Driving School", area: "Jayanagar", car: "Swift, dual control", lessons: "20 classes", fee: "₹6,500" },
  { name: "New India Motor Training", area: "Frazer Town", car: "Alto, manual", lessons: "15 classes", fee: "₹5,200" },
  { name: "Shekar Driving School", area: "BTM Layout", car: "i10, dual control", lessons: "21 classes", fee: "₹6,000" },
  { name: "City Drive Academy", area: "HSR Layout", car: "Baleno, AMT option", lessons: "18 classes", fee: "₹7,400" },
  { name: "Lucky Motor School", area: "Yelahanka", car: "Wagon R, manual", lessons: "16 classes", fee: "₹4,800" },
];

export function DrivingSchoolsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Driving schools carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={SteeringIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">L-board season</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{SCHOOLS.length} schools with morning slots</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll schools back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll schools forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SCHOOLS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.area}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.car}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.lessons}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.fee} <span className="text-[10px] font-medium text-muted-foreground">incl. test</span></p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 67. TailorShopsCarousel - tailor shop cards                         */
/* ------------------------------------------------------------------ */

type Tailor = { name: string; area: string; best: string; days: string; rate: string };

const TAILORS: Tailor[] = [
  { name: "Paul & Sons", area: "Commercial St", best: "Suits, alterations", days: "7 days", rate: "Blouse from ₹450" },
  { name: "New Fashion Tailors", area: "Shivajinagar", best: "School uniforms", days: "3 days", rate: "Uniform set ₹600" },
  { name: "Laxmi Ladies Tailor", area: "Malleshwaram", best: "Blouses, salwars", days: "5 days", rate: "Salwar from ₹800" },
  { name: "Classic Gents Tailor", area: "Frazer Town", best: "Shirts, safari", days: "4 days", rate: "Shirt from ₹550" },
  { name: "Anu Stitching Centre", area: "JP Nagar", best: "Fall-pico, express", days: "Same day", rate: "Pico ₹40 a sari" },
];

export function TailorShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tailor shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ScissorIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Tailors before the wedding</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{TAILORS.length} shops that deliver on time</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll tailors back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll tailors forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TAILORS.map((t) => (
          <article key={t.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{t.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{t.area}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{t.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{t.days}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{t.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 68. FlowerVendorsCarousel - flower seller cards                     */
/* ------------------------------------------------------------------ */

type Vendor = { name: string; market: string; known: string; rate: string; by: string };

const VENDORS: Vendor[] = [
  { name: "Muniamma Flower Shop", market: "KR Market", known: "Jasmine strings", rate: "₹80 a metre", by: "By 6 AM" },
  { name: "Lakshmi Flower Depot", market: "Gandhi Bazaar", known: "Marigold garlands", rate: "₹120 a string", by: "By 7 AM" },
  { name: "Rosa Flower Centre", market: "Shivajinagar", known: "Roses, wedding lots", rate: "₹300 a hundred", by: "Order by 5 AM" },
  { name: "Kaveri Flowers", market: "Malleshwaram", known: "Crossandra, kanakambara", rate: "₹60 a metre", by: "By 6:30 AM" },
  { name: "Fresh Petals", market: "Jayanagar 4th Block", known: "Mixed pooja packs", rate: "₹50 a pack", by: "By 7 AM" },
];

export function FlowerVendorsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Flower vendors carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FlowerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Flowers for the pooja</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{VENDORS.length} vendors who know the regulars</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll vendors back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll vendors forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {VENDORS.map((v) => (
          <article key={v.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{v.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{v.market}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{v.known}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{v.by}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{v.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 69. CycleRepairCarousel - cycle repair shop cards                   */
/* ------------------------------------------------------------------ */

type CycleShop = { name: string; corner: string; best: string; while: string; rate: string };

const CYCLE_SHOPS: CycleShop[] = [
  { name: "Rafiq Cycle Works", corner: "Market Road corner", best: "Puncture, trueing", while: "While you wait", rate: "Puncture ₹40" },
  { name: "Speed Cycle Repair", corner: "Bus stand back gate", best: "Gear tuning", while: "One hour", rate: "Service ₹250" },
  { name: "Murali Cycle Store", corner: "Near the tank", best: "New chains, bells", while: "While you wait", rate: "Chain ₹180" },
  { name: "National Cycle Hub", corner: "College Road", best: "Kids' cycles, seats", while: "Same day", rate: "Seat ₹350" },
  { name: "Old Kumar's Shed", corner: "Under the peepal", best: "Raleigh restorations", while: "Two days", rate: "Full overhaul ₹800" },
];

export function CycleRepairCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Cycle repair carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={BicycleIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">When the tyre goes flat</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{CYCLE_SHOPS.length} shops within pushing distance</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll cycle shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll cycle shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CYCLE_SHOPS.map((c) => (
          <article key={c.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{c.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{c.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{c.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{c.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{c.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 70. KiranaStoresCarousel - kirana store cards                       */
/* ------------------------------------------------------------------ */

type Kirana = { name: string; lane: string; old: string; delivers: string; khata: string };

const KIRANAS: Kirana[] = [
  { name: "Sri Sai Stores", lane: "8th Cross", old: "Since 1982", delivers: "Free above ₹200", khata: "Khata kept" },
  { name: "Balaji Provision Store", lane: "Main Road", old: "Since 1995", delivers: "Cycle delivery", khata: "Monthly khata" },
  { name: "Kamadhenu Traders", lane: "Temple Lane", old: "Since 1974", delivers: "No delivery", khata: "Cash only" },
  { name: "New Modern Stores", lane: "5th Main", old: "Since 2008", delivers: "WhatsApp orders", khata: "Khata kept" },
  { name: "Ganesh General Store", lane: "Bus stop lane", old: "Since 1990", delivers: "Free above ₹500", khata: "Monthly khata" },
];

export function KiranaStoresCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Kirana stores carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Store01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Kiranas that know us</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{KIRANAS.length} stores, all before the supermarket</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll stores back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll stores forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {KIRANAS.map((k) => (
          <article key={k.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate text-[13px] font-bold text-foreground">{k.name}</span>
              <span className="shrink-0 text-[9px] tabular-nums text-muted-foreground">{k.old}</span>
            </div>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{k.lane}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{k.delivers}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{k.khata}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[10px] leading-snug text-muted-foreground" style={{ marginTop: "auto" }}>Loose dals, kerosene oil, school supplies</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 71. PhotoStudiosCarousel - photo studio cards                       */
/* ------------------------------------------------------------------ */

type Studio = { name: string; corner: string; best: string; while: string; rate: string };

const STUDIOS: Studio[] = [
  { name: "New India Photo Studio", corner: "Gandhi Bazaar", best: "Passport, stamp size", while: "While you wait", rate: "8 copies ₹120" },
  { name: "Colour Lab Digital", corner: "Malleshwaram 8th Cross", best: "Lamination, prints", while: "One hour", rate: "Lamination ₹40" },
  { name: "Raja Digital Studio", corner: "Sulthanpet", best: "Wedding albums", while: "Two weeks", rate: "Album ₹4,500" },
  { name: "Sri Lakshmi Photos", corner: "School Road", best: "Kids' portraits", while: "Same day", rate: "Print ₹30" },
  { name: "Click Point", corner: "Bus stand complex", best: "Urgent visa photos", while: "15 minutes", rate: "6 copies ₹150" },
];

export function PhotoStudiosCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Photo studios carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Camera01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Passport photos while you wait</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{STUDIOS.length} studios, one white curtain each</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll studios back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll studios forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STUDIOS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 72. KeyMakersCarousel - key maker and locksmith cards               */
/* ------------------------------------------------------------------ */

type KeyMaker = { name: string; corner: string; best: string; while: string; rate: string };

const KEYMAKERS: KeyMaker[] = [
  { name: "Ahmed Key Works", corner: "Under the flyover", best: "House, almirah", while: "10 minutes", rate: "Key ₹60" },
  { name: "Star Key Centre", corner: "Market entrance", best: "Bike, scooter", while: "15 minutes", rate: "Bike key ₹120" },
  { name: "Modern Key House", corner: "Station Road", best: "Car remotes", while: "One day", rate: "Remote ₹1,800" },
  { name: "Babu Locksmith", corner: "Post office lane", best: "Lock opening", while: "Call-out", rate: "Opening ₹300" },
  { name: "Kerala Key Point", corner: "Temple Street", best: "Safe keys", while: "Two hours", rate: "Safe key ₹450" },
];

export function KeyMakersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Key makers carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Key01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Duplicate keys in ten minutes</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{KEYMAKERS.length} makers, one near every gate</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll key makers back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll key makers forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {KEYMAKERS.map((k) => (
          <article key={k.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{k.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{k.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{k.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{k.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{k.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 73. IroningCartCarousel - istri and pressing cards                  */
/* ------------------------------------------------------------------ */

type PressShop = { name: string; corner: string; best: string; while: string; rate: string };

const PRESS_SHOPS: PressShop[] = [
  { name: "Saleem Istri Cart", corner: "Park gate", best: "Sarees, starched", while: "By evening", rate: "Saree ₹20" },
  { name: "New Charminar Pressing", corner: "Ilyas Nagar", best: "School uniforms", while: "Two hours", rate: "Shirt ₹10" },
  { name: "Sharma Press Wallah", corner: "Market back lane", best: "Dhotis", while: "Same day", rate: "Dhoti ₹15" },
  { name: "Coal Iron Point", corner: "Under the tamarind", best: "Old coal iron", while: "While you wait", rate: "Veshti ₹12" },
  { name: "Quick Press", corner: "Bus depot side", best: "Bulk hotel linen", while: "Next day", rate: "Sheet ₹8" },
];

export function IroningCartCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Ironing carts carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={HangerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Sarees starched by evening</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{PRESS_SHOPS.length} carts and presses near home</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll ironing carts back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll ironing carts forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PRESS_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 74. CobblerShopsCarousel - cobbler and shoe repair cards            */
/* ------------------------------------------------------------------ */

type Cobbler = { name: string; corner: string; best: string; while: string; rate: string };

const COBBLERS: Cobbler[] = [
  { name: "Mistry Cobbler", corner: "Station steps", best: "Sole stitching", while: "While you wait", rate: "Stitch ₹50" },
  { name: "Perfect Shoe Repair", corner: "Market corner", best: "Heel replacement", while: "One hour", rate: "Heel ₹120" },
  { name: "Ramesh Chappal Point", corner: "Temple steps", best: "Chappal straps", while: "10 minutes", rate: "Strap ₹30" },
  { name: "Leather Care", corner: "College Road", best: "Polish, pasting", while: "Same day", rate: "Polish ₹40" },
  { name: "Old City Shoe Works", corner: "Avenue Road", best: "Full rebuilds", while: "Two days", rate: "Resole ₹250" },
];

export function CobblerShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Cobbler shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ShoesIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Chappal stitching while you wait</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{COBBLERS.length} repair spots within a short walk</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll cobblers back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll cobblers forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {COBBLERS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 75. CourierShopsCarousel - courier and parcel cards                 */
/* ------------------------------------------------------------------ */

type Courier = { name: string; corner: string; best: string; while: string; rate: string };

const COURIERS: Courier[] = [
  { name: "DTDC Express", corner: "Market Road", best: "Documents, parcels", while: "By 6 PM", rate: "Doc ₹60" },
  { name: "Professional Couriers", corner: "Tank bund", best: "South overnight", while: "By 5 PM", rate: "500 g ₹80" },
  { name: "Speed Post counter", corner: "Head post office", best: "Registered, speed", while: "Till 4 PM", rate: "₹41 inland" },
  { name: "Shree Maruti", corner: "Gandhi Chowk", best: "Heavy parcels", while: "By 7 PM", rate: "Per kg ₹45" },
  { name: "Blue Dart point", corner: "Mall complex", best: "Air express", while: "By 8 PM", rate: "Doc ₹120" },
];

export function CourierShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Courier shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DeliveryBox01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Parcels sent same evening</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{COURIERS.length} counters for the festival package</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll couriers back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll couriers forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {COURIERS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 76. XeroxShopsCarousel - xerox and binding shop cards               */
/* ------------------------------------------------------------------ */

type XeroxShop = { name: string; corner: string; best: string; while: string; rate: string };

const XEROX_SHOPS: XeroxShop[] = [
  { name: "Sri Vinayaka Xerox", corner: "College gate", best: "Bulk notes", while: "While you wait", rate: "Per page 50p" },
  { name: "Student Point", corner: "Hostel lane", best: "Spiral binding", while: "One hour", rate: "Binding ₹40" },
  { name: "Janatha Xerox", corner: "Bus stand", best: "Prints, lamination", while: "While you wait", rate: "Print ₹5" },
  { name: "Om Sai Communications", corner: "Market complex", best: "Project reports", while: "Same day", rate: "Report ₹150" },
  { name: "Digital Corner", corner: "Library Road", best: "Colour prints", while: "Two hours", rate: "Colour ₹15" },
];

export function XeroxShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Xerox shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={PrinterIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Notes by the bundle, spiral bound</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{XEROX_SHOPS.length} shops the college runs on</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll xerox shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll xerox shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {XEROX_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 77. BarberShopsCarousel - barber and saloon cards                   */
/* ------------------------------------------------------------------ */

type Barber = { name: string; corner: string; best: string; while: string; rate: string };

const BARBERS: Barber[] = [
  { name: "New Style Saloon", corner: "Bus stand road", best: "Fade, beard shape", while: "Walk in", rate: "Cut ₹120" },
  { name: "Classic Hair Dressers", corner: "Gandhi Bazaar", best: "Kids first cut", while: "Mornings free", rate: "Cut ₹80" },
  { name: "Sri Raghavendra Saloon", corner: "Temple street", best: "Clean shave", while: "While you wait", rate: "Shave ₹60" },
  { name: "Star Gents Parlour", corner: "Market complex", best: "Head massage", while: "15 minutes", rate: "Massage ₹100" },
  { name: "Modern Cut", corner: "College road", best: "Colour, streaks", while: "By appointment", rate: "Colour ₹350" },
];

export function BarberShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Barber shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ScissorsIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">A proper trim before the wedding</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{BARBERS.length} saloons the lane swears by</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll barber shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll barber shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BARBERS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 78. MobileRepairCarousel - phone repair shop cards                  */
/* ------------------------------------------------------------------ */

type MobileShop = { name: string; corner: string; best: string; while: string; rate: string };

const MOBILE_SHOPS: MobileShop[] = [
  { name: "Sai Mobile Care", corner: "SP Road", best: "Screen replace", while: "Two hours", rate: "Screen ₹1,200" },
  { name: "Cell Point", corner: "Mall basement", best: "Battery swap", while: "One hour", rate: "Battery ₹900" },
  { name: "GSM Solutions", corner: "Bus stand", best: "Water damage", while: "Next day", rate: "Service ₹500" },
  { name: "Mobile World", corner: "Market Road", best: "Software, unlock", while: "While you wait", rate: "Flash ₹300" },
  { name: "iFix Zone", corner: "Circle corner", best: "Back glass", while: "Same day", rate: "Glass ₹1,800" },
];

export function MobileRepairCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Mobile repair carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={SmartPhone01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Cracked screens, same-day fixes</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{MOBILE_SHOPS.length} counters that open at ten</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll repair shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll repair shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MOBILE_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 79. PanShopsCarousel - pan shop cards                               */
/* ------------------------------------------------------------------ */

type PanShop = { name: string; corner: string; best: string; while: string; rate: string };

const PAN_SHOPS: PanShop[] = [
  { name: "Ganesh Pan House", corner: "Bus stand corner", best: "Meetha pan", while: "Made fresh", rate: "Meetha ₹30" },
  { name: "Benarasi Pan Bhandar", corner: "Market Road", best: "Banarasi meetha", while: "Two minutes", rate: "Pan ₹25" },
  { name: "Sri Sai Pan Shop", corner: "Cinema lane", best: "Chocolate pan", while: "Kids favourite", rate: "Choco ₹40" },
  { name: "New Kashmir Pan", corner: "Circle corner", best: "Calcutta pan", while: "While you wait", rate: "Pan ₹35" },
  { name: "Night Pan Point", corner: "Auto stand", best: "Sada pan", while: "Till 1 AM", rate: "Sada ₹15" },
];

export function PanShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pan shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Leaf01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">One meetha pan after dinner</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{PAN_SHOPS.length} counters that know your usual</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll pan shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll pan shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PAN_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 80. MedicalShopsCarousel - pharmacy cards                           */
/* ------------------------------------------------------------------ */

type MedShop = { name: string; corner: string; best: string; while: string; rate: string };

const MED_SHOPS: MedShop[] = [
  { name: "Sri Lakshmi Medicals", corner: "Temple street", best: "Home delivery", while: "Till 11 PM", rate: "Delivery free" },
  { name: "Janatha Pharmacy", corner: "Bus stand", best: "Generic medicines", while: "Open all night", rate: "10% off MRP" },
  { name: "Wellness Medicals", corner: "Mall road", best: "Baby care", while: "Till 10 PM", rate: "Fridge stock" },
  { name: "Rural Medicare", corner: "Market complex", best: "Ayurvedic counter", while: "Till 9 PM", rate: "Consult free" },
  { name: "Night Care Pharmacy", corner: "Hospital gate", best: "Emergency stock", while: "All night", rate: "Open 24 x 7" },
];

export function MedicalShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Medical shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Medicine01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Tablets at ten, balm at midnight</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{MED_SHOPS.length} medical shops near home</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll medical shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll medical shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MED_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 81. TeaStallsCarousel - tea stall cards                             */
/* ------------------------------------------------------------------ */

type TeaStall = { name: string; corner: string; best: string; while: string; rate: string };

const TEA_STALLS: TeaStall[] = [
  { name: "Balaji Tea Point", corner: "Bus stand", best: "Strong ginger", while: "Till 11 PM", rate: "Tea ₹12" },
  { name: "Iyengar's Tea Kadai", corner: "Temple street", best: "Degree coffee", while: "From 5 AM", rate: "Coffee ₹15" },
  { name: "Kerala Tea Shop", corner: "Market Road", best: "Sulaimani", while: "Post-lunch rush", rate: "Sulaimani ₹10" },
  { name: "Anna Tea Stall", corner: "College gate", best: "Bun butter", while: "Evening crowd", rate: "Bun ₹20" },
  { name: "Night Owl Tea", corner: "Auto stand", best: "Boost with milk", while: "Till 2 AM", rate: "Boost ₹15" },
];

export function TeaStallsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tea stalls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={TeaIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">One by two, extra strong</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{TEA_STALLS.length} stalls the lane runs on</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll tea stalls back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll tea stalls forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TEA_STALLS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 82. OpticalShopsCarousel - optical shop cards                       */
/* ------------------------------------------------------------------ */

type OpticalShop = { name: string; corner: string; best: string; while: string; rate: string };

const OPTICALS: OpticalShop[] = [
  { name: "Sri Rama Opticals", corner: "Gandhi Bazaar", best: "Same-day lenses", while: "Eye test free", rate: "Frame ₹800" },
  { name: "City Vision", corner: "Mall road", best: "Kids frames", while: "One hour", rate: "Blue cut ₹1,500" },
  { name: "Janatha Opticals", corner: "Bus stand", best: "Reading glasses", while: "While you wait", rate: "Specs ₹400" },
  { name: "Lens House", corner: "Circle corner", best: "Contact lenses", while: "Trial free", rate: "Monthly ₹900" },
  { name: "Old Bangalore Opticals", corner: "Market complex", best: "Repairs, screws", while: "Ten minutes", rate: "Repair ₹50" },
];

export function OpticalShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Optical shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GlassesIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">New specs before school reopens</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{OPTICALS.length} shops with same-day lenses</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll optical shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll optical shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {OPTICALS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 83. JuiceShopsCarousel - juice shop cards                           */
/* ------------------------------------------------------------------ */

type JuiceShop = { name: string; corner: string; best: string; while: string; rate: string };

const JUICE_SHOPS: JuiceShop[] = [
  { name: "Fresh Juice Centre", corner: "Bus stand", best: "Mosambi", while: "No-sugar option", rate: "Glass ₹40" },
  { name: "Cool Spot", corner: "Market Road", best: "Watermelon", while: "Summer special", rate: "Glass ₹30" },
  { name: "Sri Ganesh Juice", corner: "College gate", best: "ABC juice", while: "Made fresh", rate: "Glass ₹50" },
  { name: "Fruit Bowl", corner: "Mall road", best: "Mango milkshake", while: "Seasonal", rate: "Shake ₹60" },
  { name: "Night Juice Point", corner: "Auto stand", best: "Grape, lime", while: "Till midnight", rate: "Glass ₹35" },
];

export function JuiceShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Juice shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DrinkIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">One cold glass for the heat</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{JUICE_SHOPS.length} counters with washed glasses</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll juice shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll juice shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {JUICE_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 84. BakeryShopsCarousel - bakery cards                              */
/* ------------------------------------------------------------------ */

type Bakery = { name: string; corner: string; best: string; while: string; rate: string };

const BAKERIES: Bakery[] = [
  { name: "Iyengar Bakery", corner: "Temple street", best: "Benne biscuit", while: "From 7 AM", rate: "Biscuit ₹10" },
  { name: "City Bakery", corner: "Bus stand", best: "Dilkhush", while: "Evening batch", rate: "Dilkhush ₹25" },
  { name: "Modern Bread House", corner: "Market complex", best: "Milk bread", while: "Two batches", rate: "Bread ₹35" },
  { name: "Sri Sai Bakes", corner: "College road", best: "Veg puff", while: "Hot at 4 PM", rate: "Puff ₹18" },
  { name: "Night Bakery", corner: "Circle corner", best: "Cream bun", while: "Till 11 PM", rate: "Bun ₹22" },
];

export function BakeryShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Bakery shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Bread01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Hot puffs at four sharp</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{BAKERIES.length} bakeries with an evening batch</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll bakeries back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll bakeries forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BAKERIES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 85. DryCleanersCarousel - dry cleaner cards                         */
/* ------------------------------------------------------------------ */

type DryCleaner = { name: string; corner: string; best: string; while: string; rate: string };

const DRY_CLEANERS: DryCleaner[] = [
  { name: "Uday Dry Cleaners", corner: "Market Road", best: "Silk sarees", while: "Two days", rate: "Saree ₹120" },
  { name: "Snow White Dry Clean", corner: "Mall road", best: "Suits, blazers", while: "Three days", rate: "Suit ₹250" },
  { name: "Express Dry Wash", corner: "Bus stand", best: "Same-day shirts", while: "By 8 PM", rate: "Shirt ₹40" },
  { name: "Wedding Care", corner: "Circle corner", best: "Sherwani, lehenga", while: "One week", rate: "Lehenga ₹600" },
  { name: "Curtain Clean", corner: "Temple street", best: "Curtains, covers", while: "Four days", rate: "Curtain ₹80" },
];

export function DryCleanersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Dry cleaners carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={HangerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">The silk sarees before the wedding</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{DRY_CLEANERS.length} counters that iron to a crease</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll dry cleaners back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll dry cleaners forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DRY_CLEANERS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 86. ApplianceRepairCarousel - appliance service cards               */
/* ------------------------------------------------------------------ */

type ApplianceShop = { name: string; corner: string; best: string; while: string; rate: string };

const APPLIANCES: ApplianceShop[] = [
  { name: "Cool Care Services", corner: "SP Road", best: "AC gas refill", while: "Same day", rate: "Refill ₹1,800" },
  { name: "Vinayaka Electronics", corner: "Gandhi Bazaar", best: "Fridge repair", while: "Home visit", rate: "Visit ₹300" },
  { name: "Wash Well", corner: "Bus stand", best: "Washing machines", while: "Two hours", rate: "Service ₹500" },
  { name: "Mixie Point", corner: "Market complex", best: "Mixie, grinder", while: "While you wait", rate: "Repair ₹250" },
  { name: "Geyser Guru", corner: "College road", best: "Geyser install", while: "Half day", rate: "Install ₹800" },
];

export function ApplianceRepairCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Appliance repair carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ToolsIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">The fridge hums again by evening</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{APPLIANCES.length} service shops that come home</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll appliance shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll appliance shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {APPLIANCES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 87. HardwareShopsCarousel - hardware shop cards                     */
/* ------------------------------------------------------------------ */

type HardwareShop = { name: string; corner: string; best: string; while: string; rate: string };

const HARDWARE_SHOPS: HardwareShop[] = [
  { name: "Sri Ganesh Hardware", corner: "Market Road", best: "Plumbing parts", while: "Till 8 PM", rate: "Tap ₹180" },
  { name: "New India Hardware", corner: "Bus stand", best: "Electricals", while: "Sunday half", rate: "Switch ₹45" },
  { name: "Balaji Timber", corner: "Railway Layout", best: "Plywood, nails", while: "Till 9 PM", rate: "Sheet ₹1,200" },
  { name: "Channappa & Sons", corner: "Temple street", best: "Old fittings", while: "Since 1972", rate: "Bolt ₹5" },
  { name: "City Tools", corner: "Circle corner", best: "Tools on rent", while: "Deposit ₹500", rate: "Drill/day ₹150" },
];

export function HardwareShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Hardware shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={HammerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">One washer for the leaking tap</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{HARDWARE_SHOPS.length} shops that sell by the piece</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll hardware shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll hardware shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {HARDWARE_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 88. PaintShopsCarousel - paint shop cards                           */
/* ------------------------------------------------------------------ */

type PaintShop = { name: string; corner: string; best: string; while: string; rate: string };

const PAINT_SHOPS: PaintShop[] = [
  { name: "Sri Lakshmi Paints", corner: "Market complex", best: "Colour mixing", while: "Ten minutes", rate: "Litre ₹320" },
  { name: "Colour World", corner: "Mall road", best: "Texture walls", while: "Catalog free", rate: "Texture ₹48/sqft" },
  { name: "Janatha Paint House", corner: "Bus stand", best: "Enamel, primer", while: "Till 8 PM", rate: "Primer ₹210" },
  { name: "Deco Paints", corner: "College road", best: "Spray cans", while: "While you wait", rate: "Can ₹180" },
  { name: "Budget Paints", corner: "Godown lane", best: "Distemper bulk", while: "Wholesale", rate: "Bag ₹900" },
];

export function PaintShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Paint shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={PaintBucketIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">A fresh coat before the festival</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{PAINT_SHOPS.length} shops with a mixing machine</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll paint shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll paint shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PAINT_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 89. SweetShopsCarousel - sweet shop cards                           */
/* ------------------------------------------------------------------ */

type SweetShop = { name: string; corner: string; best: string; while: string; rate: string };

const SWEET_SHOPS: SweetShop[] = [
  { name: "Sri Krishna Sweets", corner: "Market Road", best: "Mysore pak", while: "Fresh at 11 AM", rate: "Kg ₹480" },
  { name: "Bombay Mithai", corner: "Bus stand", best: "Kaju katli", while: "Gift boxes", rate: "Kg ₹720" },
  { name: "Lakshmi Vilas", corner: "Temple street", best: "Dharwad peda", while: "From morning", rate: "Kg ₹400" },
  { name: "Bangalore Sweets", corner: "Circle corner", best: "Carrot halwa", while: "Winter special", rate: "Kg ₹520" },
  { name: "Festival Sweets", corner: "College road", best: "Jalebi, hot", while: "4 PM batch", rate: "Plate ₹30" },
];

export function SweetShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Sweet shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={CandyIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">A box of sweets for the guests</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{SWEET_SHOPS.length} shops with a ghee smell outside</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll sweet shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll sweet shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SWEET_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 90. ComputerServiceCarousel - computer service cards                */
/* ------------------------------------------------------------------ */

type ComputerShop = { name: string; corner: string; best: string; while: string; rate: string };

const COMPUTER_SHOPS: ComputerShop[] = [
  { name: "SysCare Computers", corner: "SP Road", best: "Laptop screens", while: "Same day", rate: "Screen ₹3,500" },
  { name: "Byte Zone", corner: "Mall road", best: "RAM, SSD upgrade", while: "One hour", rate: "SSD ₹2,200" },
  { name: "PC Clinic", corner: "Bus stand", best: "Virus cleanup", while: "Two hours", rate: "Format ₹400" },
  { name: "Data Rescue", corner: "Market complex", best: "Disk recovery", while: "Two days", rate: "From ₹1,500" },
  { name: "Home PC Doctor", corner: "Temple street", best: "Home visits", while: "By appointment", rate: "Visit ₹350" },
];

export function ComputerServiceCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Computer service carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ComputerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">The old laptop lives again</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{COMPUTER_SHOPS.length} service counters on SP Road</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll computer shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll computer shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {COMPUTER_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 91. TuitionTeachersCarousel - tuition teacher cards                 */
/* ------------------------------------------------------------------ */

type Tuition = { name: string; corner: string; best: string; while: string; rate: string };

const TUITIONS: Tuition[] = [
  { name: "Sharma Sir", corner: "8th Cross", best: "Maths, 10th board", while: "6 - 8 PM", rate: "Month ₹800" },
  { name: "Fathima Miss", corner: "College road", best: "English grammar", while: "5 - 7 PM", rate: "Month ₹600" },
  { name: "Prakash Sir", corner: "Temple street", best: "Physics, PUC", while: "Morning batch", rate: "Month ₹1,200" },
  { name: "Geetha Miss", corner: "Market road", best: "All subjects, 1 - 5", while: "4 - 6 PM", rate: "Month ₹500" },
  { name: "Anand Sir", corner: "Bus stand lane", best: "Accounts, commerce", while: "Weekends", rate: "Month ₹900" },
];

export function TuitionTeachersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tuition teachers carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GraduateMaleIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Tuition before the boards</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{TUITIONS.length} teachers within a cycle ride</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll tuition teachers back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll tuition teachers forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TUITIONS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 92. YogaClassesCarousel - yoga class cards                          */
/* ------------------------------------------------------------------ */

type YogaClass = { name: string; corner: string; best: string; while: string; rate: string };

const YOGA_CLASSES: YogaClass[] = [
  { name: "Surya Yoga Kendra", corner: "Park view", best: "Morning batches", while: "6 - 7 AM", rate: "Month ₹700" },
  { name: "Pranayama Studio", corner: "Lake road", best: "Breathing, seniors", while: "7 - 8 AM", rate: "Month ₹600" },
  { name: "Little Lotus", corner: "School street", best: "Kids' yoga", while: "Sat, Sun", rate: "Month ₹500" },
  { name: "Shanti Yoga Hall", corner: "Community hall", best: "Evening batch", while: "6 - 7 PM", rate: "Month ₹650" },
  { name: "Prenatal Care Yoga", corner: "Clinic lane", best: "Gentle sessions", while: "By batch", rate: "Month ₹900" },
];

export function YogaClassesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Yoga classes carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GymnasticIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">A mat's width of quiet</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{YOGA_CLASSES.length} classes before the day begins</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll yoga classes back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll yoga classes forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {YOGA_CLASSES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 93. BookBindersCarousel - book binder cards                         */
/* ------------------------------------------------------------------ */

type Binder = { name: string; corner: string; best: string; while: string; rate: string };

const BINDERS: Binder[] = [
  { name: "National Book Binding", corner: "Avenue Road", best: "Thesis binding", while: "Two days", rate: "Hardbound ₹350" },
  { name: "Sri Lakshmi Binders", corner: "Gandhi Bazaar", best: "Ledger binding", while: "Next day", rate: "Ledger ₹180" },
  { name: "City Bind House", corner: "Majestic", best: "Photo albums", while: "Three days", rate: "Album ₹450" },
  { name: "Ganga Binding Works", corner: "Kalasipalya", best: "Old book repair", while: "A week", rate: "Repair ₹120" },
  { name: "Perfect Binders", corner: "Shivajinagar", best: "Golden lettering", while: "Two days", rate: "Lettering ₹80" },
];

export function BookBindersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Book binders carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Book02Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Loose pages, bound to last</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{BINDERS.length} binders around Avenue Road</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll book binders back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll book binders forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {BINDERS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 94. AyurvedicShopsCarousel - ayurvedic shop cards                   */
/* ------------------------------------------------------------------ */

type AyurvedicShop = { name: string; corner: string; best: string; while: string; rate: string };

const AYURVEDIC_SHOPS: AyurvedicShop[] = [
  { name: "Dhanvantari Vanaushadhi", corner: "Temple street", best: "Churnas, fresh ground", while: "Till 9 PM", rate: "Churna ₹60" },
  { name: "Kottakkal Agency", corner: "Market road", best: "Taila, kashaya", while: "All week", rate: "Kashaya ₹140" },
  { name: "Patanjali Kendra", corner: "Bus stand", best: "Daily needs", while: "8 to 8", rate: "From ₹40" },
  { name: "Vaidya Sala", corner: "Gandhi Bazaar", best: "Classical lehyam", while: "Mornings", rate: "Lehyam ₹220" },
  { name: "Herbal Roots", corner: "Lake road", best: "Raw herbs", while: "Weighed loose", rate: "100 g ₹50" },
];

export function AyurvedicShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Ayurvedic shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Leaf01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Bitter roots, patient cures</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{AYURVEDIC_SHOPS.length} counters that still grind by hand</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll ayurvedic shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll ayurvedic shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {AYURVEDIC_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 95. UmbrellaRepairCarousel - umbrella repair cards                  */
/* ------------------------------------------------------------------ */

type UmbrellaShop = { name: string; corner: string; best: string; while: string; rate: string };

const UMBRELLA_SHOPS: UmbrellaShop[] = [
  { name: "Monsoon Works", corner: "Market road", best: "Rib, spring fix", while: "One hour", rate: "Rib ₹40" },
  { name: "Khan Umbrella House", corner: "Shivajinagar", best: "New canopies", while: "Same day", rate: "Canopy ₹150" },
  { name: "City Repair Corner", corner: "Bus stand", best: "Handle, button", while: "While you wait", rate: "Button ₹20" },
  { name: "Rain Gear Point", corner: "College road", best: "Raincoat stitching", while: "By evening", rate: "Stitch ₹60" },
  { name: "Old Faithful Repairs", corner: "Temple street", best: "Big garden umbrellas", while: "Two days", rate: "From ₹120" },
];

export function UmbrellaRepairCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Umbrella repair carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ToolsIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Saved before the monsoon</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{UMBRELLA_SHOPS.length} repair corners under awnings</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll umbrella repair back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll umbrella repair forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {UMBRELLA_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 96. ChitFundsCarousel - chit fund cards                             */
/* ------------------------------------------------------------------ */

type ChitFund = { name: string; corner: string; best: string; while: string; rate: string };

const CHIT_FUNDS: ChitFund[] = [
  { name: "Sri Sai Chit Fund", corner: "Market road", best: "₹1 lakh chits", while: "20 months", rate: "Month ₹5,000" },
  { name: "Lakshmi Kubera Chits", corner: "Gandhi Bazaar", best: "Small chits", while: "10 months", rate: "Month ₹1,000" },
  { name: "Sharma and Sons", corner: "Chickpet", best: "Business chits", while: "25 months", rate: "Month ₹10,000" },
  { name: "Ladies' Chit Circle", corner: "Malleshwaram", best: "Kitchen chits", while: "12 months", rate: "Month ₹500" },
  { name: "Employees' Chit Fund", corner: "Factory gate", best: "Salary-day draw", while: "20 months", rate: "Month ₹2,000" },
];

export function ChitFundsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Chit funds carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Coins01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">The draw falls on the first</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{CHIT_FUNDS.length} offices above the shops</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll chit funds back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll chit funds forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CHIT_FUNDS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 97. PestControlCarousel - pest control service cards                */
/* ------------------------------------------------------------------ */

type PestService = { name: string; corner: string; best: string; while: string; rate: string };

const PEST_SERVICES: PestService[] = [
  { name: "Pest Terminators", corner: "Wilson Garden", best: "Termite treatment", while: "5-yr warranty", rate: "From ₹1,800" },
  { name: "SureKill Services", corner: "Koramangala", best: "Cockroach gel", while: "No smell", rate: "Kitchen ₹900" },
  { name: "Green Shield Pest", corner: "HSR Layout", best: "Herbal sprays", while: "Child safe", rate: "2BHK ₹1,200" },
  { name: "City Pest Solutions", corner: "Shivajinagar", best: "Rodent control", while: "Traps and bait", rate: "Visit ₹700" },
  { name: "HomeGuard Pest", corner: "Indiranagar", best: "Bed bug heat", while: "Two sessions", rate: "Room ₹1,500" },
];

export function PestControlCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pest control carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Bug01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">No more guests in the walls</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{PEST_SERVICES.length} pest services with AMC cards</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll pest control back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll pest control forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {PEST_SERVICES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 98. InverterBatteryCarousel - inverter and battery shop cards       */
/* ------------------------------------------------------------------ */

type InverterShop = { name: string; corner: string; best: string; while: string; rate: string };

const INVERTER_SHOPS: InverterShop[] = [
  { name: "Volt House", corner: "SP Road", best: "Tubular batteries", while: "5-yr warranty", rate: "From ₹14,000" },
  { name: "Current Point", corner: "Avenue Road", best: "Inverter + battery", while: "Same day fit", rate: "Combo ₹18,500" },
  { name: "Bright Power Solutions", corner: "Jayanagar", best: "UPS for shops", while: "AMC yearly", rate: "From ₹9,000" },
  { name: "Battery Junction", corner: "Frazer Town", best: "Old battery exchange", while: "Scrap value off", rate: "From ₹11,500" },
  { name: "Steady Volt", corner: "Malleshwaram", best: "Home UPS", while: "Free site check", rate: "From ₹16,000" },
];

export function InverterBatteryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Inverter battery carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={BatteryCharging01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Four hours when the grid drops</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{INVERTER_SHOPS.length} inverter shops that fit this week</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll inverter shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll inverter shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {INVERTER_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 99. PlantNurseriesCarousel - plant nursery cards                    */
/* ------------------------------------------------------------------ */

type Nursery = { name: string; corner: string; best: string; while: string; rate: string };

const NURSERIES: Nursery[] = [
  { name: "Lalbagh Nursery", corner: "Near the gate", best: "Flower saplings", while: "Morning fresh", rate: "Sapling ₹40" },
  { name: "Green Thumb", corner: "Bannerghatta Road", best: "Indoor plants", while: "Repotting free", rate: "Money plant ₹60" },
  { name: "Muni Reddy Gardens", corner: "Hosur Road", best: "Fruit grafts", while: "Mango season", rate: "Graft ₹120" },
  { name: "City Garden Centre", corner: "Indiranagar", best: "Pots, soil, tools", while: "Home delivery", rate: "Pot ₹80" },
  { name: "Rose Bazaar", corner: "Russell Market", best: "Rose, jasmine", while: "By the dozen", rate: "Plant ₹50" },
];

export function PlantNurseriesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Plant nurseries carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Plant01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Something alive for the balcony</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{NURSERIES.length} nurseries within a bus ride</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll nurseries back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll nurseries forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NURSERIES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 100. CyberCafeCarousel - cyber cafe cards                           */
/* ------------------------------------------------------------------ */

type CyberCafe = { name: string; corner: string; best: string; while: string; rate: string };

const CYBER_CAFES: CyberCafe[] = [
  { name: "Net Point", corner: "College road", best: "Browsing, printouts", while: "₹20 per hour", rate: "Print ₹2 / page" },
  { name: "Vinayaka Cyber Cafe", corner: "Bus stand", best: "Online forms", while: "Exam season rush", rate: "Form fill ₹50" },
  { name: "Click Net", corner: "Market road", best: "Scanning, lamination", while: "While you wait", rate: "Scan ₹10" },
  { name: "E-Seva Centre", corner: "Taluk office road", best: "Govt applications", while: "Receipt same day", rate: "Application ₹100" },
  { name: "FastLine Net Zone", corner: "Station road", best: "Ticket printouts", while: "Open till 11", rate: "A4 print ₹5" },
];

export function CyberCafeCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Cyber cafe carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={PrinterIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Printouts, forms and a quiet browser</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{CYBER_CAFES.length} browsing centres still going strong</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll cyber cafes back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll cyber cafes forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CYBER_CAFES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 101. FruitStallsCarousel - fruit stall cards                        */
/* ------------------------------------------------------------------ */

type FruitStall = { name: string; corner: string; best: string; while: string; rate: string };

const FRUIT_STALLS: FruitStall[] = [
  { name: "Anna Fruit Stall", corner: "Market gate", best: "Seasonal first", while: "By 7 AM", rate: "Mango ₹80 / kg" },
  { name: "Fresh Cart", corner: "Bus stop", best: "Cut fruit plates", while: "Office hours", rate: "Plate ₹30" },
  { name: "Karnataka Fruits", corner: "Gandhi Bazaar", best: "Bananas, 6 kinds", while: "All day", rate: "Yelakki ₹60" },
  { name: "Raju's Fruit Cart", corner: "School gate", best: "Guava, chilli salt", while: "Afternoons", rate: "Guava ₹40" },
  { name: "Orchard Direct", corner: "Koramangala", best: "Exotic corner", while: "Weekend stock", rate: "Avocado ₹120" },
];

export function FruitStallsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Fruit stalls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={AppleIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Weighed, washed, cut if you ask</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{FRUIT_STALLS.length} fruit stalls on the way home</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll fruit stalls back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll fruit stalls forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FRUIT_STALLS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 102. FurnitureShopsCarousel - furniture shop cards                  */
/* ------------------------------------------------------------------ */

type FurnitureShop = { name: string; corner: string; best: string; while: string; rate: string };

const FURNITURE_SHOPS: FurnitureShop[] = [
  { name: "Teak Land", corner: "Furniture street", best: "Teak cots, tables", while: "Made to order", rate: "Cot ₹18,000" },
  { name: "Comfort Furnishings", corner: "Double road", best: "Sofa sets", while: "Exchange old", rate: "3+1+1 ₹24,000" },
  { name: "Steel Kraft", corner: "Industrial estate", best: "Steel almirahs", while: "Ready stock", rate: "Almirah ₹7,500" },
  { name: "Cane World", corner: "Market road", best: "Cane chairs, swings", while: "Repair also", rate: "Chair ₹1,800" },
  { name: "Home Needs Furniture", corner: "Ring road", best: "Budget beds", while: "EMI cards", rate: "Bed ₹6,999" },
];

export function FurnitureShopsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Furniture shops carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Sofa01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Polish smells and sawdust</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{FURNITURE_SHOPS.length} furniture shops that deliver free</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll furniture shops back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll furniture shops forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FURNITURE_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 103. TailorsCarousel - tailor shop cards                            */
/* ------------------------------------------------------------------ */

type TailorShop = { name: string; corner: string; best: string; while: string; rate: string };

const TAILOR_SHOPS: TailorShop[] = [
  { name: "Classic Tailors", corner: "Commercial Street", best: "Blouses, salwar sets", while: "Three days", rate: "Blouse ₹450" },
  { name: "Gents Point", corner: "Main road", best: "Shirts, trousers", while: "Next day", rate: "Shirt ₹350" },
  { name: "Fashion Stitch", corner: "Bus stand road", best: "Lehengas, alterations", while: "Lehenga in a week", rate: "Alteration ₹80" },
  { name: "Darzi House", corner: "Old market", best: "School uniforms", while: "Same week", rate: "Uniform ₹300" },
  { name: "Needle & Thread", corner: "Cross lane", best: "Falls, pico, zips", while: "While you wait", rate: "Pico ₹20" },
];

export function TailorsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tailors carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ScissorIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Measured twice, cut once</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{TAILOR_SHOPS.length} tailors who deliver on time</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll tailors back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll tailors forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TAILOR_SHOPS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 104. JuiceCentresCarousel - juice centre cards                      */
/* ------------------------------------------------------------------ */

type JuiceCentre = { name: string; corner: string; best: string; while: string; rate: string };

const JUICE_CENTRES: JuiceCentre[] = [
  { name: "Fresh Press", corner: "Park gate", best: "Sugarcane, ginger", while: "Evenings", rate: "Glass ₹30" },
  { name: "Mosambi Corner", corner: "Circle", best: "Sweet lime", while: "No ice on request", rate: "Glass ₹40" },
  { name: "Fruit Bowl", corner: "College road", best: "Mixed fruit juice", while: "Takeaway bottles", rate: "Bottle ₹60" },
  { name: "ABC Juice Bar", corner: "Gym lane", best: "Apple, beet, carrot", while: "Morning crowd", rate: "Glass ₹70" },
  { name: "Tender Cart", corner: "Beach road", best: "Tender coconut", while: "All day", rate: "Coconut ₹50" },
];

export function JuiceCentresCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Juice centres carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DrinkIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Squeezed while you watch</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{JUICE_CENTRES.length} juice centres on the walk home</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll juice centres back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll juice centres forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {JUICE_CENTRES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 105. VegetableStallsCarousel - vegetable stall cards                */
/* ------------------------------------------------------------------ */

type VegetableStall = { name: string; corner: string; best: string; while: string; rate: string };

const VEGETABLE_STALLS: VegetableStall[] = [
  { name: "Lakshmamma's Stall", corner: "Market south gate", best: "Greens, 8 kinds", while: "Morning fresh", rate: "Bunch ₹20" },
  { name: "City Market Cart", corner: "Flyover under", best: "Tomatoes by the crate", while: "Cheaper after 7", rate: "Tomato ₹30 / kg" },
  { name: "Farm Fresh", corner: "Temple street", best: "Country vegetables", while: "Thu, Sun stock", rate: "Beans ₹40" },
  { name: "Anna's Onion Depot", corner: "APMC yard", best: "Onions, potatoes", while: "Wholesale also", rate: "Onion ₹35 / kg" },
  { name: "Oota Corner Veggies", corner: "Bus stand", best: "Curry leaves free", while: "Regulars' rate", rate: "Carrot ₹50" },
];

export function VegetableStallsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Vegetable stalls carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Leaf01Icon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Weighed on the old scale</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{VEGETABLE_STALLS.length} vegetable stalls that know your usual</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll vegetable stalls back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll vegetable stalls forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {VEGETABLE_STALLS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 106. DhabasCarousel - highway dhaba cards                           */
/* ------------------------------------------------------------------ */

type Dhaba = { name: string; corner: string; best: string; while: string; rate: string };

const DHABAS: Dhaba[] = [
  { name: "Punjabi Dhaba", corner: "NH 48, km 22", best: "Dal tadka, tandoori roti", while: "Truckers' favourite", rate: "Roti ₹15" },
  { name: "Highway Paradise", corner: "Toll gate before", best: "Meals plate", while: "Open till 1 AM", rate: "Meals ₹120" },
  { name: "Sharma Bhojnalaya", corner: "Bypass junction", best: "Aloo paratha, curd", while: "Breakfast rush", rate: "Paratha ₹60" },
  { name: "Mysore Tiffanys", corner: "Ring road exit", best: "Thatte idli", while: "From 6 AM", rate: "Plate ₹40" },
  { name: "Charpai Restaurant", corner: "Old highway", best: "Sit on the charpai", while: "Family side too", rate: "Thali ₹150" },
];

export function DhabasCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Dhabas carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DishIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Charpais, steel plates, hot rotis</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{DHABAS.length} dhabas on the way out of town</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll dhabas back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll dhabas forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {DHABAS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 107. MilkBoothsCarousel - milk booth cards                          */
/* ------------------------------------------------------------------ */

type MilkBooth = { name: string; corner: string; best: string; while: string; rate: string };

const MILK_BOOTHS: MilkBooth[] = [
  { name: "Nandini Booth 14", corner: "Park entrance", best: "Full cream, toned", while: "Morning queue", rate: "Litre ₹44" },
  { name: "Dodla Dairy Point", corner: "Cross road", best: "Curd pouches", while: "Evenings", rate: "Curd ₹30" },
  { name: "Heritage Parlour", corner: "Circle", best: "Ghee sachets", while: "All day", rate: "Ghee ₹65" },
  { name: "Jersey Farm Outlet", corner: "Ring road", best: "A2 milk", while: "Subscription", rate: "Litre ₹70" },
  { name: "Booth on Wheels", corner: "Layout gate", best: "Buttermilk sachets", while: "Afternoons", rate: "Sachet ₹10" },
];

export function MilkBoothsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Milk booths carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={MilkBottleIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Cold chain, short queue</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{MILK_BOOTHS.length} milk booths on the morning run</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll milk booths back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll milk booths forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MILK_BOOTHS.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 108. PoojaStoresCarousel - pooja store cards                        */
/* ------------------------------------------------------------------ */

type PoojaStore = { name: string; corner: string; best: string; while: string; rate: string };

const POOJA_STORES: PoojaStore[] = [
  { name: "Giri Traders", corner: "Temple street", best: "Flowers, agarbatti", while: "Festival stock", rate: "Jasmine ₹40" },
  { name: "Shakti Pooja Stores", corner: "Market lane", best: "Camphor, kumkum", while: "Bulk for functions", rate: "Camphor ₹60" },
  { name: "Bhakti Stores", corner: "Bus stand", best: "Festival kits", while: "Packed to order", rate: "Kit ₹250" },
  { name: "Ganesha Traders", corner: "Cross road", best: "Clay idols", while: "Seasonal", rate: "Idol ₹350" },
  { name: "Deepa Oils", corner: "Main road", best: "Gingelly, lamp oil", while: "Friday fresh", rate: "Oil ₹90" },
];

export function PoojaStoresCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pooja stores carousel">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FlowerIcon} size={17} />
          </span>
          <span className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">Everything for the Friday pooja</h3>
            <p className="mt-0.5 text-[11px] text-muted-foreground">{POOJA_STORES.length} pooja stores around the temple</p>
          </span>
        </div>
        <div className="flex shrink-0 gap-2">
          <CircleBtn onClick={() => scrollByPage(-1)} label="Scroll pooja stores back"><HugeiconsIcon icon={ArrowLeft01Icon} size={16} /></CircleBtn>
          <CircleBtn onClick={() => scrollByPage(1)} label="Scroll pooja stores forward"><HugeiconsIcon icon={ArrowRight01Icon} size={16} /></CircleBtn>
        </div>
      </div>
      <div ref={trackRef} className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {POOJA_STORES.map((s) => (
          <article key={s.name} className="flex w-52 shrink-0 snap-start flex-col rounded-md border border-border bg-card p-4 shadow-sm">
            <p className="text-[13px] font-bold leading-snug text-foreground">{s.name}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.corner}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{s.best}</span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{s.while}</span>
            </div>
            <p className="mt-auto border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground" style={{ marginTop: "auto" }}>{s.rate}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export const CAROUSEL_FAMILY = [
  { id: "v01", name: "PeekCarousel", Component: PeekCarousel },
  { id: "v02", name: "CoverflowCarousel", Component: CoverflowCarousel },
  { id: "v03", name: "CardStackCarousel", Component: CardStackCarousel },
  { id: "v04", name: "ParallaxCarousel", Component: ParallaxCarousel },
  { id: "v05", name: "FadeCarousel", Component: FadeCarousel },
  { id: "v06", name: "ThumbsCarousel", Component: ThumbsCarousel },
  { id: "v07", name: "VerticalCarousel", Component: VerticalCarousel },
  { id: "v08", name: "ScaleCenterCarousel", Component: ScaleCenterCarousel },
  { id: "v09", name: "MomentumDragCarousel", Component: MomentumDragCarousel },
  { id: "v10", name: "QuoteCarousel", Component: QuoteCarousel },
  { id: "v11", name: "RingCarousel", Component: RingCarousel },
  { id: "v12", name: "CubeCarousel", Component: CubeCarousel },
  { id: "v13", name: "AutoplayCarousel", Component: AutoplayCarousel },
  { id: "v14", name: "FlipCarousel", Component: FlipCarousel },
  { id: "v15", name: "DepthCarousel", Component: DepthCarousel },
  { id: "v16", name: "WheelCarousel", Component: WheelCarousel },
  { id: "v17", name: "CurveCarousel", Component: CurveCarousel },
  { id: "v18", name: "MemoryDeckCarousel", Component: MemoryDeckCarousel },
  { id: "v19", name: "DragStripCarousel", Component: DragStripCarousel },
  { id: "v20", name: "CompareSlider", Component: CompareSlider },
  { id: "v21", name: "ExpandCardsCarousel", Component: ExpandCardsCarousel },
  { id: "v22", name: "FreeScrollMediaStrip", Component: FreeScrollMediaStrip },
  { id: "v23", name: "FilterPillStrip", Component: FilterPillStrip },
  { id: "v24", name: "KenBurnsCarousel", Component: KenBurnsCarousel },
  { id: "v25", name: "PagedGridCarousel", Component: PagedGridCarousel },
  { id: "v26", name: "StoriesProgressCarousel", Component: StoriesProgressCarousel },
  { id: "v27", name: "TimelineSlider", Component: TimelineSlider },
  { id: "v28", name: "DeviceFrameCarousel", Component: DeviceFrameCarousel },
  { id: "v29", name: "QuoteCrossfadeCarousel", Component: QuoteCrossfadeCarousel },
  { id: "v30", name: "CoverflowSlider", Component: CoverflowSlider },
  { id: "v31", name: "StackedSwipeDeck", Component: StackedSwipeDeck },
  { id: "v32", name: "HeroFullscreenSlider", Component: HeroFullscreenSlider },
  { id: "v33", name: "PricingPlanSlider", Component: PricingPlanSlider },
  { id: "v34", name: "SyncedCompareCarousel", Component: SyncedCompareCarousel },
  { id: "v35", name: "TeamFlipCarousel", Component: TeamFlipCarousel },
  { id: "v36", name: "OnboardingSlides", Component: OnboardingSlides },
  { id: "v37", name: "EventsCarousel", Component: EventsCarousel },
  { id: "v38", name: "ChaptersCarousel", Component: ChaptersCarousel },
  { id: "v39", name: "TabbedMenuCarousel", Component: TabbedMenuCarousel },
  { id: "v40", name: "ArticlePeekCarousel", Component: ArticlePeekCarousel },
  { id: "v41", name: "BookshelfCarousel", Component: BookshelfCarousel },
  { id: "v42", name: "KanbanBoardCarousel", Component: KanbanBoardCarousel },
  { id: "v43", name: "FontPairingCarousel", Component: FontPairingCarousel },
  { id: "v44", name: "DateStripCarousel", Component: DateStripCarousel },
  { id: "v45", name: "CourseModulesCarousel", Component: CourseModulesCarousel },
  { id: "v46", name: "HomeControlsCarousel", Component: HomeControlsCarousel },
  { id: "v47", name: "LanguagePhrasesCarousel", Component: LanguagePhrasesCarousel },
  { id: "v48", name: "ServiceLogCarousel", Component: ServiceLogCarousel },
  { id: "v49", name: "PetProfilesCarousel", Component: PetProfilesCarousel },
  { id: "v50", name: "TrailConditionsCarousel", Component: TrailConditionsCarousel },
  { id: "v51", name: "WatchlistCarousel", Component: WatchlistCarousel },
  { id: "v52", name: "CoffeeBeansCarousel", Component: CoffeeBeansCarousel },
  { id: "v53", name: "SpiceRackCarousel", Component: SpiceRackCarousel },
  { id: "v54", name: "StreetFoodCarousel", Component: StreetFoodCarousel },
  { id: "v55", name: "MetroLinesCarousel", Component: MetroLinesCarousel },
  { id: "v56", name: "CricketFormCarousel", Component: CricketFormCarousel },
  { id: "v57", name: "WeekendMarketsCarousel", Component: WeekendMarketsCarousel },
  { id: "v58", name: "FolkInstrumentsCarousel", Component: FolkInstrumentsCarousel },
  { id: "v59", name: "RadioStationsCarousel", Component: RadioStationsCarousel },
  { id: "v60", name: "SeasonalFruitsCarousel", Component: SeasonalFruitsCarousel },
  { id: "v61", name: "SleeperBusesCarousel", Component: SleeperBusesCarousel },
  { id: "v62", name: "WeddingHallsCarousel", Component: WeddingHallsCarousel },
  { id: "v63", name: "TiffinServicesCarousel", Component: TiffinServicesCarousel },
  { id: "v64", name: "MusicClassesCarousel", Component: MusicClassesCarousel },
  { id: "v65", name: "PlatformBookstallsCarousel", Component: PlatformBookstallsCarousel },
  { id: "v66", name: "DrivingSchoolsCarousel", Component: DrivingSchoolsCarousel },
  { id: "v67", name: "TailorShopsCarousel", Component: TailorShopsCarousel },
  { id: "v68", name: "FlowerVendorsCarousel", Component: FlowerVendorsCarousel },
  { id: "v69", name: "CycleRepairCarousel", Component: CycleRepairCarousel },
  { id: "v70", name: "KiranaStoresCarousel", Component: KiranaStoresCarousel },
  { id: "v71", name: "PhotoStudiosCarousel", Component: PhotoStudiosCarousel },
  { id: "v72", name: "KeyMakersCarousel", Component: KeyMakersCarousel },
  { id: "v73", name: "IroningCartCarousel", Component: IroningCartCarousel },
  { id: "v74", name: "CobblerShopsCarousel", Component: CobblerShopsCarousel },
  { id: "v75", name: "CourierShopsCarousel", Component: CourierShopsCarousel },
  { id: "v76", name: "XeroxShopsCarousel", Component: XeroxShopsCarousel },
  { id: "v77", name: "BarberShopsCarousel", Component: BarberShopsCarousel },
  { id: "v78", name: "MobileRepairCarousel", Component: MobileRepairCarousel },
  { id: "v79", name: "PanShopsCarousel", Component: PanShopsCarousel },
  { id: "v80", name: "MedicalShopsCarousel", Component: MedicalShopsCarousel },
  { id: "v81", name: "TeaStallsCarousel", Component: TeaStallsCarousel },
  { id: "v82", name: "OpticalShopsCarousel", Component: OpticalShopsCarousel },
  { id: "v83", name: "JuiceShopsCarousel", Component: JuiceShopsCarousel },
  { id: "v84", name: "BakeryShopsCarousel", Component: BakeryShopsCarousel },
  { id: "v85", name: "DryCleanersCarousel", Component: DryCleanersCarousel },
  { id: "v86", name: "ApplianceRepairCarousel", Component: ApplianceRepairCarousel },
  { id: "v87", name: "HardwareShopsCarousel", Component: HardwareShopsCarousel },
  { id: "v88", name: "PaintShopsCarousel", Component: PaintShopsCarousel },
  { id: "v89", name: "SweetShopsCarousel", Component: SweetShopsCarousel },
  { id: "v90", name: "ComputerServiceCarousel", Component: ComputerServiceCarousel },
  { id: "v91", name: "TuitionTeachersCarousel", Component: TuitionTeachersCarousel },
  { id: "v92", name: "YogaClassesCarousel", Component: YogaClassesCarousel },
  { id: "v93", name: "BookBindersCarousel", Component: BookBindersCarousel },
  { id: "v94", name: "AyurvedicShopsCarousel", Component: AyurvedicShopsCarousel },
  { id: "v95", name: "UmbrellaRepairCarousel", Component: UmbrellaRepairCarousel },
  { id: "v96", name: "ChitFundsCarousel", Component: ChitFundsCarousel },
  { id: "v97", name: "PestControlCarousel", Component: PestControlCarousel },
  { id: "v98", name: "InverterBatteryCarousel", Component: InverterBatteryCarousel },
  { id: "v99", name: "PlantNurseriesCarousel", Component: PlantNurseriesCarousel },
  { id: "v100", name: "CyberCafeCarousel", Component: CyberCafeCarousel },
  { id: "v101", name: "FruitStallsCarousel", Component: FruitStallsCarousel },
  { id: "v102", name: "FurnitureShopsCarousel", Component: FurnitureShopsCarousel },
  { id: "v103", name: "TailorsCarousel", Component: TailorsCarousel },
  { id: "v104", name: "JuiceCentresCarousel", Component: JuiceCentresCarousel },
  { id: "v105", name: "VegetableStallsCarousel", Component: VegetableStallsCarousel },
  { id: "v106", name: "DhabasCarousel", Component: DhabasCarousel },
  { id: "v107", name: "MilkBoothsCarousel", Component: MilkBoothsCarousel },
  { id: "v108", name: "PoojaStoresCarousel", Component: PoojaStoresCarousel },
];
