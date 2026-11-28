"use client";

/* ============================================================
   GOAT UI - Bento Grid Family
   Copy-paste components. Theme tokens only, no hard colors.
   Features, stats, media, spotlight, expanding tiles, dashboard.
   ============================================================ */

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FlashIcon,
  Moon02Icon,
  Shield01Icon,
  Rocket01Icon,
  FavouriteIcon,
  StarIcon,
  ArrowUp01Icon,
  ArrowDown01Icon,
  Tick01Icon,
  ChartLineData01Icon,
  UserGroupIcon,
  Image01Icon,
  QuoteDownIcon,
  Clock01Icon,
  CheckmarkCircle02Icon,
  GraduationCapIcon,
  ShoppingBasket01Icon,
  Tap01Icon,
  GasStoveIcon,
  MilkBottleIcon,
  Building01Icon,
  SmartPhone01Icon,
  Wifi01Icon,
  MotorbikeIcon,
  Tv01Icon,
  RemoteControlIcon,
  Certificate01Icon,
  Passport01Icon,
  FingerPrintIcon,
  VoteIcon,
  BankIcon,
  Invoice01Icon,
  DropletIcon,
  BookOpen01Icon,
  Car01Icon,
  IdentityCardIcon,
  Bus01Icon,
  Target02Icon,
  FlameIcon,
  ZoomInAreaIcon,
  ArrowRight01Icon,
  PlayIcon,
  PauseIcon,
  SunIcon,
  SunCloudIcon,
  CloudIcon,
  CloudRainIcon,
  MoonIcon,
  WindIcon,
  Location01Icon,
  DeliveryBox01Icon,
  GlassWaterIcon,
  Book02Icon,
  Wallet01Icon,
} from "@hugeicons/core-free-icons";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const SPRING = { type: "spring", stiffness: 300, damping: 28, mass: 0.9 } as const;

const TILE = "rounded-md border border-border bg-card shadow-sm";

/** Tiny inline sparkline reading the primary token. */
function Spark({ points, className = "" }: { points: number[]; className?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const norm = points.map((p) => 30 - ((p - min) / (max - min || 1)) * 26 - 2);
  const d = points.map((_, i) => `${(i / (points.length - 1)) * 100},${norm[i]}`).join(" L");
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={className}>
      <path d={`M${d}`} fill="none" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 1. BentoFeatures - feature tiles, one hero tile                     */
/* ------------------------------------------------------------------ */

const FEATURES = [
  { icon: FlashIcon, title: "Instant interactions", text: "Springs and gestures tuned by hand. No CSS-approximation feel.", big: true },
  { icon: Moon02Icon, title: "True dark mode", text: "Every pixel reads theme tokens." },
  { icon: Shield01Icon, title: "Accessible by default", text: "Keyboard, focus rings, ARIA roles." },
  { icon: Rocket01Icon, title: "Zero install", text: "Copy the file. Nothing else." },
];

export function BentoFeatures() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Feature bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <article
            key={f.title}
            className={`group ${TILE} p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
              f.big ? "col-span-2 row-span-2 flex flex-col justify-between" : ""
            }`}
          >
            <div>
              <span className={`flex items-center justify-center rounded-md bg-primary/10 text-primary ${f.big ? "h-11 w-11" : "h-9 w-9"}`}>
                <HugeiconsIcon icon={f.icon} size={f.big ? 22 : 18} strokeWidth={1.8} />
              </span>
              <h3 className={`mt-3 font-bold text-foreground ${f.big ? "text-base sm:text-lg" : "text-sm"}`}>{f.title}</h3>
              <p className={`mt-1 leading-snug text-muted-foreground ${f.big ? "text-sm" : "text-xs"}`}>{f.text}</p>
            </div>
            {f.big && (
              <div className="mt-4 overflow-hidden rounded-md border border-border bg-muted/60">
                <img src={img("goat-museum", 640, 300)} alt="Component preview" loading="lazy" className="aspect-[2/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. BentoStats - metrics with sparklines and deltas                  */
/* ------------------------------------------------------------------ */

const STATS = [
  { label: "Copies today", value: "12,483", delta: "+18%", up: true, points: [4, 6, 5, 8, 7, 10, 12], wide: true },
  { label: "Components", value: "557", delta: "+24", up: true, points: [3, 4, 6, 6, 8, 9, 10] },
  { label: "Avg. rating", value: "4.9", delta: "+0.2", up: true, points: [6, 6.4, 6.2, 6.8, 7, 7.4, 7.6] },
  { label: "Open issues", value: "3", delta: "-12", up: false, points: [10, 9, 8, 8, 6, 5, 3] },
];

export function BentoStats() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Stats bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {STATS.map((s) => (
          <article key={s.label} className={`${TILE} p-4 sm:p-5 ${s.wide ? "col-span-2" : ""}`}>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
              <span
                className={`flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                  s.up ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-primary/10 text-primary"
                }`}
              >
                <HugeiconsIcon icon={s.up ? ArrowUp01Icon : ArrowDown01Icon} size={10} strokeWidth={2.4} />
                {s.delta}
              </span>
            </div>
            <p className="mt-1.5 text-xl font-black tabular-nums text-foreground sm:text-2xl">{s.value}</p>
            <Spark points={s.points} className="mt-2 h-8 w-full" />
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. BentoMedia - photos and text woven together                      */
/* ------------------------------------------------------------------ */

export function BentoMedia() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Media bento">
      <div className="grid auto-rows-[104px] grid-cols-2 gap-2.5 sm:auto-rows-[128px] sm:grid-cols-4 sm:gap-3">
        <figure className="col-span-2 row-span-2 overflow-hidden rounded-md border border-border">
          <img src={img("goat-coast", 720, 560)} alt="North coast" loading="lazy" className="h-full w-full object-cover" />
        </figure>
        <article className={`${TILE} col-span-2 flex items-center gap-3 p-4`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
            <HugeiconsIcon icon={Image01Icon} size={18} strokeWidth={1.8} />
          </span>
          <p className="text-xs leading-snug text-muted-foreground sm:text-sm">
            <span className="font-bold text-foreground">2,400 photos</span> organised into themed albums
          </p>
        </article>
        <figure className="row-span-2 overflow-hidden rounded-md border border-border">
          <img src={img("goat-cafe", 360, 560)} alt="Corner cafe" loading="lazy" className="h-full w-full object-cover" />
        </figure>
        <figure className="overflow-hidden rounded-md border border-border">
          <img src={img("goat-forest", 360, 280)} alt="Pine forest" loading="lazy" className="h-full w-full object-cover" />
        </figure>
        <article className={`${TILE} flex flex-col justify-center p-4`}>
          <p className="text-lg font-black tabular-nums text-foreground sm:text-xl">98%</p>
          <p className="text-[11px] text-muted-foreground">say it feels native</p>
        </article>
        <figure className="col-span-2 overflow-hidden rounded-md border border-border">
          <img src={img("goat-tokyo", 720, 280)} alt="Night district" loading="lazy" className="h-full w-full object-cover" />
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. BentoSpotlight - pointer-tracked glow on the tile                */
/* ------------------------------------------------------------------ */

const SPOT = [
  { icon: Rocket01Icon, title: "Ship faster", text: "From idea to prod in an afternoon." },
  { icon: Moon02Icon, title: "Theme aware", text: "Light and dark from one token set." },
  { icon: Shield01Icon, title: "Type safe", text: "Full TypeScript, no any leaks." },
  { icon: FlashIcon, title: "60fps motion", text: "Transform-only animations." },
];

function SpotTile({ s }: { s: (typeof SPOT)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        ref.current?.style.setProperty("--bx", `${e.clientX - r.left}px`);
        ref.current?.style.setProperty("--by", `${e.clientY - r.top}px`);
      }}
      className="group relative overflow-hidden rounded-md border border-border bg-card p-4 shadow-sm sm:p-5"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(140px circle at var(--bx, 50%) var(--by, 50%), hsl(var(--primary) / 0.12), transparent 70%)" }}
      />
      <span className="relative flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
        <HugeiconsIcon icon={s.icon} size={18} strokeWidth={1.8} />
      </span>
      <h3 className="relative mt-3 text-sm font-bold text-foreground">{s.title}</h3>
      <p className="relative mt-1 text-xs leading-snug text-muted-foreground">{s.text}</p>
    </div>
  );
}

export function BentoSpotlight() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Spotlight bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {SPOT.map((s) => (
          <SpotTile key={s.title} s={s} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. BentoExpand - tap a tile and it opens up                         */
/* ------------------------------------------------------------------ */

const EXPAND = [
  { icon: ChartLineData01Icon, title: "Analytics", text: "Live numbers for every component.", more: "Track copies, remixes and ratings per component, with weekly trends and per-theme breakdowns.", points: [3, 5, 4, 7, 8, 6, 9] },
  { icon: UserGroupIcon, title: "Community", text: "12k builders sharing remixes.", more: "Remix galleries, themed forks and a weekly showcase of the best community builds." },
  { icon: Rocket01Icon, title: "Releases", text: "New drops every week.", more: "Every Friday: new families, refinements from real usage, and migration notes when tokens change." },
];

export function BentoExpand() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Expanding bento">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
        {EXPAND.map((e, i) => {
          const isOpen = open === i;
          return (
            <motion.article
              key={e.title}
              layout
              transition={reduce ? { duration: 0 } : (SPRING as never)}
              style={{ gridColumn: isOpen ? "1 / -1" : undefined }}
              className={`${TILE} cursor-pointer ${isOpen ? "p-4 sm:p-5" : "p-3"} ${!isOpen && i === 0 ? "max-sm:col-span-1 sm:max-lg:col-span-2" : ""}`}
              onClick={() => setOpen(isOpen ? null : i)}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  setOpen(isOpen ? null : i);
                }
              }}
            >
              <motion.div layout="position" className={`flex items-center ${isOpen ? "gap-3" : "gap-2.5"}`}>
                <span className={`flex shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary ${isOpen ? "h-9 w-9" : "h-8 w-8"}`}>
                  <HugeiconsIcon icon={e.icon} size={isOpen ? 18 : 16} strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-foreground">{e.title}</h3>
                  <p className="truncate text-xs text-muted-foreground">{e.text}</p>
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.25 }}
                  className="ml-auto shrink-0 text-muted-foreground"
                >
                  <HugeiconsIcon icon={ArrowDown01Icon} size={15} strokeWidth={2} />
                </motion.span>
              </motion.div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="more"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={reduce ? { duration: 0 } : (SPRING as never)}
                    className="overflow-hidden"
                  >
                    <div className="pt-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">{e.more}</p>
                      {e.points && <Spark points={e.points} className="mt-3 h-10 w-full" />}
                      <button type="button" className="mt-4 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90">
                        Learn more
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Tap a tile to open it</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. BentoDashboard - a mini product dashboard                        */
/* ------------------------------------------------------------------ */

export function BentoDashboard() {
  const bars = [42, 68, 55, 80, 62, 92, 74];
  const tasks = [
    { t: "Review new button pack", done: true },
    { t: "Theme audit, dark pass", done: true },
    { t: "Ship gallery family", done: false },
    { t: "Record demo videos", done: false },
  ];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Dashboard bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <article className={`${TILE} col-span-2 p-4 sm:p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground">Weekly copies</p>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">+18%</span>
          </div>
          <p className="mt-1 text-2xl font-black tabular-nums text-foreground">86,210</p>
          <div className="mt-3 flex h-16 items-end gap-1.5">
            {bars.map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === bars.length - 2 ? "bg-primary" : "bg-primary/25"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </article>
        <article className={`${TILE} col-span-2 row-span-2 p-4 sm:p-5`}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-foreground">Today</p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">{tasks.filter((t) => t.done).length}/{tasks.length}</span>
          </div>
          <ul className="mt-3 space-y-2">
            {tasks.map((t) => (
              <li key={t.t} className="flex items-center gap-2.5 text-sm">
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${t.done ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {t.done && <HugeiconsIcon icon={Tick01Icon} size={11} strokeWidth={2.6} />}
                </span>
                <span className={t.done ? "text-muted-foreground line-through" : "text-foreground"}>{t.t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/2 rounded-full bg-primary" />
          </div>
          <p className="mt-1.5 text-[11px] text-muted-foreground">Half way there</p>
        </article>
        <article className={`${TILE} flex items-center gap-3 p-4`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <HugeiconsIcon icon={StarIcon} size={18} strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-sm font-black tabular-nums text-foreground">4.9</p>
            <p className="text-[11px] text-muted-foreground">2.1k reviews</p>
          </div>
        </article>
        <article className={`${TILE} flex items-center gap-3 p-4`}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={UserGroupIcon} size={18} strokeWidth={1.8} />
          </span>
          <div>
            <p className="text-sm font-black tabular-nums text-foreground">12.4k</p>
            <p className="text-[11px] text-muted-foreground">builders</p>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. BentoSocial - proof: avatars, rating, quote, press               */
/* ------------------------------------------------------------------ */

export function BentoSocial() {
  const people = ["A", "D", "K", "M", "S", "R"];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Social proof bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        <article className={`${TILE} col-span-2 p-4 sm:p-5`}>
          <div className="flex items-center">
            {people.map((p, i) => (
              <span
                key={p + i}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-xs font-bold text-primary"
                style={{ marginLeft: i === 0 ? 0 : -8, zIndex: people.length - i }}
              >
                {p}
              </span>
            ))}
            <span className="ml-2 text-xs font-semibold text-foreground">+2,400 builders this week</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Teams from 40 countries copy GOAT UI components every day.</p>
        </article>
        <article className={`${TILE} p-4 sm:p-5`}>
          <div className="flex gap-0.5 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <HugeiconsIcon key={i} icon={StarIcon} size={14} />
            ))}
          </div>
          <p className="mt-2 text-xl font-black tabular-nums text-foreground">4.9/5</p>
          <p className="text-[11px] text-muted-foreground">average rating</p>
        </article>
        <article className={`${TILE} flex flex-col justify-between p-4 sm:p-5`}>
          <HugeiconsIcon icon={FavouriteIcon} size={18} className="text-primary" />
          <p className="mt-2 text-xs font-medium leading-snug text-foreground">
            &ldquo;Feels like it was designed inside our own team.&rdquo;
          </p>
          <p className="mt-1.5 text-[10px] text-muted-foreground">Priya, design lead</p>
        </article>
        <article className={`${TILE} col-span-2 flex flex-wrap items-center justify-between gap-3 p-4 sm:col-span-4 sm:p-5`}>
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Featured in</span>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-muted-foreground/70">
            <span>UI Weekly</span>
            <span>Frontend Focus</span>
            <span>Designshot</span>
            <span>CodeDaily</span>
          </div>
        </article>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 8. BentoPricing - plan tiles with a billing toggle                  */
/* ------------------------------------------------------------------ */
const PLANS = [
  { name: "Starter", monthly: 0, yearly: 0, blurb: "For weekend projects.", points: ["All 557 components", "MIT, copy and go", "Community Discord"], featured: false },
  { name: "Pro", monthly: 8, yearly: 6, blurb: "For shipping weekly.", points: ["Everything in Starter", "New packs first", "Theming recipes"], featured: true },
  { name: "Team", monthly: 24, yearly: 19, blurb: "For design systems.", points: ["Everything in Pro", "Shared token sets", "Priority reviews"], featured: false },
];

export function BentoPricing() {
  const reduce = useReducedMotion();
  const [yearly, setYearly] = useState(false);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Pricing bento">
      <div className="mb-3 flex items-center justify-center gap-2 text-xs font-semibold">
        <span className={yearly ? "text-muted-foreground" : "text-foreground"}>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Bill yearly"
          onClick={() => setYearly((y) => !y)}
          className={`relative h-6 w-11 rounded-full transition-colors ${yearly ? "bg-primary" : "bg-muted"}`}
        >
          <motion.span
            layout
            transition={reduce ? { duration: 0 } : (SPRING as never)}
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow ${yearly ? "right-0.5" : "left-0.5"}`}
          />
        </button>
        <span className={yearly ? "text-foreground" : "text-muted-foreground"}>
          Yearly <span className="font-bold text-primary">-25%</span>
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={`${TILE} flex flex-col gap-3 p-4 sm:p-5 ${p.featured ? "ring-2 ring-primary" : ""}`}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-foreground">{p.name}</h3>
              {p.featured && (
                <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">Most copied</span>
              )}
            </div>
            <div className="flex items-end gap-1">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={yearly ? "y" : "m"}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.18, ease: "easeOut" }}
                  className="text-3xl font-black tracking-tight tabular-nums text-foreground"
                >
                  ${yearly ? p.yearly : p.monthly}
                </motion.span>
              </AnimatePresence>
              <span className="pb-1 text-xs text-muted-foreground">/ mo</span>
            </div>
            <p className="text-xs text-muted-foreground">{p.blurb}</p>
            <ul className="flex flex-col gap-1.5">
              {p.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-xs text-foreground">
                  <HugeiconsIcon icon={Tick01Icon} size={14} className="mt-0.5 shrink-0 text-primary" />
                  {pt}
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={`mt-auto rounded-md px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 ${p.featured ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground"}`}
            >
              {p.monthly === 0 ? "Copy free" : "Start trial"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. BentoTestimonials - quote wall in bento form                     */
/* ------------------------------------------------------------------ */
export function BentoTestimonials() {
  const small = [
    { name: "Aarav", text: "Shipped our landing in a day.", stars: 5 },
    { name: "Diya", text: "No jank, no layout jumps.", stars: 5 },
    { name: "Kiran", text: "Changed two tokens, done.", stars: 4 },
  ];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Testimonials bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <figure className={`${TILE} m-0 flex flex-col gap-3 p-4 sm:col-span-2 sm:row-span-2 sm:p-6`}>
          <HugeiconsIcon icon={QuoteDownIcon} size={22} className="text-primary" />
          <blockquote className="text-base font-semibold leading-snug text-foreground sm:text-lg">
            Feels like it was designed inside our own team. We pasted three grids and shipped the same afternoon.
          </blockquote>
          <figcaption className="mt-auto flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-black text-primary">P</span>
            <span>
              <span className="block text-xs font-bold text-foreground">Priya</span>
              <span className="block text-[11px] text-muted-foreground">Design lead</span>
            </span>
          </figcaption>
        </figure>
        <div className={`${TILE} flex flex-col gap-1 p-4`}>
          <div className="flex gap-0.5 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <HugeiconsIcon key={i} icon={StarIcon} size={14} />
            ))}
          </div>
          <p className="text-2xl font-black tracking-tight text-foreground">4.9/5</p>
          <p className="text-[11px] text-muted-foreground">average rating</p>
        </div>
        <div className={`${TILE} flex flex-col gap-1.5 p-4`}>
          <div className="flex -space-x-1.5">
            {["A", "D", "K", "H", "S"].map((n) => (
              <span key={n} className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-card bg-primary/10 text-[10px] font-black text-primary">{n}</span>
            ))}
          </div>
          <p className="text-xs font-bold text-foreground">+2,400 builders</p>
          <p className="text-[11px] text-muted-foreground">joined this week</p>
        </div>
        {small.map((q) => (
          <figure key={q.name} className={`${TILE} m-0 flex flex-col gap-2 p-4`}>
            <blockquote className="text-xs font-semibold leading-snug text-foreground">{q.text}</blockquote>
            <figcaption className="mt-auto flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted-foreground">{q.name}</span>
              <span className="flex gap-0.5 text-primary">
                {Array.from({ length: q.stars }).map((_, i) => (
                  <HugeiconsIcon key={i} icon={StarIcon} size={10} />
                ))}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. BentoTimeline - shipped / building / next lanes                 */
/* ------------------------------------------------------------------ */
const LANES = [
  { title: "Shipped", icon: CheckmarkCircle02Icon, chip: "bg-primary text-primary-foreground", items: ["Glass controls", "Token audit", "557th component"], progress: null as number | null },
  { title: "Building", icon: Rocket01Icon, chip: "bg-primary/10 text-primary", items: ["Ring carousel", "CLI installer v2"], progress: 0.62 },
  { title: "Next", icon: Clock01Icon, chip: "bg-muted text-muted-foreground", items: ["Chart packs", "Figma sync", "Blocks marketplace"], progress: null },
];

export function BentoTimeline() {
  const reduce = useReducedMotion();
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Timeline bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {LANES.map((l) => (
          <div key={l.title} className={`${TILE} flex flex-col gap-3 p-4 sm:p-5`}>
            <div className="flex items-center gap-2">
              <span className={`flex h-7 w-7 items-center justify-center rounded-md ${l.chip}`}>
                <HugeiconsIcon icon={l.icon} size={15} strokeWidth={2} />
              </span>
              <h3 className="text-sm font-bold text-foreground">{l.title}</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {l.items.map((it) => (
                <li key={it} className="flex items-center gap-2 text-xs text-foreground">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                  {it}
                </li>
              ))}
            </ul>
            {l.progress !== null && (
              <div className="mt-auto">
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    initial={{ width: "0%" }}
                    animate={{ width: `${l.progress * 100}%` }}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-muted-foreground">62% there</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v11 BentoCountUp - stats that count up when they scroll into view    */
/* ------------------------------------------------------------------ */
function CountUp({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) =>
    v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  );
  useEffect(() => {
    if (!inView) return;
    if (reduce) { mv.set(to); return; }
    const controls = animate(mv, to, { type: "spring", stiffness: 55, damping: 16, mass: 1 });
    return () => controls.stop();
  }, [inView, reduce, mv, to]);
  return (
    <span ref={ref}>
      <motion.span className="tabular-nums">{text}</motion.span>
      {suffix}
    </span>
  );
}

export function BentoCountUp() {
  const stats = [
    { icon: ChartLineData01Icon, label: "Copies today", value: 12483, suffix: "", delta: "+18%" },
    { icon: Image01Icon, label: "Components", value: 605, suffix: "", delta: "+14" },
    { icon: StarIcon, label: "Avg rating", value: 4.9, suffix: "/5", delta: "+0.2", decimals: 1 },
    { icon: UserGroupIcon, label: "Builders", value: 12400, suffix: "+", delta: "+300" },
  ];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Live stats bento">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className={TILE + " flex flex-col gap-2 p-4"}>
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                <HugeiconsIcon icon={s.icon} size={17} />
              </span>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">{s.delta}</span>
            </div>
            <p className="text-2xl font-black tracking-tight text-foreground">
              <CountUp to={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v12 BentoFAQ - accordion tiles in a bento grid                       */
/* ------------------------------------------------------------------ */
const FAQS = [
  { q: "Is it really copy-paste?", a: "Yes. Every component is one self-contained TSX file. No package to install, no version to chase." },
  { q: "Does dark mode work?", a: "Every pixel reads the site's theme tokens, so light and dark both work with zero extra code." },
  { q: "What about motion?", a: "Springs are hand-tuned per component, and every animation collapses when the user prefers reduced motion." },
  { q: "Can I change the icons?", a: "All icons come from Hugeicons free set. Swap any import for another icon in one line." },
  { q: "Does it work at 360px?", a: "Every component is checked at 360, 768 and 1280. Layouts reflow, nothing stretches." },
  { q: "MIT licensed?", a: "Copy it, ship it, sell what you build with it. No attribution needed." },
];
export function BentoFAQ() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);
  const t = reduce ? { duration: 0 } : (SPRING as never);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="FAQ bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {FAQS.map((f, i) => {
          const on = open === i;
          return (
            <div key={f.q} className={TILE + " overflow-hidden"}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <span className="text-sm font-bold text-foreground">{f.q}</span>
                <motion.span animate={{ rotate: on ? 180 : 0 }} transition={t} className="shrink-0 text-muted-foreground">
                  <HugeiconsIcon icon={ArrowDown01Icon} size={16} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={t}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-4 text-xs leading-relaxed text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v13 MovingBento - fixed tiles whose content cycles on a timer        */
/* ------------------------------------------------------------------ */
const MOVING_SETS = [
  [
    { icon: FlashIcon, title: "Instant interactions", body: "Springs and gestures tuned by hand, no CSS approximations." },
    { icon: Moon02Icon, title: "True dark mode", body: "Every pixel reads theme tokens. One token set." },
    { icon: Rocket01Icon, title: "Zero install", body: "Copy the file. Nothing else to add." },
  ],
  [
    { icon: Shield01Icon, title: "Accessible by default", body: "Keyboard support, focus rings, ARIA roles." },
    { icon: StarIcon, title: "4.9 average rating", body: "From 2,400 builders this week." },
    { icon: ChartLineData01Icon, title: "12k copies a day", body: "And climbing every single week." },
  ],
  [
    { icon: QuoteDownIcon, title: "Feels hand-made", body: "Priya, design lead, after pasting three grids." },
    { icon: CheckmarkCircle02Icon, title: "613 shipped", body: "Each one checked at three widths." },
    { icon: Clock01Icon, title: "Ships weekly", body: "New packs land every Friday." },
  ],
];
export function MovingBento() {
  const reduce = useReducedMotion();
  const [set, setSet] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setSet((s) => (s + 1) % MOVING_SETS.length), 3000);
    return () => clearInterval(id);
  }, [reduce]);
  const t = reduce ? { duration: 0 } : (SPRING as never);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Moving bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {MOVING_SETS[set].map((c, i) => (
          <div key={i} className={TILE + " h-32 overflow-hidden p-4"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={set + "-" + i}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -14 }}
                transition={t}
                className="flex h-full flex-col gap-1.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <HugeiconsIcon icon={c.icon} size={17} />
                </span>
                <p className="text-sm font-bold text-foreground">{c.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{c.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Content cycles every few seconds - the grid stays put.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v14 MagnifiedBento - drag a lens over the scrolling chip wall       */
/* ------------------------------------------------------------------ */
const SKILLS = ["Galleries", "Carousels", "Marquees", "Bento grids", "Drawers", "Toasts", "Avatars", "Calendars", "Lightboxes", "Decks", "Masonry", "Tickers"];

export function MagnifiedBento() {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const lx = useMotionValue(60);
  const ly = useMotionValue(48);
  const Z = 1.8;
  const R = 44;
  const ix = useTransform(lx, (v) => -(v * Z) + R);
  const iy = useTransform(ly, (v) => -(v * Z) + R);
  const wall = (key: string) => (
    <div key={key} className={`grid w-[300px] grid-cols-2 gap-2 p-3 ${reduce ? "" : "bf-chipwall"}`}>
      {[...SKILLS, ...SKILLS].map((s, i) => (
        <span key={i} className="whitespace-nowrap rounded-md border border-border bg-muted px-2.5 py-1.5 text-center text-[11px] font-medium text-muted-foreground">
          {s}
        </span>
      ))}
    </div>
  );
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Magnified bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className={`${TILE} flex flex-col justify-center gap-2 p-5`}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <HugeiconsIcon icon={ZoomInAreaIcon} size={16} />
          </span>
          <h3 className="text-sm font-bold text-foreground">Every block, up close</h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            The catalogue never sits still. Drag the lens across the wall to read every family without leaving the tile.
          </p>
          <Spark points={[3, 5, 4, 7, 6, 9, 8, 12]} className="mt-1 h-8 w-full text-primary" />
        </div>
        <div ref={panelRef} className={`${TILE} relative h-56 overflow-hidden`}>
          {wall("base")}
          <motion.div
            className="absolute left-0 top-0 z-10 cursor-grab overflow-hidden rounded-full border-2 border-primary/40 bg-card/70 shadow-lg backdrop-blur-[2px] active:cursor-grabbing"
            style={{ width: R * 2, height: R * 2, x: lx, y: ly }}
            drag
            dragConstraints={panelRef}
            dragElastic={0}
            dragMomentum={false}
            aria-hidden
          >
            <motion.div style={{ x: ix, y: iy, scale: Z, transformOrigin: "0 0", width: "max-content" }}>{wall("zoom")}</motion.div>
          </motion.div>
          <span className="pointer-events-none absolute bottom-2 right-2 z-20 rounded-md bg-background/80 px-2 py-0.5 text-[9px] text-muted-foreground">drag the lens</span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v15 TabbedBentoCard - tabs swap the preview inside one tile         */
/* ------------------------------------------------------------------ */
const TAB_DEFS = [
  { id: "preview", label: "Preview" },
  { id: "stats", label: "Stats" },
  { id: "activity", label: "Activity" },
];

export function TabbedBentoCard() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState("preview");
  const pane = {
    initial: { opacity: 0, y: reduce ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduce ? 0 : -8 },
    transition: { duration: 0.18 },
  } as const;
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Tabbed bento card">
      <div className={`${TILE} mx-auto max-w-md overflow-hidden`}>
        <div className="flex gap-1 border-b border-border p-2" role="tablist" aria-label="Card views">
          {TAB_DEFS.map((td) => (
            <button
              key={td.id}
              role="tab"
              aria-selected={tab === td.id}
              onClick={() => setTab(td.id)}
              className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === td.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === td.id && (
                <motion.span layoutId="bf-tab-pill" className="absolute inset-0 rounded-md bg-muted" transition={reduce ? { duration: 0 } : SPRING} />
              )}
              <span className="relative z-10">{td.label}</span>
            </button>
          ))}
        </div>
        <div className="relative h-48 p-4">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "preview" && (
              <motion.div key="preview" {...pane}>
                <div className="grid grid-cols-3 gap-2">
                  {["goat-lake", "goat-dunes", "goat-forest", "goat-coast", "goat-valley", "goat-peak"].map((s) => (
                    <img key={s} src={img(s, 160, 120)} alt="" className="h-14 w-full rounded-[4px] object-cover" draggable={false} />
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted-foreground">MasonryGallery - six photos, captions on hover.</p>
              </motion.div>
            )}
            {tab === "stats" && (
              <motion.div key="stats" {...pane}>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { n: "618", l: "blocks" },
                    { n: "4.9", l: "rating" },
                    { n: "12k", l: "copies" },
                  ].map((s) => (
                    <div key={s.l} className="rounded-md border border-border bg-muted/50 p-3 text-center">
                      <div className="text-lg font-bold text-foreground">{s.n}</div>
                      <div className="text-[10px] text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
                <Spark points={[4, 6, 5, 8, 7, 10, 9, 12]} className="mt-4 h-10 w-full text-primary" />
              </motion.div>
            )}
            {tab === "activity" && (
              <motion.div key="activity" {...pane}>
                <ul className="space-y-2.5">
                  {[
                    "Diya copied PolaroidFanGallery",
                    "Aarav starred the marquee pack",
                    "Kiran pasted a bento into prod",
                  ].map((a) => (
                    <li key={a} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <HugeiconsIcon icon={Tick01Icon} size={11} />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v16 LiveCellsBento - status board whose cells light in sequence     */
/* ------------------------------------------------------------------ */
const CELL_COUNT = 24;

export function LiveCellsBento() {
  const reduce = useReducedMotion();
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setPulse((p) => (p + 1) % CELL_COUNT), 450);
    return () => clearInterval(id);
  }, [reduce]);
  const heat = (i: number) => {
    const d = (pulse - i + CELL_COUNT) % CELL_COUNT;
    if (d === 0) return "bg-primary/70";
    if (d === 1) return "bg-primary/40";
    if (d === 2) return "bg-primary/20";
    if (d === 3) return "bg-primary/10";
    return "bg-muted";
  };
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Live cells bento">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className={`${TILE} flex flex-col justify-center gap-2 p-5`}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <HugeiconsIcon icon={ChartLineData01Icon} size={16} />
          </span>
          <h3 className="text-sm font-bold text-foreground">Always on</h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Uptime across every region, pulsing live. The board below is the last few seconds of traffic, one cell at a time.
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="text-[11px] font-semibold text-foreground">All systems normal</span>
          </div>
        </div>
        <div className={`${TILE} p-4`} aria-hidden>
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: CELL_COUNT }, (_, i) => (
              <span key={i} className={`h-7 rounded-[4px] transition-colors duration-300 sm:h-8 ${heat(i)}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v17 IntegrationsHubBento - chips around a hub light their link      */
/* ------------------------------------------------------------------ */
const HUB_CHIPS = ["Gmail", "Calendar", "Drive", "Slack", "Linear", "Notion", "GitHub", "Figma"];
const HUB_POS = [
  { x: 16.6, y: 16.6 },
  { x: 50, y: 16.6 },
  { x: 83.3, y: 16.6 },
  { x: 16.6, y: 50 },
  { x: 83.3, y: 50 },
  { x: 16.6, y: 83.3 },
  { x: 50, y: 83.3 },
  { x: 83.3, y: 83.3 },
];

export function IntegrationsHubBento() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Integrations hub bento">
      <div className={`${TILE} relative mx-auto max-w-md p-4`}>
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          {HUB_POS.map((pos, i) => (
            <line
              key={i}
              x1="50"
              y1="50"
              x2={pos.x}
              y2={pos.y}
              className={active === i ? "stroke-primary" : "stroke-border"}
              strokeWidth={active === i ? 0.9 : 0.5}
              style={{ transition: "stroke 200ms" }}
            />
          ))}
        </svg>
        <div className="relative grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }, (_, cell) => {
            if (cell === 4) {
              return (
                <div key="hub" className="flex h-16 flex-col items-center justify-center rounded-md border border-primary/30 bg-primary/10 text-center">
                  <span className="text-xs font-bold text-foreground">{active === null ? "GOAT" : HUB_CHIPS[active]}</span>
                  <span className="text-[9px] text-muted-foreground">{active === null ? "hub" : "connected"}</span>
                </div>
              );
            }
            const chipIdx = cell < 4 ? cell : cell - 1;
            return (
              <button
                key={HUB_CHIPS[chipIdx]}
                type="button"
                onMouseEnter={() => setActive(chipIdx)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(chipIdx)}
                onBlur={() => setActive(null)}
                className={`flex h-16 items-center justify-center rounded-md border text-[11px] font-semibold transition-colors ${
                  active === chipIdx ? "border-primary/50 bg-primary/10 text-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {HUB_CHIPS[chipIdx]}
              </button>
            );
          })}
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Hover an integration - its link to the hub lights up.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 18. MockupBento - a real library page window + supporting data      */
/* ------------------------------------------------------------------ */
export function MockupBento() {
  const reduce = useReducedMotion();
  const rows = [
    { name: "KenBurnsCarousel", meta: "Carousel", chip: "New" },
    { name: "PeekCarousel", meta: "Carousel", chip: "Stable" },
    { name: "LiveFeedMarquee", meta: "Marquee", chip: "New" },
    { name: "MasonryGallery", meta: "Gallery", chip: "Stable" },
  ];
  const log = [
    { v: "0.9.2", text: "Marquee drag inertia fixed", when: "2d" },
    { v: "0.9.1", text: "Gallery lightbox keeps focus", when: "6d" },
    { v: "0.9.0", text: "Bento grid family lands", when: "1w" },
  ];
  const keys = [
    { label: "Copy source", k: "C" },
    { label: "Toggle theme", k: "T" },
    { label: "Search catalog", k: "/" },
  ];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const bars = [42, 68, 35, 80, 58, 22, 18];
  return (
    <section className="w-full max-w-3xl" aria-label="Library preview bento">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {/* hero: the actual catalog page in a window */}
        <div className={`${TILE} col-span-2 overflow-hidden sm:row-span-2`}>
          <div className="flex items-center gap-2 border-b border-border px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            <span className="ml-1 flex-1 truncate rounded-sm bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
              goatui.vercel.app/catalog
            </span>
          </div>
          <div className="p-3 sm:p-4">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-bold text-foreground">Media</h3>
              <span className="text-[10px] text-muted-foreground">24 components</span>
            </div>
            <div className="mt-2.5 border-y border-border">
              {rows.map((r, i) => (
                <div key={r.name} className={`flex items-center justify-between py-1.5 ${i > 0 ? "border-t border-border" : ""}`}>
                  <div className="min-w-0">
                    <span className="block truncate font-mono text-[11px] font-semibold text-foreground">{r.name}</span>
                    <span className="text-[9px] uppercase tracking-wide text-muted-foreground">{r.meta}</span>
                  </div>
                  <span
                    className={`ml-2 shrink-0 rounded-sm border px-1.5 py-0.5 text-[9px] font-semibold ${
                      r.chip === "New"
                        ? "border-primary/40 bg-primary/5 text-primary"
                        : "border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {r.chip}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="rounded-md bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">Copy code</span>
              <span className="text-[10px] text-muted-foreground">Updated today</span>
            </div>
          </div>
        </div>
        {/* changelog */}
        <div className={`${TILE} col-span-2 p-3.5 sm:col-span-2 sm:p-4`}>
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-foreground">Changelog</h3>
            <span className="flex items-center gap-0.5 text-[10px] font-semibold text-primary">
              All changes
              <HugeiconsIcon icon={ArrowRight01Icon} size={11} />
            </span>
          </div>
          <ul className="mt-1.5">
            {log.map((e, i) => (
              <li key={e.v} className={`flex items-baseline gap-2 py-1.5 ${i > 0 ? "border-t border-border" : ""}`}>
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground">{e.v}</span>
                <span className="min-w-0 flex-1 truncate text-[11px] text-foreground">{e.text}</span>
                <span className="shrink-0 text-[9px] text-muted-foreground">{e.when}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* shortcuts */}
        <div className={`${TILE} p-3.5 sm:p-4`}>
          <h3 className="text-xs font-bold text-foreground">Shortcuts</h3>
          <ul className="mt-1.5">
            {keys.map((s, i) => (
              <li key={s.label} className={`flex items-center justify-between py-1 ${i > 0 ? "border-t border-border" : ""}`}>
                <span className="text-[11px] text-foreground">{s.label}</span>
                <kbd className="rounded-sm border border-border bg-muted px-1.5 py-0.5 font-mono text-[9px] text-muted-foreground">
                  {s.k}
                </kbd>
              </li>
            ))}
          </ul>
        </div>
        {/* weekly copies, real weekday axis */}
        <div className={`${TILE} p-3.5 sm:p-4`}>
          <div className="flex items-baseline justify-between">
            <h3 className="text-xs font-bold text-foreground">Copies this week</h3>
            <span className="text-xs font-bold text-foreground">312</span>
          </div>
          <div aria-hidden className="mt-2 flex h-12 items-end gap-1">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className="flex-1 rounded-sm bg-primary/70"
                initial={reduce ? { height: `${h}%` } : { height: "8%" }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={reduce ? { duration: 0 } : { ...SPRING, delay: i * 0.05 }}
              />
            ))}
          </div>
          <div aria-hidden className="mt-1 flex gap-1">
            {days.map((d, i) => (
              <span key={i} className="flex-1 text-center text-[8px] text-muted-foreground">
                {d}
              </span>
            ))}
          </div>
          <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">Peak Thursday, right after the marquee drop.</p>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 19. DotFieldBento - canvas dot grid that bends toward the cursor    */
/* ------------------------------------------------------------------ */
function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const cv = ref.current;
    const parent = cv?.parentElement;
    if (!cv || !parent) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      cv.width = parent.clientWidth * dpr;
      cv.height = parent.clientHeight * dpr;
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(parent);

    const draw = () => {
      const w = cv.width;
      const h = cv.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(parent).color;
      const gap = 24 * dpr;
      const R = 110 * dpr;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          let ox = 0;
          let oy = 0;
          let r = 1.4 * dpr;
          const dx = mouse.x * dpr - x;
          const dy = mouse.y * dpr - y;
          const d = Math.hypot(dx, dy);
          if (d < R) {
            const f = 1 - d / R;
            ox = (dx / (d || 1)) * f * 12 * dpr;
            oy = (dy / (d || 1)) * f * 12 * dpr;
            r = (1.4 + f * 1.6) * dpr;
          }
          ctx.globalAlpha = d < R ? 0.85 : 0.35;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    draw();
    if (reduce) return () => ro.disconnect();
    const move = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      draw();
    };
    const leave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      draw();
    };
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, [reduce]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

export function DotFieldBento() {
  return (
    <section className="w-full max-w-3xl" aria-label="Dot field bento">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        <div className={`${TILE} relative col-span-2 row-span-2 min-h-52 overflow-hidden text-foreground sm:min-h-64`}>
          <DotField />
          <div className="pointer-events-none relative p-4 sm:p-5">
            <h3 className="text-sm font-bold text-foreground">A canvas that notices you</h3>
            <p className="mt-1 max-w-40 text-xs text-muted-foreground">The field bends toward the pointer. No React state per frame.</p>
          </div>
        </div>
        <div className={`${TILE} p-4 sm:p-5`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
            <HugeiconsIcon icon={FlashIcon} size={18} strokeWidth={1.8} />
          </span>
          <h3 className="mt-3 text-sm font-bold text-foreground">Zero re-renders</h3>
          <p className="mt-1 text-xs text-muted-foreground">Drawn straight to canvas on pointermove.</p>
        </div>
        <div className={`${TILE} p-4 sm:p-5`}>
          <p className="text-2xl font-black tracking-tight text-foreground">1</p>
          <p className="mt-1 text-xs text-muted-foreground">canvas element, about 60 lines, no dependencies</p>
        </div>
        <div className={`${TILE} col-span-2 p-4 sm:col-span-2 sm:p-5`}>
          <h3 className="text-sm font-bold text-foreground">Calm by default</h3>
          <p className="mt-1 text-xs text-muted-foreground">Under prefers-reduced-motion the field holds a static grid - same layout, no chase.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 20. ShiftRevealBento - front face shifts up to reveal the detail    */
/* ------------------------------------------------------------------ */
const SHIFT_TILES = [
  { icon: FlashIcon, title: "Motion engine", blurb: "Hand-tuned springs", detail: "Every gesture runs on damped spring physics, never linear-feeling tweens.", cta: "See the curves" },
  { icon: Moon02Icon, title: "Token theming", blurb: "Light and dark", detail: "Colours come from CSS variables, so one skin covers the whole grid.", cta: "Read tokens" },
  { icon: Shield01Icon, title: "Audit ready", blurb: "ARIA + keyboard", detail: "Roles, focus rings and roving tabindex ship in every component.", cta: "View checklist" },
  { icon: Rocket01Icon, title: "Ship fast", blurb: "Copy, paste, done", detail: "Self-contained TSX that respects your theme the moment it lands.", cta: "Get the files" },
];

function ShiftTile({ t }: { t: (typeof SHIFT_TILES)[number] }) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className={`relative h-44 overflow-hidden text-left sm:h-48 ${TILE}`}
    >
      <span className="absolute inset-0 flex flex-col justify-between bg-muted p-4">
        <span className="text-[11px] leading-snug text-muted-foreground sm:text-xs">{t.detail}</span>
        <span className="flex items-center gap-1 text-xs font-bold text-primary">
          {t.cta}
          <HugeiconsIcon icon={ArrowRight01Icon} size={13} />
        </span>
      </span>
      <motion.span
        className="absolute inset-0 flex flex-col justify-between bg-card p-4"
        initial={false}
        animate={on ? (reduce ? { opacity: 0 } : { y: "-100%" }) : { opacity: 1, y: 0 }}
        transition={reduce ? { duration: 0.15 } : SPRING}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-muted text-primary">
          <HugeiconsIcon icon={t.icon} size={17} />
        </span>
        <span>
          <span className="block text-sm font-bold text-foreground">{t.title}</span>
          <span className="mt-0.5 block text-[11px] text-muted-foreground">{t.blurb}</span>
        </span>
      </motion.span>
    </button>
  );
}

export function ShiftRevealBento() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Shift reveal bento">
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
        {SHIFT_TILES.map((t) => (
          <ShiftTile key={t.title} t={t} />
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Hover or focus a tile and its face shifts away to show the detail beneath.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 21. WaveformPlayerBento - playable waveform scrub + track data      */
/* ------------------------------------------------------------------ */
const WAVE_BARS = Array.from({ length: 48 }, (_, i) =>
  Math.round(22 + 62 * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.55) * 0.4))
);

export function WaveformPlayerBento() {
  const DUR = 94;
  const [pos, setPos] = useState(28);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPos((p) => (p + 0.2 >= DUR ? 0 : p + 0.2)), 200);
    return () => clearInterval(id);
  }, [playing]);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const played = Math.round((pos / DUR) * WAVE_BARS.length);
  const seek = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setPos(ratio * DUR);
  };
  const next = [
    { title: "Bento sketches", dur: "0:58" },
    { title: "Gallery walkthrough", dur: "2:12" },
    { title: "Carousel field test", dur: "1:47" },
  ];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Audio player bento">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {/* player */}
        <div className={`${TILE} col-span-2 p-4 sm:p-5`}>
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-bold text-foreground">Marquee field notes</h3>
              <p className="text-[11px] text-muted-foreground">goat.ui sounds</p>
            </div>
            <button
              type="button"
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((v) => !v)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} size={16} />
            </button>
          </div>
          <div
            className="mt-3 flex h-12 cursor-pointer items-center gap-[3px]"
            role="slider"
            aria-label="Seek"
            aria-valuemin={0}
            aria-valuemax={DUR}
            aria-valuenow={Math.round(pos)}
            onPointerDown={seek}
          >
            {WAVE_BARS.map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-full ${i < played ? "bg-primary" : "bg-muted-foreground/25"}`}
              />
            ))}
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>{fmt(pos)}</span>
            <span>{fmt(DUR)}</span>
          </div>
        </div>
        {/* up next */}
        <div className={`${TILE} p-3.5 sm:p-4`}>
          <h3 className="text-xs font-bold text-foreground">Up next</h3>
          <ul className="mt-1.5">
            {next.map((t, i) => (
              <li key={t.title} className={`flex items-baseline justify-between gap-2 py-1.5 ${i > 0 ? "border-t border-border" : ""}`}>
                <span className="min-w-0 truncate text-[11px] text-foreground">{t.title}</span>
                <span className="shrink-0 font-mono text-[9px] text-muted-foreground">{t.dur}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* format */}
        <div className={`${TILE} flex flex-col justify-between p-3.5 sm:p-4`}>
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-foreground">Format</h3>
            <span className="rounded-sm border border-primary/40 bg-primary/5 px-1.5 py-0.5 text-[9px] font-bold text-primary">FLAC</span>
          </div>
          <ul className="mt-1.5 space-y-1 text-[11px]">
            <li className="flex justify-between"><span className="text-muted-foreground">Depth</span><span className="font-mono text-foreground">24-bit</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Rate</span><span className="font-mono text-foreground">48 kHz</span></li>
            <li className="flex justify-between"><span className="text-muted-foreground">Size</span><span className="font-mono text-foreground">18.2 MB</span></li>
          </ul>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v22 BentoMosaicGrid - every cell declares its own span via data;   */
/* a travel journal mosaic mixing photos, a field note and a route    */
/* ------------------------------------------------------------------ */

type MosaicCell =
  | { kind: "photo"; seed: string; title: string; tag: string; c: number; r: number }
  | { kind: "note"; title: string; text: string; c: number; r: number }
  | { kind: "route"; title: string; stops: string[]; c: number; r: number };

const MOSAIC: MosaicCell[] = [
  { kind: "photo", seed: "goat-coast", title: "North coast", tag: "Day 1", c: 2, r: 2 },
  { kind: "photo", seed: "goat-valley", title: "Green valley", tag: "Day 2", c: 1, r: 1 },
  { kind: "note", title: "Field note", text: "Fog lifted by nine. The ridge path is all switchbacks after the bridge, and the summit cairn is easy to miss in cloud.", c: 1, r: 2 },
  { kind: "photo", seed: "goat-peak", title: "Snow peak", tag: "Day 3", c: 1, r: 1 },
  { kind: "route", title: "Route", stops: ["Harbor gate", "Ridge path", "Summit cairn", "Old bothy"], c: 1, r: 2 },
  { kind: "photo", seed: "goat-forest", title: "Pine forest", tag: "Day 4", c: 2, r: 1 },
];

export function BentoMosaicGrid() {
  const reduce = useReducedMotion();
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Travel journal mosaic">
      <div
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        style={{ gridAutoRows: "clamp(5.25rem, 18vw, 7rem)", gridAutoFlow: "dense" }}
      >
        {MOSAIC.map((cell, i) => {
          const span = { gridColumn: `span ${cell.c} / span ${cell.c}`, gridRow: `span ${cell.r} / span ${cell.r}` };
          const reveal = reduce
            ? {}
            : {
                initial: { opacity: 0, y: 14 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, margin: "-8% 0px" },
                transition: { ...SPRING, delay: i * 0.05 },
              };
          if (cell.kind === "photo") {
            return (
              <motion.figure key={cell.title} style={span} {...reveal} className={`${TILE} relative m-0 overflow-hidden`}>
                <img src={img(cell.seed, 560, 560)} alt={cell.title} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-2 pt-6">
                  <span className="min-w-0 truncate text-[11px] font-semibold text-white">{cell.title}</span>
                  <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{cell.tag}</span>
                </figcaption>
              </motion.figure>
            );
          }
          if (cell.kind === "note") {
            return (
              <motion.div key={cell.title} style={span} {...reveal} className={`${TILE} flex min-h-0 flex-col p-3`}>
                <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{cell.title}</span>
                <p className="mt-1.5 line-clamp-4 text-[11px] leading-snug text-foreground">{cell.text}</p>
              </motion.div>
            );
          }
          return (
            <motion.div key={cell.title} style={span} {...reveal} className={`${TILE} flex min-h-0 flex-col p-3`}>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{cell.title}</span>
              <ol className="mt-1.5 space-y-1">
                {cell.stops.map((s, j) => (
                  <li key={s} className="flex items-center gap-1.5 text-[11px] text-foreground">
                    <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[8px] font-bold tabular-nums text-primary">{j + 1}</span>
                    <span className="min-w-0 truncate">{s}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v23 BentoHeatmap - contributions heatmap with streak and best-day  */
/* tiles; deterministic demo data, primary-token intensity scale      */
/* ------------------------------------------------------------------ */

const HEAT_WEEKS = 16;
const heatVal = (w: number, d: number) => (w * 7 + d * 13 + ((w * d) % 5) + w * d * 3) % 9;
const HEAT_LEVEL = ["bg-muted", "bg-primary/20", "bg-primary/40", "bg-primary/65", "bg-primary"];

export function BentoHeatmap() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let total = 0;
  let best = { w: 0, d: 0, v: -1 };
  for (let w = 0; w < HEAT_WEEKS; w++) {
    for (let d = 0; d < 7; d++) {
      const v = heatVal(w, d);
      total += v;
      if (v > best.v) best = { w, d, v };
    }
  }
  let streak = 0;
  outer: for (let w = HEAT_WEEKS - 1; w >= 0; w--) {
    for (let d = 6; d >= 0; d--) {
      if (heatVal(w, d) > 0) streak++;
      else break outer;
    }
  }
  const level = (v: number) => (v === 0 ? 0 : Math.min(4, 1 + Math.floor((v / 9) * 3.99)));
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Activity heatmap">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
        <div className={`${TILE} overflow-x-auto p-3.5`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">Contributions</span>
            <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{total} in {HEAT_WEEKS} weeks</span>
          </div>
          <div className="mt-2.5 flex gap-[3px]">
            {Array.from({ length: HEAT_WEEKS }).map((_, w) => (
              <div key={w} className="flex shrink-0 flex-col gap-[3px]">
                {Array.from({ length: 7 }).map((_, d) => {
                  const v = heatVal(w, d);
                  return (
                    <span
                      key={d}
                      title={`${days[d]}, week ${w + 1}: ${v} commits`}
                      className={`h-3 w-3 rounded-[3px] ${HEAT_LEVEL[level(v)]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-end gap-1 text-[9px] text-muted-foreground">
            Less
            {HEAT_LEVEL.map((c, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-[3px] ${c}`} />
            ))}
            More
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:grid-rows-2">
          <div className={`${TILE} flex flex-col justify-center gap-0.5 p-3.5`}>
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Current streak</span>
            <span className="text-xl font-bold tabular-nums text-foreground">{streak} days</span>
            <span className="text-[10px] text-muted-foreground">still going</span>
          </div>
          <div className={`${TILE} flex flex-col justify-center gap-0.5 p-3.5`}>
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Best day</span>
            <span className="text-xl font-bold tabular-nums text-foreground">{best.v} commits</span>
            <span className="text-[10px] text-muted-foreground">{days[best.d]}, week {best.w + 1}</span>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v24 WeatherBento - current conditions, hourly strip and 5-day row  */
/* ------------------------------------------------------------------ */

const HOURLY = [
  { t: "Now", temp: 29, icon: SunCloudIcon },
  { t: "1 PM", temp: 30, icon: SunIcon },
  { t: "2 PM", temp: 31, icon: SunIcon },
  { t: "3 PM", temp: 30, icon: CloudIcon },
  { t: "4 PM", temp: 28, icon: CloudRainIcon },
  { t: "5 PM", temp: 27, icon: CloudRainIcon },
  { t: "6 PM", temp: 26, icon: MoonIcon },
];

const WEEK = [
  { d: "Mon", hi: 31, lo: 24, icon: SunIcon },
  { d: "Tue", hi: 30, lo: 24, icon: SunCloudIcon },
  { d: "Wed", hi: 28, lo: 23, icon: CloudRainIcon },
  { d: "Thu", hi: 29, lo: 23, icon: CloudRainIcon },
  { d: "Fri", hi: 31, lo: 24, icon: SunCloudIcon },
];

export function WeatherBento() {
  const weekMin = Math.min(...WEEK.map((w) => w.lo));
  const weekMax = Math.max(...WEEK.map((w) => w.hi));
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Weather">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.1fr_1fr]">
        <div className={`${TILE} flex flex-col p-4`}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-1 text-xs font-semibold text-foreground">
              <HugeiconsIcon icon={Location01Icon} size={13} className="shrink-0 text-primary" />
              <span className="truncate">Kochi, Kerala</span>
            </span>
            <span className="shrink-0 text-[10px] text-muted-foreground">12:45 PM</span>
          </div>
          <div className="mt-3 flex items-center gap-4">
            <span className="text-5xl font-bold tabular-nums text-foreground">29&deg;</span>
            <span className="flex flex-col gap-0.5">
              <HugeiconsIcon icon={SunCloudIcon} size={30} className="text-primary" />
              <span className="text-[11px] font-medium text-foreground">Humid, light rain</span>
              <span className="text-[10px] tabular-nums text-muted-foreground">H:31&deg; L:24&deg;</span>
            </span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-muted-foreground">
                <HugeiconsIcon icon={WindIcon} size={10} /> Wind
              </span>
              <span className="text-xs font-semibold tabular-nums text-foreground">14 km/h</span>
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="flex items-center gap-1 text-[9px] uppercase tracking-wide text-muted-foreground">
                <HugeiconsIcon icon={CloudRainIcon} size={10} /> Rain
              </span>
              <span className="text-xs font-semibold tabular-nums text-foreground">62%</span>
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[9px] uppercase tracking-wide text-muted-foreground">Feels like</span>
              <span className="text-xs font-semibold tabular-nums text-foreground">33&deg;</span>
            </span>
          </div>
        </div>
        <div className="grid grid-rows-2 gap-2">
          <div className={`${TILE} flex min-h-0 flex-col p-3`}>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Next hours</span>
            <div className="mt-2 flex flex-1 items-start justify-between gap-1">
              {HOURLY.map((h) => (
                <span key={h.t} className="flex min-w-0 flex-col items-center gap-1">
                  <span className="text-[9px] text-muted-foreground">{h.t}</span>
                  <HugeiconsIcon icon={h.icon} size={14} className="text-foreground/80" />
                  <span className="text-[11px] font-semibold tabular-nums text-foreground">{h.temp}&deg;</span>
                </span>
              ))}
            </div>
          </div>
          <div className={`${TILE} flex min-h-0 flex-col p-3`}>
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This week</span>
            <div className="mt-2 flex flex-1 flex-col justify-between gap-1">
              {WEEK.map((w) => (
                <span key={w.d} className="flex items-center gap-2 text-[11px]">
                  <span className="w-7 shrink-0 font-medium text-foreground">{w.d}</span>
                  <HugeiconsIcon icon={w.icon} size={12} className="shrink-0 text-foreground/70" />
                  <span className="shrink-0 tabular-nums text-muted-foreground">{w.lo}&deg;</span>
                  <span className="relative h-1 min-w-0 flex-1 rounded-full bg-muted">
                    <span
                      className="absolute h-full rounded-full bg-primary/60"
                      style={{
                        left: `${((w.lo - weekMin) / (weekMax - weekMin)) * 100}%`,
                        right: `${((weekMax - w.hi) / (weekMax - weekMin)) * 100}%`,
                      }}
                    />
                  </span>
                  <span className="shrink-0 tabular-nums font-semibold text-foreground">{w.hi}&deg;</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v25 ScheduleBento - mini month calendar with event dots plus an    */
/* upcoming-events tile                                               */
/* ------------------------------------------------------------------ */

const CAL_DAYS = (() => {
  // November 2026: starts Sunday, 30 days
  const cells: (number | null)[] = [];
  for (let i = 0; i < 0; i++) cells.push(null);
  for (let d = 1; d <= 30; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
})();
const EVENT_DAYS: Record<number, string> = { 3: "Design review", 10: "Release 3.2", 17: "Community call", 28: "Sprint retro" };
const UPCOMING = [
  { day: "Today", time: "15:00", title: "Design review", tag: "Design" },
  { day: "Tue 10", time: "11:00", title: "Release 3.2 cut", tag: "Release" },
  { day: "Tue 17", time: "17:30", title: "Community call", tag: "Community" },
];

export function ScheduleBento() {
  const today = 28;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Schedule">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.2fr_1fr]">
        <div className={`${TILE} p-3.5`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">November 2026</span>
            <span className="shrink-0 text-[10px] text-muted-foreground">4 events</span>
          </div>
          <div className="mt-2.5 grid grid-cols-7 gap-y-1 text-center">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <span key={d} className="text-[9px] font-medium uppercase tracking-wide text-muted-foreground">{d}</span>
            ))}
            {CAL_DAYS.map((d, i) =>
              d === null ? (
                <span key={`x${i}`} />
              ) : (
                <span
                  key={d}
                  title={EVENT_DAYS[d]}
                  className={`mx-auto flex h-6 w-6 flex-col items-center justify-center rounded-full text-[10px] tabular-nums ${
                    d === today
                      ? "bg-primary font-bold text-primary-foreground"
                      : EVENT_DAYS[d]
                        ? "font-semibold text-foreground hover:bg-muted"
                        : "text-muted-foreground"
                  }`}
                >
                  {d}
                  {EVENT_DAYS[d] && d !== today && <span className="h-0.5 w-0.5 rounded-full bg-primary" />}
                </span>
              )
            )}
          </div>
        </div>
        <div className={`${TILE} flex min-h-0 flex-col p-3.5`}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Upcoming</span>
          <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5">
            {UPCOMING.map((e) => (
              <div key={e.title} className="flex items-center gap-2.5 rounded-md border border-border bg-muted/40 px-2.5 py-2">
                <span className="flex shrink-0 flex-col items-center rounded-md bg-primary/10 px-1.5 py-1">
                  <span className="text-[8px] font-bold uppercase text-primary">{e.day.split(" ")[0]}</span>
                  <span className="text-[11px] font-bold tabular-nums text-primary">{e.day.split(" ")[1] ?? ""}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11px] font-semibold text-foreground">{e.title}</span>
                  <span className="block text-[9px] tabular-nums text-muted-foreground">{e.time} · {e.tag}</span>
                </span>
                <HugeiconsIcon icon={ArrowRight01Icon} size={12} className="shrink-0 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v26 StatusBento - service status page: uptime strips per service   */
/* plus an overall health tile                                        */
/* ------------------------------------------------------------------ */

const SERVICES = [
  { name: "API", uptime: "99.99%", bad: [41] },
  { name: "Dashboard", uptime: "99.95%", bad: [12, 63] },
  { name: "Webhooks", uptime: "100%", bad: [] },
];

function UptimeStrip({ bad }: { bad: number[] }) {
  return (
    <span className="flex flex-1 items-stretch gap-px" aria-hidden>
      {Array.from({ length: 45 }).map((_, i) => (
        <span
          key={i}
          className={`w-full rounded-[1px] ${bad.includes(i) ? "bg-destructive/70" : "bg-primary/60"}`}
        />
      ))}
    </span>
  );
}

export function StatusBento() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="System status">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
        <div className={`${TILE} flex flex-col gap-2.5 p-3.5`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-foreground">Uptime, last 45 days</span>
            <span className="shrink-0 text-[10px] text-muted-foreground">updated 2 min ago</span>
          </div>
          {SERVICES.map((s) => (
            <div key={s.name} className="flex items-center gap-2.5">
              <span className="w-20 shrink-0 truncate text-[11px] font-medium text-foreground">{s.name}</span>
              <span className="flex h-4 min-w-0 flex-1">
                <UptimeStrip bad={s.bad} />
              </span>
              <span className="w-12 shrink-0 text-right text-[10px] font-semibold tabular-nums text-muted-foreground">{s.uptime}</span>
            </div>
          ))}
        </div>
        <div className={`${TILE} flex flex-col items-center justify-center gap-1.5 p-4 text-center sm:w-44`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} />
          </span>
          <span className="text-xs font-bold text-foreground">All systems operational</span>
          <span className="text-[10px] text-muted-foreground">No incidents in 9 days</span>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v27 FocusTimerBento - pomodoro tile: circular countdown,           */
/* start/pause/reset, session dots                                    */
/* ------------------------------------------------------------------ */

const FOCUS_LEN = 25 * 60;

export function FocusTimerBento() {
  const [left, setLeft] = useState(FOCUS_LEN);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(1);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          setSessions((s) => Math.min(4, s + 1));
          return FOCUS_LEN;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const R = 34;
  const C = 2 * Math.PI * R;
  const frac = 1 - left / FOCUS_LEN;
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Focus timer">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[auto_1fr]">
        <div className={`${TILE} flex items-center gap-4 p-4`}>
          <span className="relative flex h-20 w-20 items-center justify-center" role="timer" aria-label={`${mm}:${ss} remaining`}>
            <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="40" cy="40" r={R} fill="none" strokeWidth="6" className="stroke-muted" />
              <circle
                cx="40" cy="40" r={R} fill="none" strokeWidth="6" strokeLinecap="round"
                className="stroke-primary transition-[stroke-dashoffset] duration-1000 ease-linear"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - frac)}
              />
            </svg>
            <span className="text-lg font-bold tabular-nums text-foreground">{mm}:{ss}</span>
          </span>
          <span className="flex flex-col gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Deep work</span>
            <span className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
                aria-label={running ? "Pause timer" : "Start timer"}
              >
                <HugeiconsIcon icon={running ? PauseIcon : PlayIcon} size={13} />
              </button>
              <button
                type="button"
                onClick={() => { setRunning(false); setLeft(FOCUS_LEN); }}
                className="flex h-8 items-center justify-center rounded-full border border-border bg-card px-3 text-[10px] font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Reset
              </button>
            </span>
          </span>
        </div>
        <div className={`${TILE} flex flex-col justify-center gap-1.5 p-4`}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Today&rsquo;s sessions</span>
          <span className="flex gap-1.5" aria-label={`${sessions} of 4 sessions done`}>
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className={`h-2.5 w-6 rounded-full ${i < sessions ? "bg-primary" : "bg-muted"}`} />
            ))}
          </span>
          <span className="text-[11px] text-muted-foreground">{sessions} of 4 done · long break at 4</span>
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 28. PackageTrackerBento - shipment status, route checkpoints        */
/* ------------------------------------------------------------------ */

const ROUTE = [
  { label: "Label created", where: "Bengaluru", time: "26 Nov, 09:12", done: true, current: false },
  { label: "Picked up", where: "Bengaluru hub", time: "26 Nov, 18:40", done: true, current: false },
  { label: "In transit", where: "Hyderabad hub", time: "28 Nov, 06:15", done: true, current: true },
  { label: "Out for delivery", where: "Your address", time: "Expected 1 Dec", done: false, current: false },
];

export function PackageTrackerBento() {
  const doneCount = ROUTE.filter((r) => r.done).length;
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Package tracker bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DeliveryBox01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Arriving Tuesday, 1 Dec</span>
            <span className="block truncate text-[11px] text-muted-foreground">BlueDart Express · 1.2 kg · Bengaluru to Kochi</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground">AWB 7913 4420</span>
      </div>

      <div className={`${TILE} p-4 sm:col-span-2`}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Route</span>
          <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">{doneCount} of {ROUTE.length} checkpoints</span>
        </div>
        <ol className="flex flex-col">
          {ROUTE.map((stop, i) => (
            <li key={stop.label} className="flex gap-3">
              <span className="flex w-5 shrink-0 flex-col items-center">
                {stop.done ? (
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={16} className={stop.current ? "text-primary" : "text-muted-foreground"} />
                ) : (
                  <span className="mt-0.5 h-3.5 w-3.5 rounded-full border-2 border-border bg-background" />
                )}
                {i < ROUTE.length - 1 && (
                  <span className={`w-px flex-1 ${stop.done && ROUTE[i + 1].done ? "bg-primary/40" : "bg-border"}`} style={{ minHeight: 18 }} />
                )}
              </span>
              <span className={`flex min-w-0 flex-1 items-baseline justify-between gap-2 ${i < ROUTE.length - 1 ? "pb-3.5" : ""}`}>
                <span className="min-w-0">
                  <span className={`block text-xs font-semibold ${stop.done ? "text-foreground" : "text-muted-foreground"}`}>
                    {stop.label}
                    {stop.current && <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold uppercase tracking-wide text-primary">now</span>}
                  </span>
                  <span className="block truncate text-[10px] text-muted-foreground">{stop.where}</span>
                </span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{stop.time}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${TILE} p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Delivery note</span>
        <p className="mt-1.5 text-xs leading-relaxed text-foreground">Leave at the door and ring the bell twice. The dog is friendly.</p>
      </div>
      <div className={`${TILE} flex flex-col justify-between gap-2 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Plans change?</span>
        <p className="text-xs leading-relaxed text-muted-foreground">Reschedule or redirect before Monday midnight, no charge.</p>
        <button
          type="button"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Manage delivery
          <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
        </button>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 29. TransitBoardBento - next departures from a saved stop           */
/* ------------------------------------------------------------------ */

const DEPARTURES = [
  { line: "PURPLE", dest: "Whitefield (Kadugodi)", mins: 4, crowd: "Seats likely" },
  { line: "PURPLE", dest: "Challaghatta", mins: 9, crowd: "Standing" },
  { line: "GREEN", dest: "Madavara", mins: 13, crowd: "Seats likely" },
  { line: "GREEN", dest: "Silk Institute", mins: 21, crowd: "Packed" },
];

export function TransitBoardBento() {
  const soonest = DEPARTURES[0];
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Transit board bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Location01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Majestic · Platform 2</span>
            <span className="block truncate text-[11px] text-muted-foreground">Saved stop · 6 min walk away</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold tabular-nums text-primary-foreground">{soonest.mins} min</span>
      </div>

      <div className={`${TILE} min-w-0 p-4 sm:col-span-2`}>
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Next departures</span>
          <span className="text-[10px] font-medium text-muted-foreground">Live</span>
        </div>
        <ol className="flex flex-col divide-y divide-border">
          {DEPARTURES.map((d, i) => (
            <li key={d.dest} className="flex items-center gap-3 py-2">
              <span className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold ${d.line === "PURPLE" ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}>{d.line}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-foreground">{d.dest}</span>
                <span className="block text-[10px] text-muted-foreground">{d.crowd}</span>
              </span>
              <span className={`shrink-0 text-sm font-bold tabular-nums ${i === 0 ? "text-primary" : "text-foreground"}`}>{d.mins}<span className="text-[9px] font-medium text-muted-foreground"> min</span></span>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Service</span>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-primary" />
          All lines normal
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">Trains every 6-8 min until 23:00.</p>
      </div>
      <div className={`${TILE} flex min-w-0 flex-col justify-between gap-2 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Card balance</span>
        <p className="text-lg font-bold tabular-nums text-foreground">₹342</p>
        <button
          type="button"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Top up
          <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
        </button>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 30. HydrationBento - tap a glass to log water                       */
/* ------------------------------------------------------------------ */

const GLASSES = 8;

export function HydrationBento() {
  const [filled, setFilled] = useState(3);
  const goalMl = 2000;
  const had = filled * 250;
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Hydration tracker bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GlassWaterIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{had} of {goalMl} ml</span>
            <span className="block truncate text-[11px] text-muted-foreground" aria-live="polite">{filled >= GLASSES ? "Goal reached, nicely done" : `${GLASSES - filled} glasses to go`}</span>
          </span>
        </div>
        <span className="shrink-0 text-lg font-bold tabular-nums text-primary">{Math.round((had / goalMl) * 100)}%</span>
      </div>

      <div className={`${TILE} min-w-0 p-4 sm:col-span-2`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Today, 250 ml a glass</span>
        <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Glasses drunk">
          {Array.from({ length: GLASSES }).map((_, i) => {
            const on = i < filled;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={on}
                aria-label={`Glass ${i + 1}${on ? ", logged" : ", tap to log"}`}
                onClick={() => setFilled(on ? i : i + 1)}
                className={`flex h-11 w-9 items-center justify-center rounded-md border transition-all active:scale-95 ${on ? "border-primary bg-primary/15 text-primary" : "border-border bg-background text-muted-foreground hover:bg-muted"}`}
              >
                <HugeiconsIcon icon={GlassWaterIcon} size={16} />
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
            <span className="block h-full rounded-full bg-primary transition-all" style={{ width: `${(had / goalMl) * 100}%` }} />
          </span>
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Streak</span>
        <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">6 days</p>
        <p className="text-[11px] text-muted-foreground">Best this month: 11 days</p>
      </div>
      <div className={`${TILE} flex min-w-0 flex-col justify-between gap-2 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Reminder</span>
        <p className="text-[11px] leading-relaxed text-muted-foreground">Next nudge at 1:30 PM if nothing is logged by then.</p>
        <button
          type="button"
          onClick={() => setFilled(0)}
          className="inline-flex w-fit items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Reset day
        </button>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 31. LibraryLoansBento - borrowed books, due dates, renew            */
/* ------------------------------------------------------------------ */

const LOANS = [
  { title: "The Name of the Rose", author: "Umberto Eco", days: 2, renewals: 0 },
  { title: "Annihilation", author: "Jeff Vandermeer", days: 6, renewals: 1 },
  { title: "The Rings of Saturn", author: "W.G. Sebald", days: 13, renewals: 0 },
];

export function LibraryLoansBento() {
  const [loans, setLoans] = useState(LOANS);
  const renew = (idx: number) =>
    setLoans((prev) => prev.map((l, i) => (i === idx ? { ...l, days: l.days + 14, renewals: l.renewals + 1 } : l)));
  const dueSoon = loans.filter((l) => l.days <= 3).length;
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Library loans bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Book02Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{loans.length} books out</span>
            <span className="block truncate text-[11px] text-muted-foreground">City Central Library · card 88412</span>
          </span>
        </div>
        {dueSoon > 0 && (
          <span className="shrink-0 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold text-destructive">{dueSoon} due soon</span>
        )}
      </div>

      <div className={`${TILE} min-w-0 p-4 sm:col-span-2`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Current loans</span>
        <ol className="mt-2 flex flex-col divide-y divide-border">
          {loans.map((l, i) => (
            <li key={l.title} className="flex items-center gap-3 py-2.5">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-foreground">{l.title}</span>
                <span className="block truncate text-[10px] text-muted-foreground">{l.author}{l.renewals > 0 ? ` · renewed ${l.renewals}x` : ""}</span>
              </span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${l.days <= 3 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}>
                {l.days}d left
              </span>
              <button
                type="button"
                onClick={() => renew(i)}
                className="shrink-0 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Renew
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Fines</span>
        <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">₹0</p>
        <p className="text-[11px] text-muted-foreground">Nothing owed. Keep it that way.</p>
      </div>
      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">On hold</span>
        <p className="mt-1.5 text-xs font-semibold text-foreground">Pilgrim at Tinker Creek</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">2nd in queue · usually a week</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 32. EnvelopeBudgetBento - monthly envelopes with spent bars         */
/* ------------------------------------------------------------------ */

const ENVELOPES = [
  { name: "Groceries", spent: 6200, total: 8000 },
  { name: "Eating out", spent: 3100, total: 4000 },
  { name: "Fuel", spent: 2400, total: 3500 },
  { name: "Fun money", spent: 1950, total: 2000 },
];

export function EnvelopeBudgetBento() {
  const spent = ENVELOPES.reduce((n, e) => n + e.spent, 0);
  const total = ENVELOPES.reduce((n, e) => n + e.total, 0);
  const fmt = (n: number) => "\u20B9" + n.toLocaleString("en-IN");
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Envelope budget bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Wallet01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{fmt(spent)} of {fmt(total)}</span>
            <span className="block truncate text-[11px] text-muted-foreground">November envelopes · 3 days left</span>
          </span>
        </div>
        <span className="shrink-0 text-lg font-bold tabular-nums text-primary">{Math.round((spent / total) * 100)}%</span>
      </div>

      <div className={`${TILE} min-w-0 p-4 sm:col-span-2`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Envelopes</span>
        <ul className="mt-2.5 flex flex-col gap-3">
          {ENVELOPES.map((e) => {
            const pct = Math.round((e.spent / e.total) * 100);
            const over = e.spent >= e.total;
            return (
              <li key={e.name}>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">{e.name}</span>
                  <span className={`text-[10px] tabular-nums ${over ? "font-bold text-destructive" : "text-muted-foreground"}`}>
                    {fmt(e.spent)} / {fmt(e.total)}{over ? " · full" : ""}
                  </span>
                </div>
                <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-muted">
                  <span className={`block h-full rounded-full ${over ? "bg-destructive" : "bg-primary"}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Left to spend</span>
        <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">{fmt(total - spent)}</p>
        <p className="text-[11px] text-muted-foreground">About {fmt(Math.round((total - spent) / 3))} per day</p>
      </div>
      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Heads up</span>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">Fun money is nearly full. Eating out has {fmt(900)} left if you move some over.</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 33. PowerUsageBento - electricity month at a glance                 */
/* ------------------------------------------------------------------ */

const POWER_DAYS = [42, 38, 51, 47, 39, 58, 44];

export function PowerUsageBento() {
  const max = Math.max(...POWER_DAYS);
  const units = POWER_DAYS.reduce((n, d) => n + d, 0) * 4.1;
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Power usage bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FlashIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">312 units this month</span>
            <span className="block truncate text-[11px] text-muted-foreground">About ₹2,180 at the current slab</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">8% under last month</span>
      </div>

      <div className={`${TILE} min-w-0 p-4 sm:col-span-2`}>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This week, units per day</span>
          <span className="text-[10px] tabular-nums text-muted-foreground">peak {max}</span>
        </div>
        <div className="mt-3 flex h-20 items-end gap-2">
          {POWER_DAYS.map((d, i) => (
            <span key={i} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={`w-full rounded-sm ${d === max ? "bg-primary" : "bg-primary/30"}`}
                style={{ height: Math.round((d / max) * 52) }}
              />
              <span className="text-[9px] tabular-nums text-muted-foreground">{["S", "M", "T", "W", "T", "F", "S"][i]}</span>
            </span>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Biggest draw</span>
        <p className="mt-1.5 text-xs font-semibold text-foreground">Water heater</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">31% of use · 20 min mornings</p>
      </div>
      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Bill day</span>
        <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">5 Dec</p>
        <p className="text-[11px] text-muted-foreground">Auto-pay is on, card ending 4417</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 34. StudyPlanBento - exam prep week at a glance                     */
/* ------------------------------------------------------------------ */

const STUDY_SUBJECTS = [
  { name: "Physics", pct: 68 },
  { name: "Chemistry", pct: 45 },
  { name: "Maths", pct: 82 },
];

const STUDY_TODAY = [
  { task: "Rotational motion problems 14 to 30", done: true },
  { task: "Revise organic name reactions", done: true },
  { task: "One full mock, maths paper 2", done: false },
];

export function StudyPlanBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Study plan bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GraduationCapIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">41 days to the exam</span>
            <span className="block truncate text-[11px] text-muted-foreground">Syllabus 65% covered, on pace</span>
          </span>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
          <HugeiconsIcon icon={FlameIcon} size={12} />
          12-day streak
        </span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Subjects</span>
        <div className="mt-2.5 space-y-2.5">
          {STUDY_SUBJECTS.map((s) => (
            <div key={s.name}>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">{s.name}</span>
                <span className="text-[10px] tabular-nums text-muted-foreground">{s.pct}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <div className="flex items-center gap-1.5">
          <HugeiconsIcon icon={Target02Icon} size={12} className="text-muted-foreground" />
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Today's targets</span>
        </div>
        <ul className="mt-2.5 space-y-2">
          {STUDY_TODAY.map((t) => (
            <li key={t.task} className="flex items-start gap-2">
              <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className={`mt-px shrink-0 ${t.done ? "text-primary" : "text-muted-foreground/40"}`} />
              <span className={`text-[11px] leading-snug ${t.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{t.task}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 35. GroceryRunBento - grocery run list and estimate                 */
/* ------------------------------------------------------------------ */

const GROCERY_GROUPS = [
  { name: "Vegetables", items: "Tomatoes, beans, coriander", price: 180 },
  { name: "Dairy", items: "Milk 2L, curd, paneer", price: 260 },
  { name: "Staples", items: "Rice 5 kg, tur dal, atta", price: 720 },
];

const GROCERY_TOTAL = GROCERY_GROUPS.reduce((n, g) => n + g.price, 0);

export function GroceryRunBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Grocery run bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={ShoppingBasket01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Saturday grocery run</span>
            <span className="block truncate text-[11px] text-muted-foreground">14 items across 3 aisles</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold tabular-nums text-foreground">~₹{GROCERY_TOTAL}</span>
      </div>

      {GROCERY_GROUPS.map((g) => (
        <div key={g.name} className={`${TILE} min-w-0 p-4`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{g.name}</span>
            <span className="text-xs font-bold tabular-nums text-foreground">₹{g.price}</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-foreground">{g.items}</p>
        </div>
      ))}

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Left from last week</span>
        <p className="mt-1.5 text-xs font-semibold text-foreground">₹340 under budget</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Carry it to the festival sweet fund</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 36. WaterScheduleBento - supply days and tank level                 */
/* ------------------------------------------------------------------ */

const SUPPLY_DAYS = [
  { d: "Mon", on: true },
  { d: "Wed", on: true },
  { d: "Fri", on: true },
  { d: "Sun", on: false },
];

export function WaterScheduleBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Water schedule bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Tap01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Supply 6 to 8 AM, Mon Wed Fri</span>
            <span className="block truncate text-[11px] text-muted-foreground">Overhead tank fills in about 40 minutes</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Next: tomorrow</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This week</span>
        <div className="mt-2.5 flex gap-2">
          {SUPPLY_DAYS.map((s) => (
            <span key={s.d} className={`flex-1 rounded-md border px-2 py-2 text-center text-[11px] font-semibold ${s.on ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground line-through"}`}>{s.d}</span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">Sunday is a dry day, plan the wash accordingly</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Tank level</span>
          <span className="text-xs font-bold tabular-nums text-foreground">72%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: "72%" }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Enough for two days of normal use</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 37. GasBookingBento - LPG cylinder status                           */
/* ------------------------------------------------------------------ */

const REFILL_MONTHS = [
  { m: "Jul", d: 34 }, { m: "Aug", d: 41 }, { m: "Sep", d: 36 }, { m: "Oct", d: 38 },
];

export function GasBookingBento() {
  const maxD = Math.max(...REFILL_MONTHS.map((r) => r.d));
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Gas booking bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={GasStoveIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Cylinder delivered 24 days ago</span>
            <span className="block truncate text-[11px] text-muted-foreground">Usual gap is 34 to 41 days, so booking opens soon</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">Book refill</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Days per cylinder</span>
        <div className="mt-3 flex h-20 items-end gap-3">
          {REFILL_MONTHS.map((r) => (
            <span key={r.m} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
              <span className="w-full rounded-sm bg-primary/70" style={{ height: `${Math.round((r.d / maxD) * 64)}px` }} />
              <span className="text-[9px] font-semibold text-muted-foreground">{r.m}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">August ran long, guests for a week</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Last refill</span>
        <p className="mt-2 text-sm font-bold tabular-nums text-foreground">₹903 <span className="text-[10px] font-medium text-muted-foreground">paid on delivery</span></p>
        <p className="mt-1 text-[11px] text-muted-foreground">Subsidy of ₹79 credited Nov 6</p>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Delivery usually lands two days after booking</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 38. MilkDeliveryBento - daily milk delivery                         */
/* ------------------------------------------------------------------ */

const MILK_WEEK = [
  { d: "Mon", l: 1.5 }, { d: "Tue", l: 1 }, { d: "Wed", l: 1.5 }, { d: "Thu", l: 1 }, { d: "Fri", l: 2 }, { d: "Sat", l: 2 }, { d: "Sun", l: 1 },
];

export function MilkDeliveryBento() {
  const maxL = Math.max(...MILK_WEEK.map((m) => m.l));
  const total = MILK_WEEK.reduce((a, m) => a + m.l, 0);
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Milk delivery bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={MilkBottleIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Nandini at the door by 6 AM</span>
            <span className="block truncate text-[11px] text-muted-foreground">Blue packet, one and a half litres on most days</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-foreground">Paused: Dec 24 to 26</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This week, litres</span>
        <div className="mt-3 flex h-20 items-end gap-2">
          {MILK_WEEK.map((m) => (
            <span key={m.d} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
              <span className="w-full rounded-sm bg-primary/70" style={{ height: `${Math.round((m.l / maxL) * 64)}px` }} />
              <span className="text-[9px] font-semibold text-muted-foreground">{m.d}</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">Weekends go up, curd for both days</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Month so far</span>
        <p className="mt-2 text-sm font-bold tabular-nums text-foreground">{total * 4} L <span className="text-[10px] font-medium text-muted-foreground">about ₹2,640 at ₹66 a litre</span></p>
        <p className="mt-1 text-[11px] text-muted-foreground">Milkman settles on the 1st, cash or UPI</p>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Tell him a day ahead to pause, not the same morning</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 39. SocietyDuesBento - apartment maintenance dues                   */
/* ------------------------------------------------------------------ */

const DUES_HISTORY = [
  { m: "Aug", paid: true }, { m: "Sep", paid: true }, { m: "Oct", paid: true }, { m: "Nov", paid: false },
];

export function SocietyDuesBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Society dues bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Building01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">November maintenance due: ₹4,850</span>
            <span className="block truncate text-[11px] text-muted-foreground">Flat B-1204, due by the 10th, late fee after</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold text-destructive">6 days left</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">What it covers</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Housekeeping and security", "₹2,900"],
            ["Water and STP", "₹1,150"],
            ["Sinking fund", "₹800"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Lift AMC is billed separately in March</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Recent record</span>
        <div className="mt-2.5 flex gap-2">
          {DUES_HISTORY.map((d) => (
            <span key={d.m} className={`flex-1 rounded-md border px-2 py-2 text-center text-[11px] font-semibold ${d.paid ? "border-primary/40 bg-primary/10 text-primary" : "border-destructive/40 bg-destructive/10 text-destructive"}`}>{d.m}</span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-muted-foreground">Three months on time, November open</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 40. PrepaidPlanBento - prepaid mobile plan status                   */
/* ------------------------------------------------------------------ */

export function PrepaidPlanBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Prepaid plan bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={SmartPhone01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">₹299 pack, 11 days left</span>
            <span className="block truncate text-[11px] text-muted-foreground">2 GB a day, unlimited calls, 100 SMS</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">Recharge</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Today's data</span>
          <span className="text-xs font-bold tabular-nums text-foreground">1.1 of 2 GB</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: "55%" }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Resets at midnight, unused data lapses</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Plan math</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Per day cost", "about ₹10"],
            ["Data this cycle", "58 GB total"],
            ["Next pack suggestion", "₹359, 28 days"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Set the recharge reminder two days early</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 41. BroadbandBillBento - home broadband status                      */
/* ------------------------------------------------------------------ */

export function BroadbandBillBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Broadband bill bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Wifi01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">100 Mbps fibre, ₹707 due Dec 1</span>
            <span className="block truncate text-[11px] text-muted-foreground">ACT Fibernet, autopay off since the double charge</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold text-primary-foreground">Pay now</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Data this month</span>
          <span className="text-xs font-bold tabular-nums text-foreground">612 of 1,000 GB</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: "61%" }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Speed drops to 5 Mbps after the cap</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Connection health</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Router uptime", "19 days"],
            ["Last outage", "Nov 9, 40 min"],
            ["Speed test today", "94 Mbps down"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Router behind the TV heats up, keep it uncovered</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 42. ScooterPapersBento - scooter documents and due dates            */
/* ------------------------------------------------------------------ */

export function ScooterPapersBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Scooter papers bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={MotorbikeIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Activa KA-05, PUC expires Dec 14</span>
            <span className="block truncate text-[11px] text-muted-foreground">Test at the bunk near Domlur flyover, takes ten minutes</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold text-destructive">16 days left</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Document wallet</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["PUC certificate", "Dec 14, renew"],
            ["Insurance, third party", "Mar 2027"],
            ["RC book", "Valid, in the box"],
            ["Driving licence", "2031, LM-NT"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Upkeep</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Last service", "Sep 28, 14,200 km"],
            ["Next due", "16,000 km or Dec"],
            ["PUC fee", "₹80 at the bunk"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Photo of the RC on the phone counts at most checks</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 43. CableTVBento - cable TV bill, packs and operator                */
/* ------------------------------------------------------------------ */

export function CableTVBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Cable TV bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Tv01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Cable bill due Dec 5, ₹350</span>
            <span className="block truncate text-[11px] text-muted-foreground">Muniraju collects on Sunday morning, cash or UPI</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-foreground">Monthly</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This month's packs</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Kannada basic", "₹220"],
            ["Sports add-on", "₹60"],
            ["Movies pack", "₹40"],
            ["Set-top rental", "₹30"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[11px] font-semibold tabular-nums text-foreground">Total ₹350, same since March</p>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <div className="flex items-center gap-2">
          <HugeiconsIcon icon={RemoteControlIcon} size={13} className="shrink-0 text-primary" />
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Boxes and payments</span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Nov 5 paid", "₹350, UPI"],
            ["Oct 6 paid", "₹350, cash"],
            ["Main box", "Hall TV"],
            ["Second box", "Ajji's room"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">If the signal freezes, call Muniraju, not the helpline</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 44. PensionCreditBento - pension credits and life certificate       */
/* ------------------------------------------------------------------ */

export function PensionCreditBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Pension bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Certificate01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Pension credited Nov 1, ₹9,300</span>
            <span className="block truncate text-[11px] text-muted-foreground">Thatha's SBI account, passbook updated on the 5th</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">On time</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Recent credits</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Nov 1", "₹9,300"],
            ["Oct 1", "₹9,300"],
            ["Sep 12 arrears", "₹1,150"],
            ["Sep 1", "₹9,300"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">To-do</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Life certificate", "Due Nov 30"],
            ["Jeevan Pramaan", "Post office or doorstep"],
            ["Doorstep via postman", "₹70, call ahead"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Post office queue is shortest before 10 AM</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 45. PassportRenewalBento - passport renewal appointment             */
/* ------------------------------------------------------------------ */

export function PassportRenewalBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Passport renewal bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Passport01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Passport renewal Dec 3, 9:45 AM</span>
            <span className="block truncate text-[11px] text-muted-foreground">Lalbagh PSK, reach by 9:30, entry at gate 2</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Booked</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Documents packed</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Old passport", "Original, in the file"],
            ["Aadhaar copies", "Two, self-attested"],
            ["Address proof", "EB bill, November"],
            ["Photos", "Not needed, clicked there"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Status</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Fees paid", "₹1,500, Nov 24"],
            ["Police verification", "Done Nov 20"],
            ["Beat constable", "Signed, no objection"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Keep the SMS with the ARN handy at the gate</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 46. AadhaarUpdateBento - Aadhaar address update errand              */
/* ------------------------------------------------------------------ */

export function AadhaarUpdateBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Aadhaar update bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FingerPrintIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Aadhaar address update Dec 5, 11 AM</span>
            <span className="block truncate text-[11px] text-muted-foreground">Seva Kendra, Jayanagar, token A-142</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Token taken</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Proofs carried</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["EB bill", "November, original"],
            ["Rental agreement", "Notarised copy"],
            ["Old Aadhaar", "Original + copy"],
            ["Passport photos", "Not needed there"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">At the counter</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Fee", "₹50, UPI"],
            ["Biometrics", "Both thumbs, done"],
            ["URN", "On the receipt"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Track the URN on the portal in 3 days</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 47. VoterIdBento - voter ID enrolment errand                        */
/* ------------------------------------------------------------------ */

export function VoterIdBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Voter ID bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={VoteIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Voter ID enrolment Form 6 submitted</span>
            <span className="block truncate text-[11px] text-muted-foreground">Filled online Nov 28, acknowledgement saved</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Under review</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Submitted</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Age proof", "Class 10 marks card"],
            ["Address proof", "EB bill, November"],
            ["Photo", "Uploaded, plain background"],
            ["Declaration", "Signed and scanned"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">What happens next</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["BLO visit", "Done, verified"],
            ["EPIC number", "In about 2 weeks"],
            ["Booth", "Govt school, 6th Cross"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Check the name spelling on the draft roll</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 48. LICPolicyBento - LIC premium reminder                           */
/* ------------------------------------------------------------------ */

export function LICPolicyBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="LIC policy bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Shield01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">LIC premium due Dec 12 ₹18,240</span>
            <span className="block truncate text-[11px] text-muted-foreground">Yearly mode, Appa's policy, pay at the branch or online</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Reminder set</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Policy</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Premium", "₹18,240 yearly"],
            ["Sum assured", "₹5,00,000"],
            ["Maturity", "March 2031"],
            ["Nominee", "Amma, updated"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Paid so far</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Last paid", "Dec 2024"],
            ["Receipt", "In the brown file"],
            ["Agent", "Murthy uncle, 6th Cross"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Pay before the 12th to skip the late fee</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 49. LoanEMIBento - tractor loan EMI tracker                         */
/* ------------------------------------------------------------------ */

export function LoanEMIBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Loan EMI bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={BankIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Tractor loan EMI Dec 15 ₹9,850</span>
            <span className="block truncate text-[11px] text-muted-foreground">Kaveri Grameena Bank, auto-debit from the SB account</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Auto-debit on</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Loan</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["EMI", "₹9,850 monthly"],
            ["Principal left", "₹3,40,000"],
            ["Rate", "9.4% yearly"],
            ["Tenure left", "41 of 60 months"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This year</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["EMIs paid", "11 of 12"],
            ["Missed", "None"],
            ["Receipts", "Email folder"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Keep the account funded by the 14th</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 50. ElectricityBillBento - BESCOM bill tracker                      */
/* ------------------------------------------------------------------ */

export function ElectricityBillBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Electricity bill bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Invoice01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">BESCOM bill Dec 8 ₹1,340</span>
            <span className="block truncate text-[11px] text-muted-foreground">186 units this month, paid Dec 3 by UPI</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Paid</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This month</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Units", "186"],
            ["Amount", "₹1,340"],
            ["Due date", "Dec 8"],
            ["Paid", "Dec 3, UPI"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Meter</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Last reading", "12,436"],
            ["Monthly average", "170 units"],
            ["Subsidy", "Gruha Jyothi applied"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">SMS receipt saved, meter photo in the gallery</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 51. SchoolFeesBento - school term fees                              */
/* ------------------------------------------------------------------ */

export function SchoolFeesBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="School fees bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={BookOpen01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Term 2 fees due Dec 10 ₹14,500</span>
            <span className="block truncate text-[11px] text-muted-foreground">Chinnu, 4th standard, pay on the school app</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Receipt needed</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Breakup</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Tuition", "₹11,000"],
            ["Transport", "₹2,200"],
            ["Activity", "₹1,300"],
            ["Sibling discount", "-5% applied"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Payment</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Mode", "School app, UPI"],
            ["Term 1", "Paid Jun 12"],
            ["Books", "Covered in Term 1"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Pay by the 10th; the van list needs the receipt</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 52. VehicleInsuranceBento - car insurance renewal                   */
/* ------------------------------------------------------------------ */

export function VehicleInsuranceBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Vehicle insurance bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Car01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Car insurance renews Dec 20 ₹11,800</span>
            <span className="block truncate text-[11px] text-muted-foreground">The silver hatchback, comprehensive with zero dep</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Quote ready</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Policy</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["IDV", "₹4.1 lakh"],
            ["NCB", "35%, 4 years"],
            ["Zero dep", "Added"],
            ["Last year", "₹12,400"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Checks</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Inspection", "Not needed"],
            ["PUC", "Valid till March"],
            ["Old policy", "In the mail"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Renew before the 20th; a lapse needs inspection</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 53. RationCardBento - ration card monthly draw                      */
/* ------------------------------------------------------------------ */

export function RationCardBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Ration card bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={IdentityCardIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Ration drawn for June, sugar pending</span>
            <span className="block truncate text-[11px] text-muted-foreground">Shop No. 12, 3rd Cross · queue moves fast before ten</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Card verified</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This month</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Rice", "10 kg, drawn"],
            ["Wheat", "5 kg, drawn"],
            ["Sugar", "1 kg, pending"],
            ["Kerosene", "2 L, drawn"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Card</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Members", "Four"],
            ["Shop", "No. 12, 3rd Cross"],
            ["Aadhaar", "All linked"],
            ["Next draw", "1st of July"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Sugar restocks Friday; carry the card and a bag</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 54. BusPassBento - monthly bus pass renewal                         */
/* ------------------------------------------------------------------ */

export function BusPassBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Bus pass bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Bus01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Bus pass renews on the 1st ₹1,050</span>
            <span className="block truncate text-[11px] text-muted-foreground">Ordinary monthly, route 276 both ways</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Apply by 28th</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Pass</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Route", "276, daily"],
            ["Type", "Ordinary, monthly"],
            ["Last month", "₹1,050"],
            ["Deposit", "Paid, 2022"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Steps</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Photo", "On phone, works"],
            ["ID proof", "Aadhaar copy"],
            ["Counter", "Majestic, window 4"],
            ["Collection", "From the 30th"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Student pass needs the college seal, renews in July</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 55. LpgBookingBento - LPG cylinder booking                          */
/* ------------------------------------------------------------------ */

export function LpgBookingBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="LPG booking bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={FlameIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Cylinder booked Tuesday ₹903</span>
            <span className="block truncate text-[11px] text-muted-foreground">Indane, agency on the main road · second cylinder half full</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Delivery Sat</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Booking</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Booked", "Tuesday, IVRS"],
            ["Amount", "₹903"],
            ["Subsidy", "Credited later"],
            ["Last refill", "38 days back"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">At delivery</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["OTP", "Comes by SMS"],
            ["Empty", "Keep it ready"],
            ["Seal check", "Before paying"],
            ["Weight", "On the slip"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Pay only against the OTP and the printed slip</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 56. PropertyTaxBento - property tax record                          */
/* ------------------------------------------------------------------ */

export function PropertyTaxBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Property tax bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Invoice01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Property tax paid ₹6,240</span>
            <span className="block truncate text-[11px] text-muted-foreground">BBMP, PID on the ward receipt · early-bird rebate taken</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Receipt saved</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This year</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Assessment", "₹6,570"],
            ["Rebate 5%", "-₹330"],
            ["Paid", "April, UPI"],
            ["Due next", "April 2027"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Records</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["PID", "Ward 132, site 14"],
            ["Khata", "A khata, clean"],
            ["Receipt", "PDF in email"],
            ["Cess", "Included"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Keep ten years of receipts for the khata transfer</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 57. WaterBillBento - water supply bill record                       */
/* ------------------------------------------------------------------ */

export function WaterBillBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Water bill bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={DropletIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Water bill paid ₹412</span>
            <span className="block truncate text-[11px] text-muted-foreground">BWSSB, meter at the gate · reading comes by SMS</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Nil arrears</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This bill</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Consumption", "18 kL"],
            ["Amount", "₹412"],
            ["Paid", "5th, UPI"],
            ["Due date", "15th monthly"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Meter</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Meter", "Gate wall"],
            ["Last reading", "41,208"],
            ["Average", "15 kL"],
            ["Connection", "25 mm, domestic"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Keep the RR number; complaints go by SMS</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 58. FixedDepositBento - fixed deposit maturity                      */
/* ------------------------------------------------------------------ */

export function FixedDepositBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Fixed deposit bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={BankIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">FD matures March 12 · ₹2,40,000</span>
            <span className="block truncate text-[11px] text-muted-foreground">SBI main branch · RD closed into this deposit</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Maturity soon</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Deposit</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Principal", "₹2,00,000"],
            ["Rate", "7.1% yearly"],
            ["Matures", "March 12"],
            ["Interest", "₹40,000"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">On maturity</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Instruction", "Credit to SB"],
            ["Auto-renew", "Off"],
            ["Form 15H", "Submitted"],
            ["Nominee", "Amma, updated"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Break early only for a real emergency; penalty 1%</p>
      </div>
    </section>
  );
}




/* ------------------------------------------------------------------ */
/* 59. ChitFundBento - chit fund month and auction                     */
/* ------------------------------------------------------------------ */

export function ChitFundBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Chit fund bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={UserGroupIcon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Chit month 8 of 20 · ₹5,000 due on the 5th</span>
            <span className="block truncate text-[11px] text-muted-foreground">Lakshmi Chits · paper auction at the shop, first Sunday</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Pay by 5th</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">This chit</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Monthly", "₹5,000"],
            ["Members", "20"],
            ["Full pot", "₹1,00,000"],
            ["Foreman fee", "5%"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Your position</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Months paid", "8"],
            ["Lifted yet", "Not yet"],
            ["Last winning bid", "₹78,000"],
            ["Plan", "Lift around month 16"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Carry the passbook to the auction; the foreman stamps each month</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 60. GoldSchemeBento - jeweller gold savings scheme                  */
/* ------------------------------------------------------------------ */

export function GoldSchemeBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Gold scheme bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Certificate01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Gold scheme month 7 of 11 · ₹5,000 a month</span>
            <span className="block truncate text-[11px] text-muted-foreground">Bhima Jewellers · 11+1 plan, twelfth month free</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">On track</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">The plan</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Monthly", "₹5,000"],
            ["Months paid", "7"],
            ["Bonus", "Twelfth free"],
            ["Matures", "January"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">At maturity</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Total value", "₹60,000"],
            ["Meant for", "Chain for Amma"],
            ["Making charges", "Waived on select"],
            ["Receipts", "Pink pouch, almirah"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Pay by the 10th every month; a missed month loses the bonus</p>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 61. PostOfficeRDBento - post office recurring deposit               */
/* ------------------------------------------------------------------ */

export function PostOfficeRDBento() {
  return (
    <section className="grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Post office RD bento">
      <div className={`${TILE} flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2`}>
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <HugeiconsIcon icon={Building01Icon} size={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">Post office RD · ₹3,000 a month</span>
            <span className="block truncate text-[11px] text-muted-foreground">Jayanagar head post office · five years, matures Aug 2027</span>
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">Deposit due</span>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">The account</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Monthly", "₹3,000"],
            ["Started", "August 2022"],
            ["Rate", "6.7%, quarterly"],
            ["Maturity value", "About ₹2.1 lakh"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={`${TILE} min-w-0 p-4`}>
        <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Running notes</span>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Passbook", "Updated monthly"],
            ["Standing instruction", "From SB account"],
            ["Missed once", "March 2024"],
            ["Nominee", "Appa"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground">{k}</span>
              <span className="shrink-0 font-semibold tabular-nums text-foreground">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-border pt-2 text-[10px] text-muted-foreground">Miss two months and it turns into a regular account; keep the standing instruction alive</p>
      </div>
    </section>
  );
}

export const BENTO_FAMILY = [
  { id: "v01", name: "BentoFeatures", Component: BentoFeatures },
  { id: "v02", name: "BentoStats", Component: BentoStats },
  { id: "v03", name: "BentoMedia", Component: BentoMedia },
  { id: "v04", name: "BentoSpotlight", Component: BentoSpotlight },
  { id: "v05", name: "BentoExpand", Component: BentoExpand },
  { id: "v06", name: "BentoDashboard", Component: BentoDashboard },
  { id: "v07", name: "BentoSocial", Component: BentoSocial },
  { id: "v08", name: "BentoPricing", Component: BentoPricing },
  { id: "v09", name: "BentoTestimonials", Component: BentoTestimonials },
  { id: "v10", name: "BentoTimeline", Component: BentoTimeline },
  { id: "v11", name: "BentoCountUp", Component: BentoCountUp },
  { id: "v12", name: "BentoFAQ", Component: BentoFAQ },
  { id: "v13", name: "MovingBento", Component: MovingBento },
  { id: "v14", name: "MagnifiedBento", Component: MagnifiedBento },
  { id: "v15", name: "TabbedBentoCard", Component: TabbedBentoCard },
  { id: "v16", name: "LiveCellsBento", Component: LiveCellsBento },
  { id: "v17", name: "IntegrationsHubBento", Component: IntegrationsHubBento },
  { id: "v18", name: "MockupBento", Component: MockupBento },
  { id: "v19", name: "DotFieldBento", Component: DotFieldBento },
  { id: "v20", name: "ShiftRevealBento", Component: ShiftRevealBento },
  { id: "v21", name: "WaveformPlayerBento", Component: WaveformPlayerBento },
  { id: "v22", name: "BentoMosaicGrid", Component: BentoMosaicGrid },
  { id: "v23", name: "BentoHeatmap", Component: BentoHeatmap },
  { id: "v24", name: "WeatherBento", Component: WeatherBento },
  { id: "v25", name: "ScheduleBento", Component: ScheduleBento },
  { id: "v26", name: "StatusBento", Component: StatusBento },
  { id: "v27", name: "FocusTimerBento", Component: FocusTimerBento },
  { id: "v28", name: "PackageTrackerBento", Component: PackageTrackerBento },
  { id: "v29", name: "TransitBoardBento", Component: TransitBoardBento },
  { id: "v30", name: "HydrationBento", Component: HydrationBento },
  { id: "v31", name: "LibraryLoansBento", Component: LibraryLoansBento },
  { id: "v32", name: "EnvelopeBudgetBento", Component: EnvelopeBudgetBento },
  { id: "v33", name: "PowerUsageBento", Component: PowerUsageBento },
  { id: "v34", name: "StudyPlanBento", Component: StudyPlanBento },
  { id: "v35", name: "GroceryRunBento", Component: GroceryRunBento },
  { id: "v36", name: "WaterScheduleBento", Component: WaterScheduleBento },
  { id: "v37", name: "GasBookingBento", Component: GasBookingBento },
  { id: "v38", name: "MilkDeliveryBento", Component: MilkDeliveryBento },
  { id: "v39", name: "SocietyDuesBento", Component: SocietyDuesBento },
  { id: "v40", name: "PrepaidPlanBento", Component: PrepaidPlanBento },
  { id: "v41", name: "BroadbandBillBento", Component: BroadbandBillBento },
  { id: "v42", name: "ScooterPapersBento", Component: ScooterPapersBento },
  { id: "v43", name: "CableTVBento", Component: CableTVBento },
  { id: "v44", name: "PensionCreditBento", Component: PensionCreditBento },
  { id: "v45", name: "PassportRenewalBento", Component: PassportRenewalBento },
  { id: "v46", name: "AadhaarUpdateBento", Component: AadhaarUpdateBento },
  { id: "v47", name: "VoterIdBento", Component: VoterIdBento },
  { id: "v48", name: "LICPolicyBento", Component: LICPolicyBento },
  { id: "v49", name: "LoanEMIBento", Component: LoanEMIBento },
  { id: "v50", name: "ElectricityBillBento", Component: ElectricityBillBento },
  { id: "v51", name: "SchoolFeesBento", Component: SchoolFeesBento },
  { id: "v52", name: "VehicleInsuranceBento", Component: VehicleInsuranceBento },
  { id: "v53", name: "RationCardBento", Component: RationCardBento },
  { id: "v54", name: "BusPassBento", Component: BusPassBento },
  { id: "v55", name: "LpgBookingBento", Component: LpgBookingBento },
  { id: "v56", name: "PropertyTaxBento", Component: PropertyTaxBento },
  { id: "v57", name: "WaterBillBento", Component: WaterBillBento },
  { id: "v58", name: "FixedDepositBento", Component: FixedDepositBento },
  { id: "v59", name: "ChitFundBento", Component: ChitFundBento },
  { id: "v60", name: "GoldSchemeBento", Component: GoldSchemeBento },
  { id: "v61", name: "PostOfficeRDBento", Component: PostOfficeRDBento },
];
