"use client";

/* ============================================================
   GOAT UI - Image Gallery Family
   Copy-paste components. CSS lives in GalleryFamily.css.
   Masonry, bento, lightbox, filmstrip, compare, scatter, tilt.
   Theme tokens only. Chevron controls, never arrows.
   ============================================================ */

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  ZoomInAreaIcon,
  CursorMove01Icon,
  GridIcon,
  Grid02Icon,
  LayoutGridIcon,
  FavouriteIcon,
  StarIcon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import "./GalleryFamily.css";

/* ------------------------------------------------------------------ */
/* shared helpers                                                      */
/* ------------------------------------------------------------------ */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const mod = (n: number, m: number) => ((n % m) + m) % m;
const img = (seed: string, w: number, h: number) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

type Photo = { seed: string; title: string; tag: string; ratio: string };

const PHOTOS: Photo[] = [
  { seed: "goat-lake", title: "Alpine lake", tag: "Nature", ratio: "4/3" },
  { seed: "goat-dunes", title: "Desert dunes", tag: "Travel", ratio: "3/4" },
  { seed: "goat-forest", title: "Pine forest", tag: "Nature", ratio: "1/1" },
  { seed: "goat-coast", title: "North coast", tag: "Ocean", ratio: "4/3" },
  { seed: "goat-valley", title: "Green valley", tag: "Hiking", ratio: "3/4" },
  { seed: "goat-peak", title: "Snow peak", tag: "Mountain", ratio: "4/3" },
  { seed: "goat-tokyo", title: "Night district", tag: "City", ratio: "3/4" },
  { seed: "goat-cafe", title: "Corner cafe", tag: "Food", ratio: "1/1" },
  { seed: "goat-museum", title: "Modern museum", tag: "Art", ratio: "4/3" },
];

const SPRING = { type: "spring", stiffness: 320, damping: 30, mass: 0.9 } as const;
const SOFT = { type: "spring", stiffness: 180, damping: 26, mass: 0.9 } as const;

/* ------------------------------------------------------------------ */
/* 1. MasonryGallery - column masonry, captions on hover               */
/* ------------------------------------------------------------------ */

export function MasonryGallery() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Masonry gallery">
      <div className="columns-2 gap-3 sm:columns-3">
        {PHOTOS.map((p) => (
          <figure key={p.seed} className="group relative mb-3 break-inside-avoid overflow-hidden rounded-md border border-border bg-card">
            <img
              src={img(p.seed, 420, p.ratio === "3/4" ? 560 : p.ratio === "1/1" ? 420 : 315)}
              alt={p.title}
              loading="lazy"
              className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-white">{p.title}</p>
                <p className="text-[10px] text-white/70">{p.tag}</p>
              </div>
              <HugeiconsIcon icon={ZoomInAreaIcon} size={14} className="shrink-0 text-white/80" />
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. LightboxGallery - grid plus a real keyboard-driven lightbox      */
/* ------------------------------------------------------------------ */

export function LightboxGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : mod(o + d, PHOTOS.length))),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", fn);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <section className="w-full max-w-3xl select-none" aria-label="Gallery with lightbox">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {PHOTOS.slice(0, 6).map((p, i) => (
          <button
            key={p.seed}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open ${p.title} in lightbox`}
            className="group relative overflow-hidden rounded-md border border-border focus-visible:outline-2 focus-visible:outline-primary"
          >
            <img
              src={img(p.seed, 320, 320)}
              alt={p.title}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
              <HugeiconsIcon
                icon={ZoomInAreaIcon}
                size={22}
                className="text-white opacity-0 transition-opacity group-hover:opacity-100"
              />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${PHOTOS[open].title}, image ${open + 1} of ${PHOTOS.length}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={close}
          >
            <button
              type="button"
              aria-label="Close lightbox"
              onClick={close}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60 sm:left-6"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2} />
            </button>
            <motion.figure
              key={PHOTOS[open].seed}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={SPRING as never}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl"
            >
              <img
                src={img(PHOTOS[open].seed, 1100, 730)}
                alt={PHOTOS[open].title}
                className="max-h-[74vh] w-auto rounded-md object-contain shadow-2xl"
              />
              <figcaption className="mt-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-white">{PHOTOS[open].title}</span>
                <span className="tabular-nums text-white/60">
                  {open + 1} / {PHOTOS.length}
                </span>
              </figcaption>
            </motion.figure>
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white transition-colors hover:bg-black/60 sm:right-6"
            >
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. BentoGallery - mixed-size photo bento                            */
/* ------------------------------------------------------------------ */

export function BentoGallery() {
  const cells = [
    { p: PHOTOS[0], cls: "col-span-2 row-span-2" },
    { p: PHOTOS[1], cls: "" },
    { p: PHOTOS[2], cls: "" },
    { p: PHOTOS[3], cls: "" },
    { p: PHOTOS[4], cls: "row-span-2" },
    { p: PHOTOS[5], cls: "" },
    { p: PHOTOS[6], cls: "col-span-2" },
  ];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Bento gallery">
      <div className="grid auto-rows-[96px] grid-cols-2 gap-2.5 sm:auto-rows-[120px] sm:grid-cols-4 sm:gap-3">
        {cells.map(({ p, cls }) => (
          <figure
            key={p.seed}
            className={`group relative overflow-hidden rounded-md border border-border bg-card ${cls}`}
          >
            <img
              src={img(p.seed, 640, 480)}
              alt={p.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-7 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {p.title}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. AlbumViewer - list of photos, large reading pane                 */
/* ------------------------------------------------------------------ */

export function AlbumViewer() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const cur = PHOTOS[index];

  return (
    <section
      className="grid w-full max-w-3xl gap-3 select-none sm:grid-cols-[1fr_220px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Album viewer"
    >
      <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <AnimatePresence mode="wait">
          <motion.img
            key={cur.seed}
            src={img(cur.seed, 900, 560)}
            alt={cur.title}
            draggable={false}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            className="aspect-[16/10] w-full object-cover"
          />
        </AnimatePresence>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white">
          {cur.title}
        </span>
      </div>
      <div className="cf-noscroll flex gap-2 overflow-x-auto sm:max-h-[380px] sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden sm:pr-1">
        {PHOTOS.map((p, i) => (
          <button
            key={p.seed}
            type="button"
            onClick={() => setIndex(i)}
            aria-current={i === index}
            className={`flex shrink-0 items-center gap-2.5 rounded-md border p-1.5 text-left transition-colors sm:w-full ${
              i === index ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted"
            }`}
          >
            <img src={img(p.seed, 96, 96)} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate text-xs font-semibold text-foreground">{p.title}</span>
              <span className="block text-[10px] text-muted-foreground">{p.tag}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. BeforeAfterSlider - drag the seam to compare                     */
/* ------------------------------------------------------------------ */

export function BeforeAfterSlider() {
  const [pos, setPos] = useState(0.5);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const set = useCallback((clientX: number) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp((clientX - r.left) / r.width, 0.02, 0.98));
  }, []);

  return (
    <section className="w-full max-w-2xl select-none" aria-label="Before and after comparison">
      <div
        ref={box}
        className="relative aspect-[16/9] touch-none overflow-hidden rounded-md border border-border bg-card shadow-sm"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          set(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && set(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <img src={img("goat-valley", 900, 506)} alt="Edited" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos * 100}%` }}>
          <img
            src={img("goat-valley", 900, 506)}
            alt="Original"
            draggable={false}
            className="absolute inset-0 h-full w-full max-w-none object-cover grayscale"
            style={{ width: box.current?.clientWidth }}
          />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          After
        </span>
        <div className="absolute inset-y-0" style={{ left: `${pos * 100}%` }}>
          <div className="absolute inset-y-0 -ml-px w-0.5 bg-white shadow" />
          <button
            type="button"
            aria-label="Comparison handle, use arrow keys"
            aria-valuenow={Math.round(pos * 100)}
            role="slider"
            aria-valuemin={0}
            aria-valuemax={100}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPos((p) => clamp(p - 0.05, 0.02, 0.98));
              if (e.key === "ArrowRight") setPos((p) => clamp(p + 0.05, 0.02, 0.98));
            }}
            className="absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md active:scale-95"
          >
            <span className="flex items-center gap-0.5">
              <HugeiconsIcon icon={ArrowLeft01Icon} size={12} strokeWidth={2.4} />
              <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2.4} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. PolaroidScatter - draggable polaroids, front on touch            */
/* ------------------------------------------------------------------ */

export function PolaroidScatter() {
  const [order, setOrder] = useState<string[]>(PHOTOS.slice(0, 5).map((p) => p.seed));
  const spots = [
    { x: "-6%", y: "4%", r: -7 },
    { x: "34%", y: "0%", r: 4 },
    { x: "62%", y: "10%", r: -3 },
    { x: "14%", y: "42%", r: 6 },
    { x: "48%", y: "38%", r: -5 },
  ];
  const front = (seed: string) => setOrder((o) => [...o.filter((s) => s !== seed), seed]);

  return (
    <section className="w-full max-w-2xl select-none" aria-label="Polaroid scatter">
      <div className="relative h-[320px] overflow-hidden rounded-md border border-dashed border-border bg-muted/40 sm:h-[360px]">
        {PHOTOS.slice(0, 5).map((p, i) => (
          <motion.figure
            key={p.seed}
            drag
            dragMomentum={false}
            onPointerDown={() => front(p.seed)}
            whileDrag={{ scale: 1.05, rotate: 0 }}
            initial={{ rotate: spots[i].r }}
            style={{ left: spots[i].x, top: spots[i].y, zIndex: order.indexOf(p.seed) + 1 }}
            className="absolute w-32 cursor-grab rounded-lg border border-border bg-card p-2 pb-6 shadow-md active:cursor-grabbing sm:w-36"
          >
            <img src={img(p.seed, 260, 240)} alt={p.title} draggable={false} className="aspect-square w-full rounded-md object-cover" />
            <figcaption className="mt-1.5 truncate text-center text-[11px] font-medium text-muted-foreground">
              {p.title}
            </figcaption>
          </motion.figure>
        ))}
        <p className="pointer-events-none absolute bottom-2.5 right-3 flex items-center gap-1 text-[11px] text-muted-foreground">
          <HugeiconsIcon icon={CursorMove01Icon} size={12} /> Drag them around
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. TiltGallery - pointer-tracked 3D tilt with glare                 */
/* ------------------------------------------------------------------ */

function TiltCard({ p }: { p: Photo }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 260, damping: 22 });
  const sry = useSpring(ry, { stiffness: 260, damping: 22 });
  const glareX = useTransform(sry, [-10, 10], [25, 75]);
  const glareY = useTransform(srx, [-10, 10], [75, 25]);
  const glare = useTransform([glareX, glareY], ([gx, gy]: number[]) =>
    `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.22), transparent 55%)`
  );

  return (
    <motion.figure
      className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm [transform-style:preserve-3d]"
      style={{ rotateX: srx, rotateY: sry }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <img src={img(p.seed, 420, 300)} alt={p.title} loading="lazy" draggable={false} className="aspect-[7/5] w-full object-cover" />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: glare }} />
      <figcaption className="flex items-center justify-between p-3">
        <span className="truncate text-sm font-semibold text-foreground">{p.title}</span>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">{p.tag}</span>
      </figcaption>
    </motion.figure>
  );
}

export function TiltGallery() {
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Tilt gallery">
      <div className="grid grid-cols-2 gap-3 [perspective:900px] sm:grid-cols-3 sm:gap-4">
        {PHOTOS.slice(0, 6).map((p) => (
          <TiltCard key={p.seed} p={p} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. CursorRevealGallery - list, preview follows the cursor           */
/* ------------------------------------------------------------------ */

export function CursorRevealGallery() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 25 });
  const sy = useSpring(y, { stiffness: 250, damping: 25 });
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section
      className="relative w-full max-w-2xl select-none"
      aria-label="Project list with cursor preview"
      onPointerMove={(e) => {
        if (e.pointerType === "touch") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="divide-y divide-border rounded-md border border-border bg-card shadow-sm">
        {PHOTOS.slice(0, 5).map((p, i) => (
          <li key={p.seed}>
            <button
              type="button"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(active === i ? null : i)}
              className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-muted sm:p-5"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-foreground sm:text-base">{p.title}</span>
                <span className="block text-xs text-muted-foreground">{p.tag}</span>
              </span>
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={16}
                className={`shrink-0 text-muted-foreground transition-transform ${active === i ? "translate-x-1 text-primary" : ""}`}
              />
            </button>
            {/* touch / small screens: inline reveal */}
            {active === i && (
              <img
                src={img(p.seed, 640, 360)}
                alt={p.title}
                className="aspect-[16/9] w-full object-cover sm:hidden"
              />
            )}
          </li>
        ))}
      </ul>
      {/* pointer-following preview, pointers only */}
      <AnimatePresence>
        {active !== null && !reduce && (
          <motion.img
            key={PHOTOS[active].seed}
            src={img(PHOTOS[active].seed, 380, 260)}
            alt=""
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            style={{ left: sx, top: sy }}
            className="pointer-events-none absolute z-10 hidden w-44 -translate-x-1/2 -translate-y-[110%] rounded-md border border-border object-cover shadow-xl sm:block"
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. JustifiedGallery - equal-height rows, natural aspect widths      */
/* ------------------------------------------------------------------ */

export function JustifiedGallery() {
  const rows: { h: string; items: { p: Photo; flex: number }[] }[] = [
    { h: "h-32 sm:h-44", items: [{ p: PHOTOS[0], flex: 16 }, { p: PHOTOS[2], flex: 10 }, { p: PHOTOS[3], flex: 16 }] },
    { h: "h-28 sm:h-40", items: [{ p: PHOTOS[6], flex: 10 }, { p: PHOTOS[1], flex: 12 }] },
    { h: "h-32 sm:h-44", items: [{ p: PHOTOS[8], flex: 14 }, { p: PHOTOS[7], flex: 10 }, { p: PHOTOS[5], flex: 14 }] },
  ];
  return (
    <section className="w-full max-w-3xl space-y-2.5 select-none sm:space-y-3" aria-label="Justified gallery">
      {rows.map((row, ri) => (
        <div key={ri} className={`flex gap-2.5 sm:gap-3 ${row.h}`}>
          {row.items.map(({ p, flex }) => (
            <figure
              key={p.seed}
              style={{ flexGrow: flex, flexBasis: 0 }}
              className="group relative min-w-0 overflow-hidden rounded-md border border-border bg-card"
            >
              <img src={img(p.seed, 560, 360)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2.5 pt-6 text-[11px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {p.title}
              </figcaption>
            </figure>
          ))}
        </div>
      ))}
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 10. HoverZoomGallery - tiles zoom, captions slide up                */
/* ------------------------------------------------------------------ */
export function HoverZoomGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Hover zoom gallery">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PHOTOS.slice(0, 6).map((p) => (
          <figure key={p.seed} className="group relative m-0 aspect-square overflow-hidden rounded-md border border-border bg-muted">
            <img
              src={img(p.seed, 480, 480)}
              alt={p.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-focus-within:scale-110 group-hover:scale-110"
            />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-background/85 px-3 py-2 backdrop-blur-sm transition-transform duration-300 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0">
              <p className="text-xs font-bold text-foreground">{p.title}</p>
              <p className="text-[11px] text-muted-foreground">{p.tag}</p>
            </figcaption>
            <button type="button" aria-label={`View ${p.title}`} className="absolute inset-0 cursor-pointer" />
          </figure>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Hover or focus a tile - the caption slides up.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. ScrollStripGallery - snap strip with progress + chevrons        */
/* ------------------------------------------------------------------ */
export function ScrollStripGallery() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };
  const nudge = (d: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="w-full max-w-xl select-none" aria-label="Scroll strip gallery">
      <div ref={track} onScroll={onScroll} className="gf-noscroll flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-md">
        {PHOTOS.slice(0, 7).map((p, i) => (
          <figure key={p.seed} className="relative m-0 aspect-[4/3] w-[72%] shrink-0 snap-center overflow-hidden rounded-md border border-border bg-muted sm:w-[44%]">
            <img src={img(p.seed, 640, 480)} alt={p.title} loading="lazy" className="h-full w-full object-cover" draggable={false} />
            <figcaption className="absolute left-2 top-2 rounded-md bg-background/85 px-2 py-0.5 text-[11px] font-bold text-foreground backdrop-blur-sm">{p.title}</figcaption>
            <span className="absolute right-2 top-2 rounded-md bg-background/85 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground backdrop-blur-sm">{String(i + 1).padStart(2, "0")}</span>
          </figure>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" onClick={() => nudge(-1)} aria-label="Scroll back" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </button>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${Math.round(progress * 100)}%` }} />
        </div>
        <button type="button" onClick={() => nudge(1)} aria-label="Scroll forward" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. PanoramaViewer - drag to pan a wide shot                        */
/* ------------------------------------------------------------------ */
export function PanoramaViewer() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const dragState = useRef({ down: false, startX: 0, startScroll: 0 });

  const nudge = (d: number) => {
    const el = box.current;
    if (!el) return;
    el.scrollBy({ left: d * 180, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="flex w-full max-w-xl select-none flex-col items-center gap-3" aria-label="Panorama viewer">
      <div
        ref={box}
        className="gf-noscroll h-56 w-full cursor-grab overflow-x-auto rounded-md border border-border bg-muted active:cursor-grabbing"
        onPointerDown={(e) => {
          const el = box.current;
          if (!el) return;
          dragState.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft };
          el.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const el = box.current;
          if (!el || !dragState.current.down) return;
          el.scrollLeft = dragState.current.startScroll - (e.clientX - dragState.current.startX);
        }}
        onPointerUp={() => { dragState.current.down = false; }}
        onPointerCancel={() => { dragState.current.down = false; }}
      >
        <img src={img("goat-panorama", 1400, 400)} alt="Panoramic ridge line at dawn" className="h-full w-[880px] max-w-none object-cover" draggable={false} />
      </div>
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => nudge(-1)} aria-label="Pan left" className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </button>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <HugeiconsIcon icon={CursorMove01Icon} size={13} />
          Drag to pan
        </span>
        <button type="button" onClick={() => nudge(1)} aria-label="Pan right" className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 13. GridMorphGallery - 2/3/4 columns, spring layout morph           */
/* ------------------------------------------------------------------ */
const MORPH_COLS = [2, 3, 4] as const;

export function GridMorphGallery() {
  const reduce = useReducedMotion();
  const [cols, setCols] = useState<2 | 3 | 4>(3);
  const icons = { 2: GridIcon, 3: Grid02Icon, 4: LayoutGridIcon } as const;
  return (
    <section className="w-full max-w-xl select-none" aria-label="Grid morph gallery">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-semibold text-muted-foreground">{cols}-up grid</p>
        <div className="flex gap-1.5">
          {MORPH_COLS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCols(c)}
              aria-pressed={cols === c}
              aria-label={`${c} columns`}
              className={`flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${cols === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}
            >
              <HugeiconsIcon icon={icons[c]} size={15} strokeWidth={1.8} />
            </button>
          ))}
        </div>
      </div>
      <div className={`grid gap-3 ${cols === 2 ? "grid-cols-2" : cols === 3 ? "grid-cols-3" : "grid-cols-4"}`}>
        {PHOTOS.slice(0, 8).map((p) => (
          <motion.div
            key={p.seed}
            layout
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 350, damping: 30 }}
            className="aspect-square overflow-hidden rounded-md border border-border bg-muted"
          >
            <img src={img(p.seed, 320, 320)} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v14 FilmstripGallery - drag the thumb strip to scrub the main image  */
/* ------------------------------------------------------------------ */
export function FilmstripGallery() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const STEP = 76;
  const n = PHOTOS.length;
  const clampIndex = (v: number) => clamp(v, 0, n - 1);
  useMotionValueEvent(x, "change", (v) => setIndex(clampIndex(Math.round(-v / STEP))));
  const t = reduce ? { duration: 0 } : (SPRING as never);
  const LEFT = -(n - 1) * STEP - 64;
  const snapTo = (i: number) => {
    setIndex(i);
    animate(x, clamp(-i * STEP + 40, LEFT, 64), t as never);
  };
  const go = (d: number) => snapTo(clampIndex(index + d));
  const active = PHOTOS[index];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Filmstrip gallery">
      <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-card">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={active.seed}
            src={img(active.seed, 960, 600)}
            alt={active.title}
            className="absolute inset-0 h-full w-full object-cover"
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={t}
            draggable={false}
          />
        </AnimatePresence>
        <span className="absolute bottom-2.5 left-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold text-white">
          {active.title} · {active.tag}
        </span>
        <span className="absolute right-2.5 top-2.5 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold tabular-nums text-white">
          {index + 1} / {n}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={17} />
        </button>
        <div ref={stripRef} className="gf-noscroll min-w-0 flex-1 overflow-hidden">
          <motion.div
            className="flex w-max cursor-grab gap-2 active:cursor-grabbing"
            drag="x"
            style={{ x }}
            dragConstraints={{ left: LEFT, right: 64 }}
            dragElastic={0.08}
            onDragEnd={() => snapTo(clampIndex(Math.round(-x.get() / STEP)))}
          >
            {PHOTOS.map((p, i) => (
              <button
                key={p.seed}
                type="button"
                aria-label={"Show " + p.title}
                aria-pressed={i === index}
                onClick={() => snapTo(i)}
                className={"relative h-16 w-[68px] shrink-0 overflow-hidden rounded-md border transition-all " + (i === index ? "border-primary ring-2 ring-primary/40" : "border-border opacity-70 hover:opacity-100")}
              >
                <img src={img(p.seed, 136, 128)} alt="" loading="lazy" className="h-full w-full object-cover" draggable={false} />
              </button>
            ))}
          </motion.div>
        </div>
        <button type="button" aria-label="Next photo" onClick={() => go(1)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowRight01Icon} size={17} />
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Drag the filmstrip - the photo follows your thumb.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v15 DepthOfFieldGallery - drag a strip; only the centre stays sharp  */
/* ------------------------------------------------------------------ */
export function DepthOfFieldGallery() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(2);
  const x = useMotionValue(-2 * 188);
  const STEP = 188;
  const n = PHOTOS.length;
  useMotionValueEvent(x, "change", (v) => setIndex(clamp(Math.round(-v / STEP), 0, n - 1)));
  const t = reduce ? { duration: 0 } : (SPRING as never);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Depth of field gallery">
      <div className="overflow-hidden rounded-md border border-border bg-card py-5">
        <motion.div
          className="flex w-max cursor-grab items-center gap-3 px-[26%] active:cursor-grabbing"
          drag="x"
          style={{ x }}
          dragConstraints={{ left: -(n - 1) * STEP, right: 0 }}
          dragElastic={0.06}
          animate={{ x: -index * STEP }}
          transition={t}
        >
          {PHOTOS.map((p, i) => {
            const on = i === index;
            return (
              <figure key={p.seed} className="w-[180px] shrink-0" aria-hidden={!on}>
                <img
                  src={img(p.seed, 360, 260)}
                  alt={on ? p.title : ""}
                  loading="lazy"
                  draggable={false}
                  className={"h-[120px] w-full rounded-md border border-border object-cover transition-all duration-300 " + (on ? "scale-100 blur-0 opacity-100" : "scale-90 blur-[3px] opacity-60")}
                />
                <figcaption className={"mt-1.5 text-center text-[11px] font-semibold transition-opacity " + (on ? "text-foreground" : "text-transparent")}>
                  {p.title}
                </figcaption>
              </figure>
            );
          })}
        </motion.div>
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Drag sideways - focus follows the centre frame.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v16 DiamondGallery - diamond-clipped grid, staggered scroll-in       */
/* ------------------------------------------------------------------ */
export function DiamondGallery() {
  const reduce = useReducedMotion();
  const rows: Photo[][] = [
    [PHOTOS[0], PHOTOS[1]],
    [PHOTOS[2], PHOTOS[3], PHOTOS[4]],
    [PHOTOS[5], PHOTOS[6]],
  ];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Diamond gallery">
      <div className="flex flex-col items-center py-8">
        {rows.map((row, ri) => (
          <div key={ri} className="-my-6 flex justify-center gap-5 sm:-my-9 sm:gap-11">
            {row.map((p, ci) => (
              <motion.figure
                key={p.seed}
                initial={reduce ? false : { opacity: 0, scale: 0.55 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ ...(reduce ? { duration: 0 } : SPRING), delay: reduce ? 0 : (ri + ci) * 0.09 } as never}
                className="group relative h-24 w-24 sm:h-40 sm:w-40"
              >
                <div className="gf-diamond h-full w-full overflow-hidden border-border bg-muted">
                  <img src={img(p.seed, 320, 320)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.08]" />
                </div>
              </motion.figure>
            ))}
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">Diamonds land one by one as they scroll into view.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v17 MovingBentoGallery - photo tiles trade places on a timer         */
/* ------------------------------------------------------------------ */
export function MovingBentoGallery() {
  const reduce = useReducedMotion();
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3, 4]);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => {
      setOrder((o) => {
        const n = [...o];
        const first = n.shift();
        if (first !== undefined) n.push(first);
        return n;
      });
    }, 2800);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Moving bento gallery">
      <div className="grid auto-rows-[86px] grid-cols-4 gap-2.5 sm:auto-rows-[120px] sm:gap-3">
        {order.map((pi, pos) => {
          const p = PHOTOS[pi];
          return (
            <motion.figure
              key={p.seed}
              layout
              transition={reduce ? { duration: 0 } : (SPRING as never)}
              className={"relative overflow-hidden rounded-md border border-border bg-card " + (pos === 0 ? "col-span-2 row-span-2" : "")}
            >
              <img src={img(p.seed, 560, 440)} alt={p.title} loading="lazy" className="h-full w-full object-cover" draggable={false} />
              <figcaption className="absolute bottom-1.5 left-1.5 rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {p.title}
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Tiles trade places every few seconds. The grid never sits still.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v18 DynamicGridGallery - hovered photo grows its row and column     */
/* ------------------------------------------------------------------ */
export function DynamicGridGallery() {
  const reduce = useReducedMotion();
  const [hot, setHot] = useState<number | null>(null);
  const cells = PHOTOS.slice(0, 6);
  const rowOf = (i: number) => Math.floor(i / 3);
  const colOf = (i: number) => i % 3;
  const tr = reduce ? ({ duration: 0 } as const) : SPRING;
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Dynamic grid gallery">
      <div className="flex h-[400px] flex-col gap-2 sm:h-[440px]">
        {[0, 1].map((r) => (
          <motion.div
            key={r}
            className="flex min-h-0 gap-2"
            initial={false}
            animate={{ flexGrow: hot !== null && rowOf(hot) === r ? 2.2 : 1 }}
            transition={tr}
            style={{ flexBasis: 0 }}
          >
            {cells.slice(r * 3, r * 3 + 3).map((ph, k) => {
              const i = r * 3 + k;
              return (
                <motion.button
                  key={ph.seed}
                  type="button"
                  className="group relative min-w-0 overflow-hidden rounded-md border border-border bg-card text-left"
                  initial={false}
                  animate={{ flexGrow: hot !== null && colOf(hot) === colOf(i) ? 2.2 : 1 }}
                  transition={tr}
                  style={{ flexBasis: 0 }}
                  onMouseEnter={() => setHot(i)}
                  onMouseLeave={() => setHot(null)}
                  onFocus={() => setHot(i)}
                  onBlur={() => setHot(null)}
                  aria-label={ph.title}
                >
                  <img src={img(ph.seed, 480, 360)} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                  <span
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 text-[11px] font-semibold text-white transition-opacity duration-200 ${
                      hot === i ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {ph.title}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Hover a photo - its row and column take the stage.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v19 PolaroidFanGallery - pile fans into an arc on hover             */
/* ------------------------------------------------------------------ */
export function PolaroidFanGallery() {
  const reduce = useReducedMotion();
  const shots = PHOTOS.slice(0, 7);
  const mid = (shots.length - 1) / 2;
  const tr = reduce ? ({ duration: 0.15 } as const) : SPRING;
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Polaroid fan gallery">
      <motion.div className="relative mx-auto h-60 w-full max-w-sm sm:h-72" initial="pile" animate="pile" whileHover="fan" whileFocus="fan">
        {shots.map((ph, i) => {
          const off = i - mid;
          return (
            <div key={ph.seed} className="absolute left-1/2 top-1/2" style={{ transform: "translate(-50%, -50%)", zIndex: i }}>
              <motion.figure
                className="w-28 rounded-md border border-border bg-card p-1.5 pb-5 shadow-md sm:w-32"
                style={{ originX: 0.5, originY: 1.35 }}
                variants={{
                  pile: { x: off * 3, y: 0, rotate: reduce ? 0 : off * 2.5, transition: tr },
                  fan: { x: off * 26, y: Math.abs(off) * 4, rotate: reduce ? 0 : off * 8, transition: tr },
                }}
              >
                <img src={img(ph.seed, 240, 180)} alt={ph.title} className="h-20 w-full rounded-[4px] object-cover sm:h-24" draggable={false} />
                <figcaption className="mt-1 truncate text-center text-[9px] font-medium text-muted-foreground">{ph.title}</figcaption>
              </motion.figure>
            </div>
          );
        })}
      </motion.div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Hover the pile - the prints fan out like a hand of cards.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v20 HedgerowParallaxGallery - columns drift at different speeds     */
/* ------------------------------------------------------------------ */
export function HedgerowParallaxGallery() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -46]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -84]);
  const ys = [y1, y2, y3];
  const cols = [PHOTOS.slice(0, 3), PHOTOS.slice(3, 6), PHOTOS.slice(6, 9)];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Parallax columns gallery">
      <div ref={ref} className="grid grid-cols-3 gap-2 overflow-hidden rounded-md sm:gap-3">
        {cols.map((col, c) => (
          <motion.div key={c} className="flex flex-col gap-2 sm:gap-3" style={{ y: reduce ? 0 : ys[c] }}>
            {col.map((ph) => (
              <figure key={ph.seed} className="overflow-hidden rounded-md border border-border bg-card">
                <img src={img(ph.seed, 300, 380)} alt={ph.title} className="h-32 w-full object-cover sm:h-44" draggable={false} />
                <figcaption className="truncate p-1.5 text-[10px] font-medium text-muted-foreground">{ph.title}</figcaption>
              </figure>
            ))}
          </motion.div>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Scroll the page - the three columns drift at their own pace.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v21 AccordionGallery - numbered rows swap the large photo           */
/* ------------------------------------------------------------------ */
export function AccordionGallery() {
  const reduce = useReducedMotion();
  const items = PHOTOS.slice(0, 5);
  const [open, setOpen] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (reduce || hold) return;
    const id = setInterval(() => setOpen((o) => (o + 1) % items.length), 3500);
    return () => clearInterval(id);
  }, [reduce, hold, items.length]);
  const cur = items[open];
  return (
    <section
      className="w-full max-w-3xl select-none"
      aria-label="Accordion gallery"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="order-2 sm:order-1">
          {items.map((ph, i) => {
            const isOpen = i === open;
            return (
              <div key={ph.seed} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3 py-3 text-left"
                >
                  <span className={`text-[11px] font-bold tabular-nums ${isOpen ? "text-primary" : "text-muted-foreground"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`flex-1 text-sm font-semibold ${isOpen ? "text-foreground" : "text-muted-foreground"}`}>{ph.title}</span>
                  <span className="rounded-md bg-muted px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground">{ph.tag}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : SPRING}
                      className="overflow-hidden pl-8 pr-2 text-xs leading-relaxed text-muted-foreground"
                    >
                      <span className="block pb-3">Shot on a slow morning walk. Part of the {ph.tag.toLowerCase()} set - tap any row to bring its photo forward.</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="relative order-1 h-52 overflow-hidden rounded-md border border-border bg-card sm:order-2 sm:h-auto sm:min-h-[320px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={cur.seed}
              src={img(cur.seed, 640, 640)}
              alt={cur.title}
              className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              draggable={false}
            />
          </AnimatePresence>
          <span className="absolute bottom-2 left-2 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-semibold text-foreground">{cur.title}</span>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Rows auto-open every few seconds; hover to hold one.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v22 CurtainRevealGallery - scroll-into-view clip wipe + sheen       */
/* ------------------------------------------------------------------ */
export function CurtainRevealGallery() {
  const reduce = useReducedMotion();
  const shots = PHOTOS.slice(0, 6);
  return (
    <section className="w-full max-w-3xl" aria-label="Curtain reveal gallery">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {shots.map((ph, i) => (
          <figure
            key={ph.seed}
            className="relative overflow-hidden rounded-md border border-border bg-card shadow-sm"
          >
            <div className="relative overflow-hidden">
              <motion.img
                src={img(ph.seed, 600, 400)}
                alt={ph.title}
                className="aspect-[3/2] w-full object-cover"
                draggable={false}
                initial={reduce ? false : { scale: 1.12 }}
                whileInView={reduce ? undefined : { scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ ...SPRING, delay: (i % 2) * 0.1 }}
              />
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="absolute inset-0 bg-background"
                  initial={{ x: "0%" }}
                  whileInView={{ x: "101%" }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
                />
              )}
              {!reduce && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  initial={{ x: "-160%" }}
                  whileInView={{ x: "1600%" }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.9, delay: 0.2 + (i % 2) * 0.1, ease: "easeOut" }}
                />
              )}
            </div>
            <figcaption className="flex items-center justify-between px-3 py-2">
              <span className="text-xs font-semibold text-foreground">{ph.title}</span>
              <span className="text-[10px] uppercase tracking-wide text-muted-foreground">{ph.tag}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Each photo wipes in with a sheen as you scroll to it.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v23 TriptychGallery - full-bleed trio, hovered panel expands        */
/* ------------------------------------------------------------------ */
export function TriptychGallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const trio = PHOTOS.slice(0, 3);
  return (
    <section className="w-full max-w-3xl" aria-label="Triptych gallery">
      <div className="flex flex-col gap-3 sm:flex-row">
        {trio.map((ph, i) => (
          <button
            key={ph.seed}
            type="button"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={ph.title}
            className="relative min-h-40 overflow-hidden rounded-md border border-border shadow-sm outline-none transition-all duration-500 ease-out focus-visible:ring-2 focus-visible:ring-ring sm:h-72"
            style={{
              flexGrow: active === i ? 2.4 : 1,
              flexBasis: 0,
              transitionProperty: reduce ? "none" : "flex-grow",
            }}
          >
            <img src={img(ph.seed, 640, 480)} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-3 pb-2 pt-8 text-left">
              <span className="text-xs font-bold text-white">{ph.title}</span>
              <span className="text-[10px] uppercase tracking-wide text-white/80">{ph.tag}</span>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Hover or focus a panel to give it the floor.</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v24 CursorImageTrail - photos chase the cursor across a region      */
/* ------------------------------------------------------------------ */
export function CursorImageTrail() {
  const reduce = useReducedMotion();
  const [trail, setTrail] = useState<{ key: number; x: number; y: number; seed: string }[]>([]);
  const last = useRef({ x: -9999, y: -9999 });
  const keyRef = useRef(0);

  const spawn = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const dx = x - last.current.x;
    const dy = y - last.current.y;
    if (dx * dx + dy * dy < 85 * 85) return;
    last.current = { x, y };
    const key = keyRef.current++;
    const seed = PHOTOS[key % PHOTOS.length].seed;
    setTrail((t) => [...t.slice(-7), { key, x, y, seed }]);
    window.setTimeout(() => setTrail((t) => t.filter((i) => i.key !== key)), 850);
  };

  return (
    <section className="w-full max-w-3xl select-none" aria-label="Cursor image trail">
      <div
        onPointerMove={spawn}
        className="relative h-72 touch-pan-y overflow-hidden rounded-md border border-border bg-muted/40"
      >
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-xs text-muted-foreground">
          {reduce ? "A calm photo region." : "Move your cursor - photos follow."}
        </p>
        <AnimatePresence>
          {trail.map((i) => (
            <motion.img
              key={i.key}
              src={img(i.seed, 160, 200)}
              alt=""
              draggable={false}
              className="pointer-events-none absolute h-24 w-20 rounded-md border border-border object-cover shadow-md"
              style={{ left: i.x - 40, top: i.y - 48 }}
              initial={{ opacity: 0, scale: 0.55, rotate: -7 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.7, rotate: 5 }}
              transition={{ ...SPRING, mass: 0.7 }}
            />
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">A trail of prints appears under the pointer and fades away.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v25 InfinitePanZoomGallery - scattered photos on a pannable canvas  */
/* ------------------------------------------------------------------ */
export function InfinitePanZoomGallery() {
  const reduce = useReducedMotion();
  const [scale, setScale] = useState(1);
  const zoom = (d: number) => setScale((s) => clamp(s + d, 0.6, 1.6));
  const spots = PHOTOS.map((ph, i) => ({
    ...ph,
    x: (i % 3) * 240 + 130 + ((i * 53) % 60),
    y: Math.floor(i / 3) * 210 + 90 + ((i * 31) % 50),
  }));
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Pan and zoom gallery">
      <div
        className="relative h-80 overflow-hidden rounded-md border border-border bg-muted/30"
        onWheel={(e) => zoom(e.deltaY > 0 ? -0.08 : 0.08)}
      >
        <div className="absolute left-1/2 top-1/2 h-0 w-0">
          <motion.div
            drag={reduce ? false : true}
            dragMomentum={!reduce}
            dragTransition={{ power: 0.35, timeConstant: 180 }}
            style={{ scale, marginLeft: -460, marginTop: -410 }}
            className="relative h-[820px] w-[920px] cursor-grab active:cursor-grabbing"
          >
            {spots.map((s) => (
              <figure
                key={s.seed}
                className="absolute w-40 overflow-hidden rounded-md border border-border bg-card shadow-sm"
                style={{ left: s.x, top: s.y }}
              >
                <img src={img(s.seed, 320, 200)} alt="" className="h-24 w-full object-cover" draggable={false} />
                <figcaption className="px-2.5 py-1.5 text-[11px] font-semibold text-foreground">{s.title}</figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => zoom(-0.15)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-sm font-bold text-foreground shadow-sm hover:bg-muted"
          >
            -
          </button>
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => zoom(0.15)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card shadow-sm hover:bg-muted"
          >
            <HugeiconsIcon icon={ZoomInAreaIcon} size={16} />
          </button>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Drag to pan, scroll or use the buttons to zoom.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 26. LensMagnifierGallery - pointer-tracked inspection lens + pane   */
/* ------------------------------------------------------------------ */
export function LensMagnifierGallery() {
  const reduce = useReducedMotion();
  const picks = [PHOTOS[0], PHOTOS[3], PHOTOS[6]];
  const [sel, setSel] = useState(0);
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null);
  const p = picks[sel];
  const src = img(p.seed, 900, 620);
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Magnifier gallery">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div
          className="relative flex-1 cursor-crosshair overflow-hidden rounded-md border border-border bg-card shadow-sm"
          onPointerMove={(e) => {
            if (reduce) return;
            const r = e.currentTarget.getBoundingClientRect();
            setLens({
              x: clamp((e.clientX - r.left) / r.width, 0, 1),
              y: clamp((e.clientY - r.top) / r.height, 0, 1),
            });
          }}
          onPointerLeave={() => setLens(null)}
        >
          <img src={src} alt={p.title} className="aspect-[16/11] w-full object-cover" draggable={false} />
          {lens && !reduce && (
            <>
              <div
                className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary shadow-lg"
                style={{ left: `${lens.x * 100}%`, top: `${lens.y * 100}%` }}
              />
              <div
                className="pointer-events-none absolute right-3 top-3 h-28 w-28 rounded-md border border-border shadow-xl sm:h-36 sm:w-36"
                style={{
                  backgroundImage: `url(${src})`,
                  backgroundSize: "260%",
                  backgroundPosition: `${lens.x * 100}% ${lens.y * 100}%`,
                }}
                aria-hidden
              />
            </>
          )}
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 flex items-center gap-1.5 rounded-md bg-black/55 px-2 py-1 text-[10px] font-semibold text-white">
            <HugeiconsIcon icon={ZoomInAreaIcon} size={12} />
            {reduce ? p.title : "Hover to inspect"}
          </span>
        </div>
        <div className="flex gap-2 sm:flex-col">
          {picks.map((q, i) => (
            <button
              key={q.seed}
              type="button"
              aria-pressed={i === sel}
              aria-label={`Show ${q.title}`}
              onClick={() => setSel(i)}
              className={`overflow-hidden rounded-md border transition-all ${
                i === sel ? "border-primary ring-2 ring-primary/30" : "border-border opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img(q.seed, 160, 110)} alt="" className="h-16 w-24 object-cover sm:w-20" draggable={false} />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        A magnified pane tracks the pointer; thumbs swap the subject.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 27. StickyStackGallery - scroll pins each photo, stack recedes      */
/* ------------------------------------------------------------------ */
function StackCard({
  p,
  i,
  n,
  progress,
  reduce,
}: {
  p: Photo;
  i: number;
  n: number;
  progress: ReturnType<typeof useMotionValue<number>>;
  reduce: boolean;
}) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 0.8) / n)], [0, i === n - 1 ? 0 : 0.35]);
  return (
    <div className="sticky" style={{ top: 12 + i * 14, marginBottom: i < n - 1 ? "36vh" : 0 }}>
      <motion.div
        style={reduce ? undefined : { scale }}
        className="origin-top overflow-hidden rounded-md border border-border bg-card shadow-md"
      >
        <div className="relative">
          <img src={img(p.seed, 900, 520)} alt={p.title} className="h-52 w-full object-cover sm:h-72" draggable={false} />
          {!reduce && <motion.div className="absolute inset-0 bg-black" style={{ opacity: dim }} aria-hidden />}
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-xs font-bold text-foreground">{p.title}</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {p.tag} · {String(i + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function StickyStackGallery() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pics = PHOTOS.slice(0, 4);
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Sticky stack gallery">
      <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        Scroll to stack the shots
      </p>
      <div ref={ref} className="relative">
        {pics.map((p, i) => (
          <StackCard key={p.seed} p={p} i={i} n={pics.length} progress={scrollYProgress} reduce={!!reduce} />
        ))}
      </div>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        Each photo pins while the next scrolls over it, receding with a soft scale and dim.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 28. CategoryHoverGallery - hover a category, preview swaps          */
/* ------------------------------------------------------------------ */
export function CategoryHoverGallery() {
  const reduce = useReducedMotion();
  const tags = ["Nature", "Travel", "Ocean", "City", "Food", "Art"];
  const list = tags.map((tag) => ({ tag, photos: PHOTOS.filter((p) => p.tag === tag) }));
  const [active, setActive] = useState(0);
  useEffect(() => {
    PHOTOS.forEach((p) => {
      const im = new Image();
      im.src = img(p.seed, 800, 520);
    });
  }, []);
  const cur = list[active];
  const hero = cur.photos[0];
  return (
    <section className="w-full max-w-3xl select-none" aria-label="Category hover gallery">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="shrink-0 sm:w-52">
          {list.map((c, i) => (
            <button
              key={c.tag}
              type="button"
              aria-pressed={i === active}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className="relative flex w-full items-center justify-between rounded-md px-3 py-2 text-left"
            >
              {i === active && (
                <motion.span
                  layoutId="cat-hover"
                  transition={reduce ? { duration: 0 } : SPRING}
                  className="absolute inset-0 rounded-md border border-border bg-card shadow-sm"
                />
              )}
              <span className="relative text-xs font-bold text-foreground">{c.tag}</span>
              <span className="relative text-[10px] text-muted-foreground">
                {c.photos.length} shot{c.photos.length === 1 ? "" : "s"}
              </span>
            </button>
          ))}
        </div>
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-muted/40 shadow-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={cur.tag}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0.12 } : { duration: 0.25, ease: "easeOut" }}
            >
              <img src={img(hero.seed, 800, 520)} alt={hero.title} className="aspect-[4/3] w-full object-cover sm:aspect-[16/9]" draggable={false} />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-8">
                <span className="text-sm font-bold text-white">{hero.title}</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-white/80">{cur.tag}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Sweep the categories; the active card springs along and the preview swaps.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 29. RadialOrbitGallery - photos orbit a hub, drag to spin           */
/* ------------------------------------------------------------------ */
function OrbitPhoto({
  p,
  i,
  n,
  rot,
  radius,
}: {
  p: Photo;
  i: number;
  n: number;
  rot: ReturnType<typeof useMotionValue<number>>;
  radius: number;
}) {
  const base = (360 / n) * i;
  const counter = useTransform(rot, (v) => -v - base);
  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{ transform: `rotate(${base}deg) translateY(-${radius}px)` }}
    >
      <motion.div
        style={{ rotate: counter }}
        className="-ml-8 -mt-8 h-16 w-16 overflow-hidden rounded-md border border-border bg-card shadow-md sm:-ml-9 sm:-mt-9 sm:h-[72px] sm:w-[72px]"
      >
        <img src={img(p.seed, 160, 160)} alt={p.title} className="h-full w-full object-cover" draggable={false} />
      </motion.div>
    </div>
  );
}

export function RadialOrbitGallery() {
  const reduce = useReducedMotion();
  const pics = PHOTOS.slice(0, 6);
  const rot = useMotionValue(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const grab = useRef<{ a: number; va: number; t: number } | null>(null);

  useAnimationFrame((_, delta) => {
    if (!reduce && !grab.current) rot.set(rot.get() + (delta / 1000) * 4);
  });

  const angleAt = (e: React.PointerEvent) => {
    const r = boxRef.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };

  return (
    <section className="w-full max-w-md select-none" aria-label="Radial orbit gallery">
      <div
        ref={boxRef}
        className="relative mx-auto h-72 w-72 cursor-grab touch-none overflow-hidden rounded-full border border-border bg-card shadow-sm active:cursor-grabbing sm:h-80 sm:w-80"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          grab.current = { a: angleAt(e), va: 0, t: e.timeStamp };
        }}
        onPointerMove={(e) => {
          if (!grab.current) return;
          const a = angleAt(e);
          let d = a - grab.current.a;
          if (d > 180) d -= 360;
          if (d < -180) d += 360;
          const dt = Math.max(e.timeStamp - grab.current.t, 1);
          grab.current.va = (d / dt) * 1000;
          grab.current.a = a;
          grab.current.t = e.timeStamp;
          rot.set(rot.get() + d);
        }}
        onPointerUp={() => {
          if (!grab.current) return;
          const fling = clamp(grab.current.va * 0.28, -140, 140);
          grab.current = null;
          if (!reduce && Math.abs(fling) > 4) {
            animate(rot, rot.get() + fling, { duration: 0.9, ease: "circOut" });
          }
        }}
      >
        <motion.div className="absolute inset-0" style={{ rotate: rot }}>
          {pics.map((p, i) => (
            <OrbitPhoto key={p.seed} p={p} i={i} n={pics.length} rot={rot} radius={94} />
          ))}
        </motion.div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border bg-muted text-center shadow-sm">
          <span className="text-xs font-black text-foreground">6 shots</span>
          <span className="text-[9px] uppercase tracking-widest text-muted-foreground">orbit</span>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        Photos circle the hub and stay upright. Grab the ring and fling it.
      </p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v30 ScrollLinkedGallery - vertical scroll inside the frame drives  */
/* horizontal pan of a wide photo row; reduced motion: plain snap row */
/* ------------------------------------------------------------------ */

export function ScrollLinkedGallery() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const { scrollYProgress } = useScroll({ container: containerRef });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.6 });
  const x = useTransform(smooth, [0, 1], [0, -shift]);

  useEffect(() => {
    const measure = () => {
      const row = rowRef.current;
      const view = viewRef.current;
      if (!row || !view) return;
      setShift(Math.max(0, row.scrollWidth - view.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const items = PHOTOS.slice(0, 7);

  if (reduce) {
    return (
      <section className="w-full max-w-2xl select-none" aria-label="Scroll-linked gallery">
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-md border border-border bg-muted/40 p-3">
          {items.map((ph) => (
            <figure key={ph.seed} className="w-56 shrink-0 snap-start overflow-hidden rounded-md border border-border bg-card shadow-sm">
              <img src={img(ph.seed, 448, 300)} alt={ph.title} className="aspect-[3/2] w-full object-cover" draggable={false} />
              <figcaption className="px-2.5 py-1.5 text-[11px] font-semibold text-foreground">{ph.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="w-full max-w-2xl select-none" aria-label="Scroll-linked gallery">
      <div ref={containerRef} className="h-80 overflow-y-auto rounded-md border border-border bg-muted/40 shadow-sm">
        <div style={{ height: "230%" }}>
          <div ref={viewRef} className="sticky top-0 flex h-80 flex-col justify-center overflow-hidden">
            <motion.div ref={rowRef} style={{ x }} className="flex w-max gap-3 px-3">
              {items.map((ph, i) => (
                <figure key={ph.seed} className="w-56 shrink-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
                  <img src={img(ph.seed, 448, 300)} alt={ph.title} className="aspect-[3/2] w-full object-cover" draggable={false} />
                  <figcaption className="flex items-center justify-between gap-2 px-2.5 py-1.5">
                    <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{ph.title}</span>
                    <span className="shrink-0 text-[9px] tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
            <div className="mx-3 mt-4 h-1 overflow-hidden rounded-full bg-muted">
              <motion.div className="h-full rounded-full bg-primary" style={{ scaleX: smooth, transformOrigin: "left" }} />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Scroll down inside the frame; the strip pans sideways with you.
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v31 FluidExpandingGallery - click a cell; it springs open to 2x2   */
/* while the grid reflows around it                                   */
/* ------------------------------------------------------------------ */

export function FluidExpandingGallery() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    PHOTOS.forEach((ph) => {
      const im = new Image();
      im.src = img(ph.seed, 560, 560);
    });
  }, []);
  const cells = PHOTOS.slice(0, 8);
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Expanding photo grid">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" style={{ gridAutoRows: "clamp(6.5rem, 22vw, 9.5rem)", gridAutoFlow: "dense" }}>
        {cells.map((ph) => {
          const open = active === ph.seed;
          return (
            <motion.button
              key={ph.seed}
              type="button"
              layout
              transition={SPRING}
              aria-expanded={open}
              aria-label={open ? `Collapse ${ph.title}` : `Expand ${ph.title}`}
              onClick={() => setActive(open ? null : ph.seed)}
              className={`group relative overflow-hidden rounded-md border border-border bg-muted text-left shadow-sm ${
                open ? "col-span-2 row-span-2" : ""
              }`}
            >
              <motion.img
                layout
                transition={SPRING}
                src={img(ph.seed, 560, 560)}
                alt={ph.title}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-2 pt-7 transition-opacity duration-300 ${
                  open ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                }`}
              >
                <span className="min-w-0 truncate text-[11px] font-semibold text-white">{ph.title}</span>
                <span className="shrink-0 text-[9px] uppercase tracking-wide text-white/70">{ph.tag}</span>
              </span>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">
        Tap a photo to open it; tap again to fold it back into the grid.
      </p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v32 WalletStackGallery - photos fanned like cards in a wallet;     */
/* click one (or step with chevrons) to spring it to the front        */
/* ------------------------------------------------------------------ */

export function WalletStackGallery() {
  const cards = PHOTOS.slice(0, 6);
  const [front, setFront] = useState(0);
  const go = useCallback((d: number) => setFront((f) => mod(f + d, cards.length)), [cards.length]);
  useEffect(() => {
    cards.forEach((ph) => {
      const im = new Image();
      im.src = img(ph.seed, 400, 500);
    });
  }, [cards]);
  const active = cards[front];
  return (
    <section className="w-full max-w-md select-none" aria-label="Wallet photo stack">
      <div className="relative mx-auto h-72 w-full max-w-xs">
        {cards.map((ph, i) => {
          const off = mod(i - front, cards.length);
          const centered = off > cards.length / 2 ? off - cards.length : off;
          return (
            <motion.button
              key={ph.seed}
              type="button"
              aria-label={`Bring ${ph.title} to front`}
              aria-current={off === 0}
              onClick={() => setFront(i)}
              initial={false}
              animate={{
                x: centered * 34,
                y: off === 0 ? -8 : Math.abs(centered) * 6,
                rotate: centered * 6,
                scale: off === 0 ? 1 : 0.94,
                opacity: Math.abs(centered) > 2 ? 0 : 1,
              }}
              transition={SPRING}
              style={{ zIndex: 20 - Math.abs(centered), marginLeft: "-5rem", marginTop: "-7rem" }}
              className="absolute left-1/2 top-1/2 h-56 w-40 cursor-pointer overflow-hidden rounded-md border border-border bg-card shadow-md"
            >
              <img src={img(ph.seed, 400, 500)} alt={ph.title} draggable={false} className="pointer-events-none h-full w-full object-cover" />
            </motion.button>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-center gap-3">
        <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowLeft01Icon} size={15} strokeWidth={2} />
        </button>
        <span className="min-w-0 truncate text-xs font-semibold text-foreground" aria-live="polite">{active.title}</span>
        <button type="button" aria-label="Next photo" onClick={() => go(1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted active:scale-95">
          <HugeiconsIcon icon={ArrowRight01Icon} size={15} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v33 FilmRollGallery - a 35mm film strip: sprocket holes, snap      */
/* scroll, click a frame to enlarge it below                          */
/* ------------------------------------------------------------------ */

function Sprockets() {
  return (
    <div className="flex justify-between gap-1 px-2" aria-hidden>
      {Array.from({ length: 18 }).map((_, i) => (
        <span key={i} className="h-2 w-3 shrink-0 rounded-[2px] bg-background/80" />
      ))}
    </div>
  );
}

export function FilmRollGallery() {
  const frames = PHOTOS.slice(0, 7);
  const [sel, setSel] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    frames.forEach((ph) => {
      const im = new Image();
      im.src = img(ph.seed, 640, 420);
    });
  }, [frames]);
  const step = (d: number) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: d * 168, behavior: reduce ? "auto" : "smooth" });
  };
  const cur = frames[sel];
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Film roll gallery">
      <div className="rounded-md border border-border bg-foreground py-2 shadow-sm">
        <Sprockets />
        <div className="relative my-2">
          <div ref={stripRef} className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {frames.map((ph, i) => (
              <button
                key={ph.seed}
                type="button"
                aria-label={`Enlarge ${ph.title}`}
                aria-pressed={i === sel}
                onClick={() => setSel(i)}
                className={`shrink-0 snap-center overflow-hidden rounded-[3px] border transition-all duration-200 ${
                  i === sel ? "border-background ring-2 ring-primary" : "border-background/25 opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img(ph.seed, 320, 210)} alt={ph.title} draggable={false} className="h-24 w-40 object-cover" />
              </button>
            ))}
          </div>
          <button type="button" aria-label="Scroll back" onClick={() => step(-1)} className="absolute left-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-transform active:scale-95">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={14} strokeWidth={2} />
          </button>
          <button type="button" aria-label="Scroll forward" onClick={() => step(1)} className="absolute right-1.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-transform active:scale-95">
            <HugeiconsIcon icon={ArrowRight01Icon} size={14} strokeWidth={2} />
          </button>
        </div>
        <Sprockets />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.figure
          key={cur.seed}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          className="m-0 mt-3 overflow-hidden rounded-md border border-border bg-card shadow-sm"
          aria-live="polite"
        >
          <img src={img(cur.seed, 640, 420)} alt={cur.title} draggable={false} className="aspect-[3/2] w-full object-cover" />
          <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
            <span className="min-w-0 truncate text-xs font-semibold text-foreground">{cur.title}</span>
            <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
              Frame {String(sel + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
            </span>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v34 ProjectFilterGrid - portfolio cards with working category      */
/* filter chips; layout springs reflow the grid                       */
/* ------------------------------------------------------------------ */

type Project = { seed: string; title: string; cat: string; year: string };
const PROJECTS: Project[] = [
  { seed: "goat-prj-dash", title: "Fieldnotes dashboard", cat: "Web", year: "2026" },
  { seed: "goat-prj-brand", title: "Klarheit identity", cat: "Brand", year: "2025" },
  { seed: "goat-prj-app", title: "Trailhead iOS app", cat: "Mobile", year: "2026" },
  { seed: "goat-prj-shop", title: "Cartline storefront", cat: "Web", year: "2025" },
  { seed: "goat-prj-poster", title: "Mono festival posters", cat: "Brand", year: "2024" },
  { seed: "goat-prj-watch", title: "Pulse watch companion", cat: "Mobile", year: "2026" },
  { seed: "goat-prj-docs", title: "Northwind docs site", cat: "Web", year: "2026" },
  { seed: "goat-prj-pack", title: "Solace packaging", cat: "Brand", year: "2025" },
];
const PROJECT_CATS = ["All", "Web", "Brand", "Mobile"];

export function ProjectFilterGrid() {
  const [cat, setCat] = useState("All");
  useEffect(() => {
    PROJECTS.forEach((pr) => {
      const im = new Image();
      im.src = img(pr.seed, 400, 280);
    });
  }, []);
  const shown = PROJECTS.filter((pr) => cat === "All" || pr.cat === cat);
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Project gallery with filter">
      <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
        {PROJECT_CATS.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`relative rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
              cat === c ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat === c && (
              <motion.span layoutId="prj-filter-pill" transition={SPRING} className="absolute inset-0 rounded-full bg-primary" aria-hidden />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((pr) => (
            <motion.figure
              key={pr.seed}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={SPRING}
              className="group m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
            >
              <div className="overflow-hidden">
                <img src={img(pr.seed, 400, 280)} alt={pr.title} draggable={false} className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="flex items-center justify-between gap-2 px-2.5 py-2">
                <span className="min-w-0">
                  <span className="block truncate text-[11px] font-semibold text-foreground">{pr.title}</span>
                  <span className="block text-[9px] uppercase tracking-wide text-muted-foreground">{pr.cat} · {pr.year}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v35 SnapStoryGallery - vertical snap-scroll of full-bleed photos   */
/* with big captions and a progress rail                              */
/* ------------------------------------------------------------------ */

const STORY = [
  { seed: "goat-peak", title: "Base camp at first light", meta: "Annapurna · 06:12" },
  { seed: "goat-forest", title: "The trail dips into pine", meta: "Day two · 11:40" },
  { seed: "goat-valley", title: "River crossing, knee deep", meta: "Day two · 15:05" },
  { seed: "goat-coast", title: "Down to the coast road", meta: "Day four · 18:22" },
  { seed: "goat-tokyo", title: "City lights, last night", meta: "Return · 21:47" },
];

export function SnapStoryGallery() {
  const scRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const onScroll = () => {
    const el = scRef.current;
    if (!el) return;
    setIdx(clamp(Math.round(el.scrollTop / el.clientHeight), 0, STORY.length - 1));
  };
  const jump = (i: number) => {
    const el = scRef.current;
    if (el) el.scrollTo({ top: i * el.clientHeight, behavior: "smooth" });
  };
  return (
    <section className="w-full max-w-xl select-none" aria-label="Photo story">
      <div className="relative">
        <div ref={scRef} onScroll={onScroll} className="h-96 snap-y snap-mandatory overflow-y-auto rounded-md border border-border shadow-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {STORY.map((s) => (
            <figure key={s.seed} className="relative m-0 h-96 snap-start">
              <img src={img(s.seed, 640, 640)} alt={s.title} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pb-4 pt-14">
                <span className="block text-sm font-bold text-white">{s.title}</span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-wide text-white/70">{s.meta}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="absolute right-2.5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-1.5">
          {STORY.map((s, i) => (
            <button
              key={s.seed}
              type="button"
              aria-label={`Go to ${s.title}`}
              aria-current={i === idx}
              onClick={() => jump(i)}
              className={`w-1.5 rounded-full transition-all duration-300 ${i === idx ? "h-5 bg-white" : "h-1.5 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v36 StickyStepsGallery - scrollytelling: sticky photo swaps as     */
/* steps scroll past in the right rail                                */
/* ------------------------------------------------------------------ */

const STEPS_G = [
  { seed: "goat-lake", title: "Arrive before the crowds", body: "The east jetty is empty before seven. Park at the lower gate and walk the shore path in." },
  { seed: "goat-forest", title: "Take the pine loop", body: "The marked loop adds twenty minutes but keeps you off the road. Watch for the yellow blazes." },
  { seed: "goat-valley", title: "Cross at the stones", body: "The river is knee-deep at the stepping stones after rain. Trekking poles help on the far bank." },
  { seed: "goat-peak", title: "Summit before noon", body: "Cloud builds after midday most days. The cairn marks the true top, not the antenna." },
];

export function StickyStepsGallery() {
  const scRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    STEPS_G.forEach((s) => {
      const im = new Image();
      im.src = img(s.seed, 480, 380);
    });
  }, []);
  const onScroll = () => {
    const el = scRef.current;
    if (!el) return;
    const cards = el.querySelectorAll("[data-step]");
    let best = 0;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      if (r.top < el.getBoundingClientRect().top + el.clientHeight * 0.5) best = i;
    });
    setIdx(best);
  };
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Trail guide">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="relative order-first overflow-hidden rounded-md border border-border shadow-sm sm:sticky sm:top-0 sm:h-72">
          <AnimatePresence initial={false} mode="wait">
            <motion.img
              key={STEPS_G[idx].seed}
              src={img(STEPS_G[idx].seed, 480, 380)}
              alt={STEPS_G[idx].title}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35 }}
              className="h-40 w-full object-cover sm:h-72"
              draggable={false}
            />
          </AnimatePresence>
          <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold tabular-nums text-white">
            {idx + 1} / {STEPS_G.length}
          </span>
        </div>
        <div ref={scRef} onScroll={onScroll} className="h-72 space-y-2 overflow-y-auto pr-1 [scrollbar-width:thin]">
          {STEPS_G.map((s, i) => (
            <div
              key={s.seed}
              data-step
              className={`rounded-md border p-3.5 shadow-sm transition-colors duration-300 ${
                i === idx ? "border-primary bg-card" : "border-border bg-muted/40"
              }`}
            >
              <span className={`text-[10px] font-bold tabular-nums ${i === idx ? "text-primary" : "text-muted-foreground"}`}>
                STEP {i + 1}
              </span>
              <p className="mt-1 text-xs font-bold text-foreground">{s.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
          <div className="h-24" aria-hidden />
        </div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v37 ExhibitWallGallery - museum wall: matted frames with placards  */
/* ------------------------------------------------------------------ */

const EXHIBITS = [
  { seed: "goat-lake", title: "Still water, first light", medium: "Archival pigment print", year: "2024" },
  { seed: "goat-dunes", title: "Dune line study", medium: "Silver gelatin print", year: "2023" },
  { seed: "goat-forest", title: "Pine interior no. 4", medium: "Archival pigment print", year: "2025" },
  { seed: "goat-coast", title: "North coast, October", medium: "C-type print", year: "2022" },
];

export function ExhibitWallGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Exhibition wall">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {EXHIBITS.map((e) => (
          <figure key={e.seed} className="group m-0">
            <div className="rounded-[4px] border border-border bg-card p-2.5 shadow-sm transition-shadow duration-300 group-hover:shadow-md">
              <div className="overflow-hidden rounded-[2px] border border-border/60">
                <img src={img(e.seed, 520, 380)} alt={e.title} draggable={false} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
            </div>
            <figcaption className="mx-auto mt-2 max-w-[85%] rounded-[3px] border border-border bg-card px-3 py-1.5 text-center shadow-sm">
              <span className="block truncate text-[11px] font-semibold italic text-foreground">{e.title}</span>
              <span className="block text-[9px] text-muted-foreground">{e.medium}, {e.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v38 StickyDateGallery - photo journal grouped by month, sticky     */
/* headers inside a scroll frame                                      */
/* ------------------------------------------------------------------ */

const DATE_GROUPS = [
  { label: "November 2026", seeds: ["goat-peak", "goat-forest", "goat-valley", "goat-lake"] },
  { label: "October 2026", seeds: ["goat-coast", "goat-dunes", "goat-cafe"] },
  { label: "September 2026", seeds: ["goat-tokyo", "goat-museum"] },
];

const dateTitle = (seed: string) => PHOTOS.find((ph) => ph.seed === seed)?.title ?? seed;

export function StickyDateGallery() {
  return (
    <section className="w-full max-w-xl select-none" aria-label="Photo journal by month">
      <div className="h-96 overflow-y-auto rounded-md border border-border bg-muted/30 shadow-sm [scrollbar-width:thin]">
        {DATE_GROUPS.map((g) => (
          <div key={g.label}>
            <div className="sticky top-0 z-10 border-b border-border bg-card/95 px-3 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground">{g.label}</span>
            </div>
            <div className="grid grid-cols-2 gap-2 p-2.5 sm:grid-cols-3">
              {g.seeds.map((s) => (
                <figure key={s} className="group m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
                  <img src={img(s, 360, 280)} alt={dateTitle(s)} loading="lazy" draggable={false} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <figcaption className="truncate px-2 py-1 text-[10px] font-medium text-foreground">{dateTitle(s)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* v39 ListingCardsGallery - stay-listing cards; hover cycles each    */
/* card's own photo set, heart to save                                */
/* ------------------------------------------------------------------ */

const LISTINGS = [
  { title: "Cliff cottage, Varkala", price: "3,400", rating: "4.9", seeds: ["goat-coast", "goat-cafe", "goat-dunes"] },
  { title: "Pine cabin, Munnar", price: "2,850", rating: "4.8", seeds: ["goat-forest", "goat-valley", "goat-peak"] },
  { title: "Lake house, Kumarakom", price: "4,100", rating: "5.0", seeds: ["goat-lake", "goat-museum", "goat-tokyo"] },
];

export function ListingCardsGallery() {
  const [hover, setHover] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  useEffect(() => {
    LISTINGS.forEach((l) => l.seeds.forEach((s) => { const im = new Image(); im.src = img(s, 440, 300); }));
  }, []);
  useEffect(() => {
    if (hover === null) return;
    const id = setInterval(() => setFrame((f) => f + 1), 900);
    return () => clearInterval(id);
  }, [hover]);
  const toggle = (t: string) =>
    setSaved((s) => {
      const n = new Set(s);
      if (n.has(t)) n.delete(t); else n.add(t);
      return n;
    });
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Stays">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {LISTINGS.map((l, li) => {
          const active = hover === li;
          const seed = l.seeds[active ? frame % l.seeds.length : 0];
          return (
            <figure
              key={l.title}
              className="m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm"
              onMouseEnter={() => { setHover(li); setFrame(1); }}
              onMouseLeave={() => { setHover(null); setFrame(0); }}
              onFocus={() => { setHover(li); setFrame(1); }}
              onBlur={() => { setHover(null); setFrame(0); }}
              tabIndex={0}
            >
              <div className="relative overflow-hidden">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.img
                    key={seed}
                    src={img(seed, 440, 300)}
                    alt={l.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    draggable={false}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </AnimatePresence>
                <button
                  type="button"
                  aria-label={saved.has(l.title) ? `Remove ${l.title} from saved` : `Save ${l.title}`}
                  aria-pressed={saved.has(l.title)}
                  onClick={() => toggle(l.title)}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-transform active:scale-90"
                >
                  <HugeiconsIcon icon={FavouriteIcon} size={13} className={saved.has(l.title) ? "fill-primary text-primary" : ""} />
                </button>
                <span className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
                  {l.seeds.map((s, i) => (
                    <span key={s} className={`h-1 w-1 rounded-full transition-colors ${(active ? frame % l.seeds.length : 0) === i ? "bg-white" : "bg-white/50"}`} />
                  ))}
                </span>
              </div>
              <figcaption className="px-2.5 py-2">
                <span className="flex items-center justify-between gap-2">
                  <span className="min-w-0 truncate text-[11px] font-semibold text-foreground">{l.title}</span>
                  <span className="flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-foreground">
                    <HugeiconsIcon icon={StarIcon} size={10} className="fill-primary text-primary" />
                    {l.rating}
                  </span>
                </span>
                <span className="mt-0.5 block text-[10px] text-muted-foreground">
                  <span className="font-bold tabular-nums text-foreground">₹{l.price}</span> night
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <p className="mt-2 text-center text-[11px] text-muted-foreground">Hover a stay to flip through its photos.</p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* v40 PhotoEssayGallery - editorial column: full-width photos with   */
/* pull quotes and mixed sizes                                        */
/* ------------------------------------------------------------------ */

export function PhotoEssayGallery() {
  return (
    <section className="w-full max-w-xl select-none" aria-label="Photo essay">
      <div className="h-96 space-y-4 overflow-y-auto rounded-md border border-border bg-muted/30 p-3 shadow-sm [scrollbar-width:thin]">
        <p className="px-1 pt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">A week on the coast road</p>
        <figure className="m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
          <img src={img("goat-coast", 640, 360)} alt="North coast" draggable={false} className="aspect-[16/9] w-full object-cover" />
          <figcaption className="px-3 py-2 text-[10px] text-muted-foreground">Day one. The sea stays grey-green until the last hour of light.</figcaption>
        </figure>
        <blockquote className="m-0 border-l-2 border-primary px-3 py-1">
          <p className="text-sm font-medium italic leading-snug text-foreground">The road does not hurry, and after a day, neither do you.</p>
        </blockquote>
        <div className="grid grid-cols-2 gap-3">
          <figure className="m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <img src={img("goat-cafe", 320, 400)} alt="Corner cafe" draggable={false} className="aspect-[4/5] w-full object-cover" />
            <figcaption className="px-2.5 py-1.5 text-[10px] text-muted-foreground">Chai stop, kilometre 40.</figcaption>
          </figure>
          <figure className="m-0 mt-6 overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <img src={img("goat-dunes", 320, 400)} alt="Desert dunes" draggable={false} className="aspect-[4/5] w-full object-cover" />
            <figcaption className="px-2.5 py-1.5 text-[10px] text-muted-foreground">The inland detour nobody mentions.</figcaption>
          </figure>
        </div>
        <figure className="m-0 overflow-hidden rounded-md border border-border bg-card shadow-sm">
          <img src={img("goat-tokyo", 640, 360)} alt="Night district" draggable={false} className="aspect-[16/9] w-full object-cover" />
          <figcaption className="px-3 py-2 text-[10px] text-muted-foreground">Last night. City lights feel louder than the sea ever did.</figcaption>
        </figure>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 41. ContactSheetGallery - film roll frames, click to mark picks     */
/* ------------------------------------------------------------------ */

const FRAME_LABELS = ["01A", "02A", "03A", "04A", "05A", "06A", "07A", "08A", "09A", "10A", "11A", "12A"];

export function ContactSheetGallery() {
  const [picks, setPicks] = useState<Set<number>>(() => new Set([1, 6]));
  const toggle = (i: number) =>
    setPicks((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Contact sheet gallery">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Roll 12 · Portra 400</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">12 frames · click a frame to mark a pick</p>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground" aria-live="polite">
          {picks.size} picked
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {FRAME_LABELS.map((label, i) => {
          const p = PHOTOS[i % PHOTOS.length];
          const picked = picks.has(i);
          return (
            <button
              key={label}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={picked}
              aria-label={`Frame ${label}, ${p.title}${picked ? ", picked" : ""}`}
              className={`group relative overflow-hidden rounded-md border bg-card text-left transition-shadow ${picked ? "border-primary ring-2 ring-primary/60" : "border-border hover:shadow-md"}`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <img
                  src={img(p.seed, 320, 240)}
                  alt={p.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition duration-300 ${picked ? "scale-[1.03]" : "group-hover:scale-[1.02]"}`}
                />
                <span className="absolute left-1 top-1 rounded bg-background/85 px-1 py-px font-mono text-[9px] font-semibold text-foreground">{label}</span>
                {picked && (
                  <span className="absolute right-1 top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-primary-foreground" style={{ height: 18, width: 18 }}>
                    <HugeiconsIcon icon={Tick01Icon} size={11} />
                  </span>
                )}
              </span>
              <span className="block truncate px-1.5 py-1 text-[10px] font-medium text-muted-foreground">{p.title}</span>
            </button>
          );
        })}
      </div>
      {picks.size > 0 && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setPicks(new Set())}
            className="rounded-full border border-border bg-card px-3 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Clear picks
          </button>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 42. LookbookHotspotsGallery - tagged pieces on an editorial photo   */
/* ------------------------------------------------------------------ */

const LOOK_ITEMS = [
  { x: 30, y: 22, item: "Waxed field jacket", price: "\u20B94,200" },
  { x: 62, y: 50, item: "Canvas market tote", price: "\u20B91,850" },
  { x: 42, y: 80, item: "Leather chelsea boots", price: "\u20B95,600" },
];

export function LookbookHotspotsGallery() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="w-full max-w-xl select-none" aria-label="Lookbook with tagged pieces">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Look 03 · Monsoon layers</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{LOOK_ITEMS.length} pieces tagged · hover the dots</p>
        </div>
      </div>
      <figure className="relative mx-auto w-full max-w-md overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <img src={img("goat-coast", 720, 900)} alt="Monsoon layers lookbook" loading="lazy" className="block aspect-[4/5] w-full object-cover" />
        {LOOK_ITEMS.map((it, i) => (
          <span key={it.item} className="absolute" style={{ left: `${it.x}%`, top: `${it.y}%` }}>
            <button
              type="button"
              aria-label={`${it.item}, ${it.price}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive((a) => (a === i ? null : a))}
              onFocus={() => setActive(i)}
              onBlur={() => setActive((a) => (a === i ? null : a))}
              onClick={() => setActive((a) => (a === i ? null : i))}
              className="flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 shadow-sm transition-transform hover:scale-110"
              style={{ position: "absolute" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </button>
            <motion.span
              initial={false}
              animate={active === i ? { opacity: 1, y: 0, x: "-50%" } : { opacity: 0, y: 4, x: "-50%" }}
              transition={SPRING}
              className="pointer-events-none absolute z-10 w-max max-w-[10rem] rounded-md border border-border bg-card px-2.5 py-1.5 text-left shadow-md"
              style={{ bottom: "100%", marginBottom: 8, left: "50%" }}
            >
              <span className="block text-[11px] font-semibold text-foreground">{it.item}</span>
              <span className="block text-[10px] font-medium text-muted-foreground">{it.price}</span>
            </motion.span>
          </span>
        ))}
      </figure>
      <p className="mt-2 text-center text-[10px] text-muted-foreground">Shot on the north coast · natural light</p>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 43. RouteStopsGallery - trip stops along a connector line           */
/* ------------------------------------------------------------------ */

const STOPS = [
  { seed: "goat-coast", name: "Fort Kochi", note: "Chinese nets at first light", km: "0 km" },
  { seed: "goat-valley", name: "Munnar", note: "Tea slopes above the clouds", km: "128 km" },
  { seed: "goat-lake", name: "Kumarakom", note: "Canoes on Vembanad", km: "176 km" },
  { seed: "goat-dunes", name: "Varkala", note: "Cliff path at dusk", km: "342 km" },
];

export function RouteStopsGallery() {
  return (
    <section className="w-full max-w-xl select-none" aria-label="Route stops gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Four days down the coast</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STOPS.length} stops · 342 km end to end</p>
      </div>
      <ol className="flex flex-col">
        {STOPS.map((s, i) => (
          <li key={s.name} className="flex gap-3">
            <span className="flex w-8 shrink-0 flex-col items-center">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-bold ${i === 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`}>{i + 1}</span>
              {i < STOPS.length - 1 && <span className="w-px flex-1 border-l border-dashed border-border" style={{ minHeight: 12 }} />}
            </span>
            <figure className={`mb-3 min-w-0 flex-1 overflow-hidden rounded-md border border-border bg-card shadow-sm ${i % 2 === 1 ? "sm:ml-8" : ""}`}>
              <img src={img(s.seed, 640, 300)} alt={s.name} loading="lazy" className="block aspect-[21/9] w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-foreground">{s.name}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{s.note}</span>
                </span>
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold tabular-nums text-muted-foreground">{s.km}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 44. TicketStubGallery - event stubs with photo thumbs               */
/* ------------------------------------------------------------------ */

const STUBS = [
  { seed: "goat-tokyo", route: "BLR > NRT", event: "Design Systems Tokyo", date: "14 Jan", seat: "Row C · 21" },
  { seed: "goat-museum", route: "BLR > BOM", event: "Type Foundry Show", date: "02 Feb", seat: "Gallery pass" },
  { seed: "goat-cafe", route: "BLR > GOI", event: "Slow Food Weekend", date: "21 Feb", seat: "Table 8" },
  { seed: "goat-peak", route: "BLR > IXC", event: "Winter Trail Camp", date: "09 Mar", seat: "Tent 4" },
];

export function TicketStubGallery() {
  return (
    <section className="w-full max-w-xl select-none" aria-label="Ticket stub gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Booked and looking forward</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STUBS.length} stubs for the season</p>
      </div>
      <div className="flex flex-col gap-2.5">
        {STUBS.map((t) => (
          <article key={t.event} className="flex items-stretch overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <img src={img(t.seed, 180, 180)} alt={t.event} loading="lazy" className="w-20 shrink-0 object-cover sm:w-24" />
            <div className="min-w-0 flex-1 border-l border-dashed border-border p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-wide text-primary">{t.route}</span>
                <span className="shrink-0 text-[10px] font-semibold tabular-nums text-muted-foreground">{t.date}</span>
              </div>
              <p className="mt-1 truncate text-xs font-bold text-foreground">{t.event}</p>
              <p className="mt-0.5 text-[10px] text-muted-foreground">{t.seat}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 45. GearChecklistGallery - flat-lay photo with pack checklist       */
/* ------------------------------------------------------------------ */

const GEAR = ["Trail shoes", "Rain shell", "Water filter", "Headlamp", "First-aid roll", "Dry socks x2", "Map printout", "Snack bars"];

export function GearChecklistGallery() {
  const [packed, setPacked] = useState<Set<number>>(() => new Set([0, 3]));
  const toggle = (i: number) =>
    setPacked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  return (
    <section className="w-full max-w-xl select-none" aria-label="Gear checklist gallery">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">Pack for the weekend</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Kudremukh base, two nights</p>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground" aria-live="polite">{packed.size} of {GEAR.length} packed</span>
      </div>
      <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <img src={img("goat-peak", 720, 420)} alt="Gear laid out for the trek" loading="lazy" className="block aspect-[12/7] w-full object-cover" />
      </figure>
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {GEAR.map((g, i) => {
          const on = packed.has(i);
          return (
            <li key={g}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={on}
                className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-2 text-left text-xs transition-colors ${on ? "border-primary/50 bg-primary/5 text-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
              >
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"}`}>
                  {on && <HugeiconsIcon icon={Tick01Icon} size={10} />}
                </span>
                <span className={`min-w-0 truncate font-medium ${on ? "text-muted-foreground line-through" : ""}`}>{g}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 46. FramePickerGallery - pick a frame treatment for a print         */
/* ------------------------------------------------------------------ */

const FRAMES = [
  { name: "Thin black", wrap: "border-[6px] border-foreground bg-card p-0" },
  { name: "Gallery white", wrap: "border border-border bg-card p-4" },
  { name: "Warm mat", wrap: "border border-border bg-accent p-6" },
];

export function FramePickerGallery() {
  const [frame, setFrame] = useState(0);
  return (
    <section className="w-full max-w-xl select-none" aria-label="Frame picker gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Pick a frame</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Alpine lake · 30 x 40 cm print</p>
      </div>
      <figure className="mx-auto w-full max-w-sm">
        <div className={`overflow-hidden rounded-md shadow-sm transition-all ${FRAMES[frame].wrap}`}>
          <img src={img("goat-lake", 560, 700)} alt="Alpine lake print" loading="lazy" className="block aspect-[4/5] w-full object-cover" />
        </div>
      </figure>
      <div className="mt-3 flex justify-center gap-2" role="radiogroup" aria-label="Frame style">
        {FRAMES.map((f, i) => (
          <button
            key={f.name}
            type="button"
            role="radio"
            aria-checked={frame === i}
            onClick={() => setFrame(i)}
            className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors ${frame === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
          >
            {f.name}
          </button>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 47. SeasonSwitcherGallery - one scene, four seasons                 */
/* ------------------------------------------------------------------ */

const SEASONS = [
  { name: "Spring", seed: "goat-valley", note: "Wildflower weeks, streams full" },
  { name: "Monsoon", seed: "goat-forest", note: "Leeches and loud green" },
  { name: "Autumn", seed: "goat-dunes", note: "Clear air, long light" },
  { name: "Winter", seed: "goat-peak", note: "Frost on the tent zip" },
];

export function SeasonSwitcherGallery() {
  const [season, setSeason] = useState(0);
  useEffect(() => {
    SEASONS.forEach((s) => { const im = new Image(); im.src = img(s.seed, 900, 560); });
  }, []);
  const cur = SEASONS[season];
  return (
    <section className="w-full max-w-xl select-none" aria-label="Season switcher gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">The same trail, four ways</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Pick a season to swap the scene</p>
      </div>
      <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="relative aspect-[8/5] w-full overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={cur.seed}
              src={img(cur.seed, 900, 560)}
              alt={`${cur.name} on the trail`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={SPRING}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
        </div>
        <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
          <span className="text-xs font-semibold text-foreground">{cur.name}</span>
          <span className="truncate text-[10px] text-muted-foreground">{cur.note}</span>
        </figcaption>
      </figure>
      <div className="mt-3 grid grid-cols-4 gap-2" role="radiogroup" aria-label="Season">
        {SEASONS.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="radio"
            aria-checked={season === i}
            onClick={() => setSeason(i)}
            className={`rounded-md border px-2 py-1.5 text-[11px] font-semibold transition-colors ${season === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 48. PostcardFlipGallery - flip a postcard to read the back          */
/* ------------------------------------------------------------------ */

const POSTCARDS = [
  { seed: "goat-coast", from: "Varkala", msg: "The cliff path at dusk is all salt and jasmine. Wish you were here.", day: "Day 2" },
  { seed: "goat-tokyo", from: "Tokyo", msg: "Found a six-seat ramen bar down an alley. No menu, no regrets.", day: "Day 5" },
  { seed: "goat-museum", from: "Hampi", msg: "Stones older than most countries. The light at 5 PM is unreal.", day: "Day 1" },
  { seed: "goat-cafe", from: "Kochi", msg: "Filter coffee twice a day, minimum. The ferry rides are free therapy.", day: "Day 7" },
];

function Postcard({ card }: { card: (typeof POSTCARDS)[number] }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`Postcard from ${card.from}, tap to ${flipped ? "see the photo" : "read the message"}`}
      className="w-full text-left"
      style={{ perspective: 900 }}
    >
      <motion.span
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={SPRING}
        className="relative block aspect-[8/5] w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <span className="absolute inset-0 overflow-hidden rounded-md border border-border bg-card shadow-sm" style={{ backfaceVisibility: "hidden" }}>
          <img src={img(card.seed, 480, 300)} alt={`Postcard from ${card.from}`} loading="lazy" className="h-full w-full object-cover" />
          <span className="absolute left-2 top-2 rounded bg-background/85 px-1.5 py-px text-[10px] font-bold text-foreground">{card.from}</span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-between rounded-md border border-border bg-card p-3 shadow-sm" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <span className="text-[11px] italic leading-relaxed text-foreground">&ldquo;{card.msg}&rdquo;</span>
          <span className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{card.day}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-sm border border-border bg-muted text-[8px] font-bold text-muted-foreground">IN</span>
          </span>
        </span>
      </motion.span>
    </button>
  );
}

export function PostcardFlipGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Postcard flip gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Postcards home</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Tap a card to read the back</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {POSTCARDS.map((c) => <Postcard key={c.from} card={c} />)}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 49. GrowthScrubGallery - scrub through a plant's weeks              */
/* ------------------------------------------------------------------ */

const STAGES = [
  { seed: "goat-forest", week: "Week 1", note: "Cotyledons open, 2 cm tall" },
  { seed: "goat-valley", week: "Week 3", note: "First true leaves, moved to sun" },
  { seed: "goat-coast", week: "Week 5", note: "Staked after a windy night" },
  { seed: "goat-lake", week: "Week 8", note: "Buds forming on the main stem" },
  { seed: "goat-dunes", week: "Week 11", note: "First flower opened Tuesday" },
];

export function GrowthScrubGallery() {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    /* SVG stages render instantly, no preload needed */
  }, []);
  const cur = STAGES[stage];
  return (
    <section className="w-full max-w-xl select-none" aria-label="Growth scrub gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Tomato, from seed</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">Drag the slider through {STAGES.length} weeks</p>
      </div>
      <figure className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
        <div className="relative aspect-[8/5] w-full overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={cur.week}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={SOFT}
            >
              <GrowthArt stage={stage} />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
          <span className="text-xs font-semibold text-foreground">{cur.week}</span>
          <span className="truncate text-[10px] text-muted-foreground">{cur.note}</span>
        </figcaption>
        <div className="px-3 pb-3">
          <input
            type="range"
            min={0}
            max={STAGES.length - 1}
            step={1}
            value={stage}
            onChange={(e) => setStage(Number(e.target.value))}
            aria-label="Growth week"
            className="w-full accent-[hsl(var(--primary))]"
          />
          <div className="mt-1 flex justify-between text-[9px] tabular-nums text-muted-foreground">
            <span>W1</span><span>W3</span><span>W5</span><span>W8</span><span>W11</span>
          </div>
        </div>
      </figure>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 50. HerbariumGallery - pressed-specimen cards                       */
/* ------------------------------------------------------------------ */

const SPECIMENS = [
  { seed: "goat-dunes", common: "Flame of the forest", latin: "Butea monosperma", where: "Bandipur", when: "Feb 2026" },
  { seed: "goat-forest", common: "Wild turmeric", latin: "Curcuma aromatica", where: "Agumbe", when: "Jul 2025" },
  { seed: "goat-valley", common: "Touch-me-not", latin: "Mimosa pudica", where: "Coorg", when: "Oct 2025" },
  { seed: "goat-lake", common: "Water lily", latin: "Nymphaea nouchali", where: "Kumarakom", when: "Aug 2026" },
];

export function HerbariumGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Herbarium gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Field notebook</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{SPECIMENS.length} specimens pressed and labeled</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SPECIMENS.map((s, i) => (
          <figure key={s.latin} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <HerbariumArt kind={i} />
            <figcaption className="border-t border-dashed border-border px-3 py-2.5">
              <span className="block text-xs font-bold text-foreground">{s.common}</span>
              <span className="mt-0.5 block font-mono text-[10px] italic text-primary">{s.latin}</span>
              <span className="mt-1 block text-[10px] text-muted-foreground">{s.where} · {s.when}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 51. StampAlbumGallery - album rows of stamp cards                   */
/* ------------------------------------------------------------------ */

const STAMPS = [
  { seed: "goat-peak", country: "India", year: "1987", name: "Himalayan monal" },
  { seed: "goat-coast", country: "India", year: "1993", name: "Mangrove coast" },
  { seed: "goat-tokyo", country: "Japan", year: "1974", name: "Night train" },
  { seed: "goat-museum", country: "India", year: "1981", name: "Hampi chariot" },
  { seed: "goat-lake", country: "Bhutan", year: "1998", name: "Mountain lake" },
  { seed: "goat-cafe", country: "Portugal", year: "1979", name: "Lisbon cafe" },
];

export function StampAlbumGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Stamp album gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Album 2, page 14</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STAMPS.length} stamps · travel series</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {STAMPS.map((s, i) => (
          <figure key={s.name} className="group rounded-md border border-border bg-card p-2 shadow-sm transition-shadow hover:shadow-md">
            <span className="block overflow-hidden rounded-sm" style={{ padding: 6, border: "1px dashed hsl(var(--border))", background: "var(--background)" }}>
              <span className="block transition-transform duration-300 group-hover:scale-[1.03]"><StampArt kind={i} /></span>
            </span>
            <figcaption className="px-1 pt-1.5">
              <span className="block truncate text-[11px] font-semibold text-foreground">{s.name}</span>
              <span className="block text-[10px] text-muted-foreground">{s.country} · {s.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 52. PlantShelfGallery - houseplants with watering state             */
/* ------------------------------------------------------------------ */

type Plant = { seed: string; name: string; latin: string; light: string; every: number };

const PLANTS: Plant[] = [
  { seed: "goat-forest", name: "Money plant", latin: "Epipremnum aureum", light: "Indirect", every: 4 },
  { seed: "goat-valley", name: "Snake plant", latin: "Sansevieria", light: "Low", every: 12 },
  { seed: "goat-cafe", name: "Areca palm", latin: "Dypsis lutescens", light: "Bright", every: 5 },
  { seed: "goat-lake", name: "Peace lily", latin: "Spathiphyllum", light: "Shade", every: 3 },
];

export function PlantShelfGallery() {
  const [watered, setWatered] = useState<Set<number>>(() => new Set());
  const water = (i: number) =>
    setWatered((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Plant shelf gallery">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-foreground">The shelf by the window</h3>
          <p className="mt-0.5 text-[11px] text-muted-foreground">Tap water when you have watered one</p>
        </div>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-semibold tabular-nums text-foreground" aria-live="polite">{watered.size} of {PLANTS.length} watered</span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PLANTS.map((p, i) => {
          const done = watered.has(i);
          return (
            <figure key={p.name} className={`overflow-hidden rounded-md border bg-card shadow-sm transition-colors ${done ? "border-primary/50" : "border-border"}`}>
              <PlantArt kind={i} />
              <figcaption className="flex items-center gap-2 px-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-foreground">{p.name}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{p.light} light · every {p.every} days</span>
                </span>
                <button
                  type="button"
                  onClick={() => water(i)}
                  aria-pressed={done}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-colors ${done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
                >
                  {done ? "Watered" : "Water"}
                </button>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 53. MatchboxLabelsGallery - retro matchbox label collection         */
/* ------------------------------------------------------------------ */

const MATCHBOXES = [
  { seed: "goat-peak", brand: "Hilltop", year: "1962", where: "Sivakasi" },
  { seed: "goat-dunes", brand: "Camel Brand", year: "1971", where: "Kovilpatti" },
  { seed: "goat-lake", brand: "Three Boats", year: "1958", where: "Sivakasi" },
  { seed: "goat-forest", brand: "Evergreen", year: "1976", where: "Virudhunagar" },
  { seed: "goat-coast", brand: "Lighthouse", year: "1969", where: "Kovilpatti" },
  { seed: "goat-valley", brand: "Green Valley", year: "1983", where: "Sivakasi" },
];

export function MatchboxLabelsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Matchbox label gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Matchbox labels</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MATCHBOXES.length} labels, mostly Sivakasi presses</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MATCHBOXES.map((m, i) => (
          <figure key={m.brand} className="group rounded-md border border-border bg-card p-2 shadow-sm transition-shadow hover:shadow-md">
            <span className="block overflow-hidden rounded-sm border border-border bg-background">
              <span className="block transition-transform duration-300 group-hover:scale-[1.03]"><LabelArt kind={i} brand={m.brand} /></span>
            </span>
            <figcaption className="px-1 pt-1.5">
              <span className="block truncate text-[11px] font-semibold text-foreground">{m.brand}</span>
              <span className="block text-[10px] text-muted-foreground">{m.where} · {m.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 54. HandloomWeavesGallery - regional weaves with loom badges        */
/* ------------------------------------------------------------------ */

type Weave = { seed: string; name: string; state: string; motif: string; loom: string };

const WEAVES: Weave[] = [
  { seed: "goat-cafe", name: "Ilkal", state: "Karnataka", motif: "Tope teni border", loom: "Pit loom" },
  { seed: "goat-tokyo", name: "Pochampally", state: "Telangana", motif: "Ikat grid", loom: "Frame loom" },
  { seed: "goat-museum", name: "Kanchipuram", state: "Tamil Nadu", motif: "Temple border", loom: "Pit loom" },
  { seed: "goat-coast", name: "Mundum neriyathum", state: "Kerala", motif: "Kara stripe", loom: "Handloom" },
  { seed: "goat-dunes", name: "Bandhani", state: "Gujarat", motif: "Tie-dye dots", loom: "Tie-dye" },
  { seed: "goat-forest", name: "Mekhela chador", state: "Assam", motif: "Buti florals", loom: "Throw shuttle" },
];

export function HandloomWeavesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Handloom weaves gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Weaves of the handloom map</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{WEAVES.length} traditions, one per region</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {WEAVES.map((w, i) => (
          <figure key={w.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <WeaveArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{w.name}</span>
                <span className="shrink-0 text-[10px] text-muted-foreground">{w.state}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{w.motif}</span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{w.loom}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}



/* ------------------------------------------------------------------ */
/* SVG subject art for captioned entries (theme tokens are HSL         */
/* channels, so always wrap var() in hsl())                            */
/* ------------------------------------------------------------------ */

const ART_STROKE = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const P = "hsl(var(--primary))";
const F = "hsl(var(--foreground))";
const M = "hsl(var(--muted))";
const MF = "hsl(var(--muted-foreground))";

function StampArt({ kind }: { kind: number }) {
  const frame = <rect x="6" y="6" width="348" height="268" rx="4" {...ART_STROKE} stroke={F} strokeOpacity="0.25" strokeWidth="2" />;
  const bg = <rect width="360" height="280" fill={M} fillOpacity="0.5" />;
  switch (kind % 6) {
    case 0: /* Himalayan monal */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M0 220 L90 120 L150 190 L220 100 L300 200 L360 150 L360 280 L0 280 Z" fill={P} fillOpacity="0.15" />
        <path d="M0 220 L90 120 L150 190 L220 100 L300 200 L360 150" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <path d="M150 190 Q145 170 162 165 Q178 161 182 175 Q185 188 172 192 Q158 196 150 190 Z" fill={F} fillOpacity="0.8" />
        <circle cx="180" cy="163" r="7" fill={F} fillOpacity="0.8" />
        <path d="M186 162 L196 164 L186 167 Z" fill={P} />
        <path d="M150 186 Q138 190 132 182" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="4" />
      </svg>);
    case 1: /* Mangrove coast */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <circle cx="280" cy="70" r="26" fill={P} fillOpacity="0.35" />
        {[150, 185, 220].map((y) => (<path key={y} d={`M20 ${y} Q70 ${y - 14} 120 ${y} T220 ${y} T320 ${y} T420 ${y}`} {...ART_STROKE} stroke={P} strokeWidth="3" strokeOpacity={y === 185 ? 1 : 0.5} />))}
        <path d="M80 150 Q84 120 70 105 M80 150 Q80 118 95 100 M80 150 Q76 125 60 118 M80 150 L80 158" {...ART_STROKE} stroke={F} strokeOpacity="0.7" strokeWidth="3" />
        <ellipse cx="80" cy="96" rx="26" ry="12" fill={F} fillOpacity="0.2" />
      </svg>);
    case 2: /* Night train */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <circle cx="60" cy="60" r="20" fill={F} fillOpacity="0.25" />
        <rect x="70" y="130" width="220" height="60" rx="10" fill={P} fillOpacity="0.85" />
        {[92, 122, 152, 184, 216].map((x) => (<rect key={x} x={x} y="144" width="20" height="18" rx="3" fill={M} />))}
        <circle cx="110" cy="196" r="10" fill={F} /><circle cx="250" cy="196" r="10" fill={F} />
        <line x1="20" y1="212" x2="340" y2="212" {...ART_STROKE} stroke={F} strokeOpacity="0.4" strokeWidth="3" />
      </svg>);
    case 3: /* Hampi chariot */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M150 200 L150 130 Q180 95 210 130 L210 200" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M180 96 L180 76 M168 84 L192 84" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <circle cx="150" cy="216" r="18" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <circle cx="210" cy="216" r="18" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M120 200 L240 200" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <circle cx="180" cy="150" r="10" fill={P} fillOpacity="0.4" />
      </svg>);
    case 4: /* Mountain lake */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <path d="M40 170 L120 80 L170 140 L230 60 L320 170" {...ART_STROKE} stroke={F} strokeOpacity="0.7" strokeWidth="3.5" />
        <path d="M212 76 L230 60 L246 78" {...ART_STROKE} stroke={M} strokeWidth="3.5" />
        <ellipse cx="180" cy="210" rx="120" ry="34" fill={P} fillOpacity="0.25" />
        <path d="M80 210 Q130 200 180 210 T280 210" {...ART_STROKE} stroke={P} strokeWidth="3" />
      </svg>);
    default: /* Lisbon cafe */
      return (<svg viewBox="0 0 360 280" className="block aspect-[9/7] w-full" aria-hidden="true">{bg}{frame}
        <rect x="120" y="120" width="80" height="70" rx="8" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M200 135 Q228 138 224 158 Q220 176 200 172" {...ART_STROKE} stroke={F} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M140 100 Q146 88 140 78 M160 102 Q166 90 160 80 M180 100 Q186 88 180 78" {...ART_STROKE} stroke={P} strokeWidth="3" />
        <line x1="90" y1="205" x2="270" y2="205" {...ART_STROKE} stroke={F} strokeOpacity="0.4" strokeWidth="3" />
        <ellipse cx="160" cy="132" rx="26" ry="6" fill={P} fillOpacity="0.3" />
      </svg>);
  }
}

function PlantArt({ kind }: { kind: number }) {
  const pot = <path d="M200 235 L260 235 L252 262 L208 262 Z" fill={P} fillOpacity="0.8" />;
  switch (kind % 4) {
    case 0: /* money plant - trailing vine */
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        <path d="M230 235 Q225 180 200 150 Q170 115 185 75" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[[208, 168, -30], [188, 128, 20], [196, 92, -20], [180, 66, 15]].map(([x, y, r], i) => (
          <path key={i} d={`M${x} ${y} q-16 -18 2 -30 q20 10 8 30 q-6 6 -10 0 Z`} fill={P} fillOpacity={0.45 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        <path d="M230 235 Q240 190 262 168 Q285 148 300 120" {...ART_STROKE} stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />
        {[[258, 176, -15], [282, 148, 25], [298, 118, -25]].map(([x, y, r], i) => (
          <path key={i} d={`M${x} ${y} q-14 -16 2 -27 q18 9 7 27 q-5 5 -9 0 Z`} fill={P} fillOpacity={0.5 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        {pot}
      </svg>);
    case 1: /* snake plant - sword leaves */
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        {[[205, -8, 190], [228, 0, 215], [252, 6, 175], [272, 12, 140]].map(([x, bend, h], i) => (
          <path key={i} d={`M${x} 240 Q${x + bend} ${240 - h / 2} ${x + bend * 1.4} ${240 - h} Q${x + bend * 1.4 + 12} ${240 - h / 2} ${x + 14} 240 Z`} fill={P} fillOpacity={0.35 + i * 0.14} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        ))}
        {pot}
      </svg>);
    case 2: /* areca palm - arching fronds */
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        {[-70, -35, 0, 38, 72].map((a, i) => (
          <g key={a} transform={`rotate(${a} 230 235)`}>
            <path d="M230 235 Q230 150 230 95" {...ART_STROKE} stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
            {[...Array(6)].map((_, j) => (
              <path key={j} d={`M230 ${215 - j * 20} q-18 -4 -26 -16 M230 ${215 - j * 20} q18 -4 26 -16`} {...ART_STROKE} stroke={P} strokeWidth="3" strokeOpacity={0.45 + i * 0.1} />
            ))}
          </g>
        ))}
        {pot}
      </svg>);
    default: /* peace lily - leaves + spathe */
      return (<svg viewBox="0 0 480 260" className="block aspect-[16/9] w-full" aria-hidden="true"><rect width="480" height="260" fill={M} fillOpacity="0.5" />
        <path d="M230 240 Q190 190 200 130 Q232 165 236 240" fill={P} fillOpacity="0.4" />
        <path d="M230 240 Q270 195 262 138 Q232 170 226 240" fill={P} fillOpacity="0.55" />
        <path d="M230 240 Q228 170 250 108" {...ART_STROKE} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M250 108 Q268 92 262 70 Q242 78 244 100 Q246 110 250 108 Z" fill="hsl(var(--card))" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M252 100 q4 10 0 18" {...ART_STROKE} stroke={P} strokeWidth="2.5" />
        {pot}
      </svg>);
  }
}

function LabelArt({ kind, brand }: { kind: number; brand: string }) {
  const accents = [P, F, P, F, P, F];
  const acc = accents[kind % 6];
  const patterns = [
    <g key="p0"><circle cx="180" cy="120" r="46" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /><circle cx="180" cy="120" r="34" {...ART_STROKE} stroke={acc} strokeOpacity="0.4" strokeWidth="2" /></g>,
    <g key="p1">{[0, 45, 90, 135].map((a) => (<line key={a} x1="180" y1="76" x2="180" y2="164" {...ART_STROKE} stroke={acc} strokeOpacity="0.55" strokeWidth="2.5" transform={`rotate(${a} 180 120)`} />))}</g>,
    <g key="p2"><path d="M134 120 L180 76 L226 120 L180 164 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /><path d="M152 120 L180 94 L208 120 L180 146 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.4" strokeWidth="2" /></g>,
    <g key="p3"><path d="M140 96 Q180 140 220 96 M140 144 Q180 100 220 144" {...ART_STROKE} stroke={acc} strokeOpacity="0.6" strokeWidth="3" /></g>,
    <g key="p4">{[100, 120, 140].map((y, i) => (<path key={y} d={`M132 ${y} h96`} {...ART_STROKE} stroke={acc} strokeOpacity={0.35 + i * 0.2} strokeWidth="3" />))}</g>,
    <g key="p5"><path d="M180 78 L196 108 L228 112 L204 134 L210 166 L180 150 L150 166 L156 134 L132 112 L164 108 Z" {...ART_STROKE} stroke={acc} strokeOpacity="0.7" strokeWidth="3" /></g>,
  ];
  return (
    <svg viewBox="0 0 360 300" className="block aspect-[6/5] w-full" aria-hidden="true">
      <rect width="360" height="300" fill={M} fillOpacity="0.5" />
      <rect x="24" y="24" width="312" height="252" rx="8" {...ART_STROKE} stroke={acc} strokeOpacity="0.8" strokeWidth="4" />
      <rect x="38" y="38" width="284" height="224" rx="5" {...ART_STROKE} stroke={acc} strokeOpacity="0.35" strokeWidth="2" />
      {patterns[kind % 6]}
      <text x="180" y="128" textAnchor="middle" fontSize="40" fontWeight="700" fill={acc} fillOpacity="0.9" fontFamily="Georgia, serif">{brand.charAt(0)}</text>
      <text x="180" y="228" textAnchor="middle" fontSize="17" letterSpacing="3" fill={MF} fontFamily="Georgia, serif">{brand.toUpperCase()}</text>
      <path d="M110 242 h140" {...ART_STROKE} stroke={MF} strokeOpacity="0.5" strokeWidth="2" />
    </svg>
  );
}

function WeaveArt({ kind }: { kind: number }) {
  switch (kind % 6) {
    case 0: /* Ilkal - bold border stripes */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.18" />
        {[0, 1, 2].map((i) => (<rect key={i} x={0} y={18 + i * 14} width="480" height={i === 1 ? 8 : 4} fill={F} fillOpacity={0.5 - i * 0.12} />))}
        {[0, 1, 2].map((i) => (<rect key={i} x={0} y={222 - i * 14 - (i === 1 ? 8 : 4)} width="480" height={i === 1 ? 8 : 4} fill={F} fillOpacity={0.5 - i * 0.12} />))}
      </svg>);
    case 1: /* Pochampally - ikat diamonds */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={M} fillOpacity="0.5" />
        {[...Array(4)].map((_, r) => [...Array(8)].map((_, c) => (
          <path key={`${r}-${c}`} d={`M${60 * c + 30} ${60 * r + 14} l18 16 l-18 16 l-18 -16 Z`} {...ART_STROKE} stroke={(r + c) % 2 ? P : F} strokeOpacity="0.6" strokeWidth="2.5" />
        )))}
      </svg>);
    case 2: /* Kanchipuram - temple zigzag border */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.22" />
        <path d="M0 200 L480 200" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[...Array(12)].map((_, i) => (<path key={i} d={`M${40 * i} 200 l14 -26 l14 26`} {...ART_STROKE} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />))}
        {[...Array(12)].map((_, i) => (<circle key={i} cx={40 * i + 14} cy={168} r="3" fill={M} />))}
      </svg>);
    case 3: /* Mundum neriyathum - kara stripe */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill="hsl(var(--card))" />
        <rect x="330" y="0" width="60" height="240" fill={P} fillOpacity="0.75" />
        <rect x="398" y="0" width="10" height="240" fill={F} fillOpacity="0.4" />
        <rect x="318" y="0" width="6" height="240" fill={F} fillOpacity="0.3" />
      </svg>);
    case 4: /* Bandhani - tie-dye dots */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={P} fillOpacity="0.28" />
        {[...Array(5)].map((_, r) => [...Array(10)].map((_, c) => (
          <g key={`${r}-${c}`}><circle cx={48 * c + (r % 2 ? 24 : 0) + 24} cy={48 * r + 24} r="9" fill="hsl(var(--card))" fillOpacity="0.85" /><circle cx={48 * c + (r % 2 ? 24 : 0) + 24} cy={48 * r + 24} r="3.5" fill={F} fillOpacity="0.5" /></g>
        )))}
      </svg>);
    default: /* Mekhela - buti florals */
      return (<svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true"><rect width="480" height="240" fill={M} fillOpacity="0.5" />
        {[...Array(3)].map((_, r) => [...Array(6)].map((_, c) => (
          <g key={`${r}-${c}`} transform={`translate(${80 * c + 40} ${80 * r + 40})`}>
            {[0, 90, 180, 270].map((a) => (<ellipse key={a} cx="0" cy="-9" rx="4" ry="9" {...ART_STROKE} stroke={P} strokeWidth="2" strokeOpacity="0.7" transform={`rotate(${a})`} />))}
            <circle r="3" fill={F} fillOpacity="0.6" />
          </g>
        )))}
        <rect x="0" y="210" width="480" height="10" fill={P} fillOpacity="0.5" />
      </svg>);
  }
}

function GrowthArt({ stage }: { stage: number }) {
  const s = Math.min(Math.max(stage, 0), 4);
  const leaf = (x: number, y: number, r: number, o: number, key: string) => (
    <path key={key} d={`M${x} ${y} q-24 -24 3 -40 q28 14 11 40 q-9 8 -14 0 Z`} fill={P} fillOpacity={o} transform={`rotate(${r} ${x} ${y})`} />
  );
  return (
    <svg viewBox="0 0 900 560" className="block aspect-[8/5] w-full" aria-hidden="true">
      <rect width="900" height="560" fill={M} fillOpacity="0.5" />
      <path d="M60 470 Q450 440 840 470 L840 560 L60 560 Z" fill={F} fillOpacity="0.15" />
      <line x1="60" y1="468" x2="840" y2="468" {...ART_STROKE} stroke={F} strokeOpacity="0.35" strokeWidth="4" />
      {s === 0 && (<g><path d="M450 468 Q448 440 450 425" {...ART_STROKE} stroke={P} strokeWidth="5" /><path d="M450 428 q-26 -4 -34 -22 q26 -2 34 22 Z" fill={P} fillOpacity="0.6" /><path d="M450 428 q26 -4 34 -22 q-26 -2 -34 22 Z" fill={P} fillOpacity="0.75" /></g>)}
      {s === 1 && (<g><path d="M450 468 Q446 410 450 380" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(418, 420, -25, 0.5, "a")}{leaf(482, 410, 25, 0.6, "b")}{leaf(424, 372, -20, 0.7, "c")}{leaf(478, 362, 20, 0.8, "d")}</g>)}
      {s === 2 && (<g><line x1="505" y1="250" x2="505" y2="470" {...ART_STROKE} stroke={MF} strokeWidth="6" /><path d="M450 468 Q446 380 452 320" {...ART_STROKE} stroke={P} strokeWidth="5" /><path d="M452 330 Q500 322 505 300" {...ART_STROKE} stroke={MF} strokeOpacity="0.7" strokeWidth="3" />{leaf(418, 430, -25, 0.45, "a")}{leaf(484, 415, 25, 0.55, "b")}{leaf(420, 370, -20, 0.65, "c")}{leaf(486, 355, 20, 0.75, "d")}{leaf(452, 316, -5, 0.85, "e")}</g>)}
      {s === 3 && (<g><path d="M450 468 Q446 370 452 300" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(416, 428, -25, 0.5, "a")}{leaf(486, 412, 25, 0.6, "b")}{leaf(418, 364, -20, 0.7, "c")}{leaf(488, 348, 20, 0.8, "d")}<circle cx="452" cy="290" r="12" fill={P} fillOpacity="0.55" /><circle cx="430" cy="312" r="9" fill={P} fillOpacity="0.4" /><circle cx="474" cy="310" r="9" fill={P} fillOpacity="0.45" /></g>)}
      {s >= 4 && (<g><path d="M450 468 Q446 370 452 300" {...ART_STROKE} stroke={P} strokeWidth="5" />{leaf(416, 428, -25, 0.5, "a")}{leaf(486, 412, 25, 0.6, "b")}{leaf(418, 364, -20, 0.7, "c")}{leaf(488, 348, 20, 0.8, "d")}<g transform="translate(452 278)">{[0, 72, 144, 216, 288].map((a) => (<ellipse key={a} cx="0" cy="-20" rx="11" ry="20" fill={P} fillOpacity="0.65" transform={`rotate(${a})`} />))}<circle r="10" fill={F} fillOpacity="0.7" /></g></g>)}
    </svg>
  );
}

function HerbariumArt({ kind }: { kind: number }) {
  switch (kind % 4) {
    case 0: /* flame of the forest - branch + bold flower */
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M150 300 Q200 210 260 130 Q290 90 320 60" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        {[[215, 195, -35], [255, 140, -25], [285, 100, -15]].map(([x, y, r], i) => (<path key={i} d={`M${x} ${y} q-8 -30 18 -38 q16 26 -8 40 Z`} fill={P} fillOpacity={0.5 + i * 0.12} transform={`rotate(${r} ${x} ${y})`} />))}
        {[[185, 245], [240, 165], [300, 82]].map(([x, y], i) => (<path key={i} d={`M${x} ${y} q-30 -12 -42 6 q24 18 42 -6 Z`} fill={F} fillOpacity="0.35" />))}
        <line x1="120" y1="310" x2="350" y2="310" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    case 1: /* wild turmeric - broad ribbed leaves */
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M230 310 Q225 250 235 195" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        <path d="M235 195 Q180 160 175 95 Q235 105 245 190 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M238 195 Q295 165 300 100 Q240 108 232 190 Z" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M235 190 Q228 140 210 108 M238 190 Q248 140 268 110" {...ART_STROKE} stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <line x1="150" y1="315" x2="360" y2="315" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    case 2: /* touch-me-not - paired leaflets */
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M140 305 Q230 240 330 180 Q380 148 420 120" {...ART_STROKE} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        {[...Array(6)].map((_, i) => { const x = 200 + i * 38; const y = 268 - i * 27; return (
          <g key={i}>
            <ellipse cx={x - 12} cy={y - 10} rx="13" ry="6" fill={P} fillOpacity="0.5" transform={`rotate(-40 ${x - 12} ${y - 10})`} />
            <ellipse cx={x + 12} cy={y + 4} rx="13" ry="6" fill={P} fillOpacity="0.6" transform={`rotate(-40 ${x + 12} ${y + 4})`} />
          </g> ); })}
        <circle cx="428" cy="112" r="12" fill={P} fillOpacity="0.4" />
        <line x1="110" y1="312" x2="440" y2="312" {...ART_STROKE} stroke={MF} strokeOpacity="0.4" strokeWidth="2" />
      </svg>);
    default: /* water lily - pad + bloom */
      return (<svg viewBox="0 0 520 340" className="block aspect-[3/2] w-full" aria-hidden="true"><rect width="520" height="340" fill={M} fillOpacity="0.45" />
        <path d="M110 260 Q260 300 410 258" {...ART_STROKE} stroke={P} strokeOpacity="0.4" strokeWidth="3" />
        <path d="M150 250 Q190 205 260 210 Q262 250 220 262 Q170 268 150 250 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
        <g transform="translate(330 190)">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (<ellipse key={a} cx="0" cy="-16" rx="7" ry="17" fill={P} fillOpacity="0.6" transform={`rotate(${a})`} />))}<circle r="8" fill={F} fillOpacity="0.65" /></g>
        <path d="M330 208 Q326 235 318 250" {...ART_STROKE} stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />
      </svg>);
  }
}

/* ------------------------------------------------------------------ */
/* 55. BirdingLogGallery - birding log entries with SVG bird art       */
/* ------------------------------------------------------------------ */

function BirdArt({ variant }: { variant: number }) {
  const tones = ["text-primary", "text-foreground/70", "text-primary/80", "text-foreground/60", "text-primary", "text-foreground/70"];
  const tone = tones[variant % tones.length];
  return (
    <svg viewBox="0 0 80 80" className={`h-20 w-20 ${tone}`} aria-hidden="true">
      <rect width="80" height="80" rx="6" style={{ fill: "hsl(var(--muted))" }} />
      <line x1="14" y1="62" x2="66" y2="62" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 52 Q22 38 36 32 Q50 27 56 38 Q60 48 50 54 Q36 60 26 52 Z" fill="currentColor" fillOpacity="0.85" />
      <circle cx="54" cy="30" r="7.5" fill="currentColor" fillOpacity="0.85" />
      <path d="M60 29 L70 31 L60 34 Z" fillOpacity="0.7" style={{ fill: "hsl(var(--accent-foreground))" }} />
      <circle cx="56.5" cy="28.5" r="1.2" style={{ fill: "hsl(var(--muted))" }} />
      <path d="M34 40 Q42 36 48 42" strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ stroke: "hsl(var(--muted))" }} />
      <path d="M26 50 Q16 52 12 46" stroke="currentColor" strokeOpacity="0.6" strokeWidth="3" fill="none" strokeLinecap="round" />
      <line x1="40" y1="56" x2="40" y2="62" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="46" y1="55" x2="47" y2="62" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const BIRDS = [
  { name: "Purple heron", latin: "Ardea purpurea", where: "Ranganathittu", when: "Nov 2026" },
  { name: "Malabar whistling thrush", latin: "Myophonus horsfieldii", where: "Agumbe", when: "Oct 2026" },
  { name: "Black-tailed godwit", latin: "Limosa limosa", where: "Pulicat", when: "Sep 2026" },
  { name: "Himalayan monal", latin: "Lophophorus impejanus", where: "Chopta", when: "May 2026" },
  { name: "Indian paradise flycatcher", latin: "Terpsiphone paradisi", where: "Thattekad", when: "Aug 2026" },
  { name: "Demoiselle crane", latin: "Grus virgo", where: "Khichan", when: "Jan 2026" },
];

export function BirdingLogGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Birding log gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Birding log</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BIRDS.length} lifers this year, newest first</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {BIRDS.map((b, i) => (
          <figure key={b.name} className="flex gap-3 rounded-md border border-border bg-card p-2.5 shadow-sm">
            <span className="shrink-0 overflow-hidden rounded-sm"><BirdArt variant={i} /></span>
            <figcaption className="min-w-0 flex-1 py-0.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] italic text-muted-foreground">{b.latin}</span>
              <span className="mt-1.5 block text-[10px] text-muted-foreground">{b.where} · {b.when}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 56. KolamDesignsGallery - kolam patterns, one SVG design per tile   */
/* ------------------------------------------------------------------ */

function KolamArt({ kind }: { kind: number }) {
  const dot = (x: number, y: number, key: string) => (
    <circle key={key} cx={x} cy={y} r="2.2" fillOpacity="0.45" style={{ fill: "hsl(var(--foreground))" }} />
  );
  const stroke = { strokeWidth: 2.4, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const, style: { stroke: "hsl(var(--primary))" } };
  const grid3 = [26, 48, 70].flatMap((y) => [26, 48, 70].map((x) => dot(x, y, `${x}-${y}`)));
  switch (kind % 6) {
    case 0:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          {grid3}
          <path {...stroke} d="M48 12 C74 12 84 30 84 48 C84 66 74 84 48 84 C22 84 12 66 12 48 C12 30 22 12 48 12 Z" />
          <path {...stroke} strokeOpacity="0.55" d="M48 26 C64 26 70 36 70 48 C70 60 64 70 48 70 C32 70 26 60 26 48 C26 36 32 26 48 26 Z" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          {[30, 48, 66].map((y, r) => (
            <path key={y} {...stroke} strokeOpacity={r === 1 ? 1 : 0.55} d={`M10 ${y} Q26 ${y - 11} 42 ${y} T74 ${y} T106 ${y}`} />
          ))}
          {[10, 42, 74].map((x) => dot(x, 30, `t${x}`))}
          {[10, 42, 74].map((x) => dot(x, 66, `b${x}`))}
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          <path {...stroke} d="M48 14 L82 48 L48 82 L14 48 Z" />
          <path {...stroke} strokeOpacity="0.55" d="M48 30 L66 48 L48 66 L30 48 Z" />
          <path {...stroke} strokeOpacity="0.35" d="M48 14 L48 82 M14 48 L82 48" />
          {dot(48, 48, "c")}
          {dot(48, 14, "n")}{dot(82, 48, "e")}{dot(48, 82, "s")}{dot(14, 48, "w")}
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          <path {...stroke} d="M20 76 L20 52 L36 52 L36 36 L52 36 L52 20 L76 20 L76 44 L60 44 L60 60 L44 60 L44 76 Z" />
          <path {...stroke} strokeOpacity="0.5" d="M30 76 L30 58 L44 58 L44 44 L58 44 L58 30 L76 30" />
          {dot(48, 48, "m")}
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <ellipse key={a} {...stroke} cx="48" cy="30" rx="8" ry="17" transform={`rotate(${a} 48 48)`} />
          ))}
          {dot(48, 48, "c")}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden="true">
          <path {...stroke} d="M48 12 L58 38 L86 38 L63 55 L71 82 L48 66 L25 82 L33 55 L10 38 L38 38 Z" />
          <circle cx="48" cy="52" r="8" {...stroke} strokeOpacity="0.55" />
          {dot(48, 52, "c")}
        </svg>
      );
  }
}

type Kolam = { name: string; grid: string; occasion: string; strokes: string };

const KOLAMS: Kolam[] = [
  { name: "Pulli kolam", grid: "9 x 9 dots", occasion: "Daily", strokes: "Single loop" },
  { name: "Kambi kolam", grid: "Free lines", occasion: "Fridays", strokes: "Continuous" },
  { name: "Margazhi kolam", grid: "15 x 15 dots", occasion: "Margazhi", strokes: "Paired loops" },
  { name: "Padi kolam", grid: "Stepped square", occasion: "Pongal", strokes: "Chalk and flour" },
  { name: "Freehand lotus", grid: "No grid", occasion: "Weddings", strokes: "Brush" },
  { name: "Star kolam", grid: "7 point star", occasion: "Karthigai", strokes: "Single loop" },
];

export function KolamDesignsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Kolam designs gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Kolam notebook</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{KOLAMS.length} patterns copied from the doorway book</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {KOLAMS.map((k, i) => (
          <figure key={k.name} className="rounded-md border border-border bg-card p-3 shadow-sm">
            <span className="block aspect-square w-full overflow-hidden rounded-sm border border-border bg-background p-2">
              <KolamArt kind={i} />
            </span>
            <figcaption className="pt-2">
              <span className="block truncate text-[11px] font-semibold text-foreground">{k.name}</span>
              <span className="block text-[10px] text-muted-foreground">{k.grid} · {k.occasion}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 57. FolkGamesGallery - traditional games with board art             */
/* ------------------------------------------------------------------ */

function GameArt({ kind }: { kind: number }) {
  const S = { fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const bg = <rect width="360" height="220" fill={M} fillOpacity="0.5" />;
  switch (kind % 6) {
    case 0: /* pallankuzhi - two rows of pits */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        <rect x="40" y="60" width="280" height="100" rx="14" {...S} stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        {[...Array(7)].map((_, c) => (<g key={c}>
          <circle cx={70 + c * 36.5} cy="88" r="12" {...S} stroke={P} strokeWidth="2.5" strokeOpacity="0.8" />
          <circle cx={70 + c * 36.5} cy="132" r="12" {...S} stroke={P} strokeWidth="2.5" strokeOpacity="0.8" />
          <circle cx={70 + c * 36.5} cy="88" r="3" fill={F} fillOpacity="0.4" />
        </g>))}
      </svg>);
    case 1: /* lagori - stacked stones */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        {[...Array(5)].map((_, i) => (<ellipse key={i} cx="180" cy={170 - i * 22} rx={58 - i * 8} ry="12" fill={P} fillOpacity={0.25 + i * 0.12} stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />))}
        <circle cx="280" cy="60" r="14" {...S} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        <path d="M255 82 Q230 110 205 128" {...S} stroke={F} strokeOpacity="0.35" strokeWidth="2.5" strokeDasharray="5 6" />
      </svg>);
    case 2: /* gilli-danda */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        <line x1="80" y1="170" x2="280" y2="120" {...S} stroke={F} strokeOpacity="0.65" strokeWidth="7" />
        <path d="M150 60 L190 74 L186 82 L146 68 Z" fill={P} fillOpacity="0.8" transform="rotate(18 168 71)" />
        <ellipse cx="180" cy="185" rx="90" ry="10" fill={F} fillOpacity="0.08" />
      </svg>);
    case 3: /* kabaddi - midline and raider */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        <rect x="40" y="30" width="280" height="160" rx="8" {...S} stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
        <line x1="180" y1="30" x2="180" y2="190" {...S} stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="140" cy="110" r="10" fill={P} fillOpacity="0.85" />
        <path d="M150 110 Q175 105 195 112" {...S} stroke={P} strokeWidth="2.5" strokeDasharray="4 5" />
        {[70, 110, 150].map((y) => (<circle key={y} cx="250" cy={y} r="7" fill={F} fillOpacity="0.4" />))}
      </svg>);
    case 4: /* pachisi - cross board */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        <path d="M150 40 h60 v50 h50 v60 h-50 v50 h-60 v-50 h-50 v-60 h50 Z" {...S} stroke={F} strokeOpacity="0.6" strokeWidth="3" fill={P} fillOpacity="0.15" />
        <circle cx="180" cy="130" r="14" {...S} stroke={P} strokeWidth="3" />
        <circle cx="130" cy="70" r="6" fill={P} fillOpacity="0.8" /><circle cx="230" cy="190" r="6" fill={F} fillOpacity="0.55" />
      </svg>);
    default: /* paramapadam - grid, snake, ladder */
      return (<svg viewBox="0 0 360 220" className="block aspect-[18/11] w-full" aria-hidden="true">{bg}
        {[...Array(6)].map((_, i) => (<line key={`h${i}`} x1="90" y1={40 + i * 28} x2="270" y2={40 + i * 28} {...S} stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />))}
        {[...Array(6)].map((_, i) => (<line key={`v${i}`} x1={90 + i * 36} y1="40" x2={90 + i * 36} y2="180" {...S} stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />))}
        <path d="M126 166 Q160 130 198 96 Q214 82 216 60" {...S} stroke={P} strokeWidth="4" />
        <circle cx="216" cy="58" r="6" fill={P} />
        <line x1="120" y1="60" x2="156" y2="140" {...S} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
        <line x1="132" y1="56" x2="168" y2="136" {...S} stroke={F} strokeOpacity="0.6" strokeWidth="3" />
      </svg>);
  }
}

const GAMES = [
  { name: "Pallankuzhi", players: "2 players", region: "Tamil Nadu", kit: "Board and shells" },
  { name: "Lagori", players: "4+ players", region: "Everywhere", kit: "Seven stones, one ball" },
  { name: "Gilli-danda", players: "2+ players", region: "Village fields", kit: "Gilli and danda" },
  { name: "Kabaddi", players: "7 a side", region: "School grounds", kit: "Just a midline" },
  { name: "Pachisi", players: "2 to 4", region: "Courtyards", kit: "Cloth board, cowries" },
  { name: "Paramapadam", players: "2 to 4", region: "Festival nights", kit: "Grid, dice, tokens" },
];

export function FolkGamesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Folk games gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Games before screens</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{GAMES.length} games, all still playable with chalk and stones</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {GAMES.map((g, i) => (
          <figure key={g.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <GameArt kind={i} />
            <figcaption className="flex items-baseline justify-between gap-2 px-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate text-xs font-bold text-foreground">{g.name}</span>
                <span className="block truncate text-[10px] text-muted-foreground">{g.kit}</span>
              </span>
              <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{g.players}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 58. TeaEstatesGallery - estates with terrace art                    */
/* ------------------------------------------------------------------ */

function TerraceArt({ kind }: { kind: number }) {
  const shift = (kind % 3) * 18;
  return (
    <svg viewBox="0 0 480 240" className="block aspect-[2/1] w-full" aria-hidden="true">
      <rect width="480" height="240" fill={M} fillOpacity="0.5" />
      <circle cx={400 - shift} cy="48" r="22" fill={P} fillOpacity="0.3" />
      {[...Array(6)].map((_, r) => (
        <path
          key={r}
          d={`M-10 ${100 + r * 26} Q120 ${88 + r * 26 + ((r + kind) % 2) * 10} 240 ${100 + r * 26} T490 ${98 + r * 26}`}
          fill="none"
          stroke={P}
          strokeOpacity={0.35 + (r % 3) * 0.18}
          strokeWidth={r % 2 ? 6 : 3}
          strokeLinecap="round"
        />
      ))}
      <path d={`M60 ${92 + shift} L60 ${70 + shift} M52 ${80 + shift} L68 ${80 + shift}`} stroke={F} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const ESTATES = [
  { name: "Kanan Devan", region: "Munnar", elev: "1,600 m", flush: "First flush" },
  { name: "Happy Valley", region: "Darjeeling", elev: "2,100 m", flush: "Second flush" },
  { name: "Craigmore", region: "Nilgiris", elev: "1,400 m", flush: "Frost flush" },
  { name: "Wah Tea Estate", region: "Kangra", elev: "1,300 m", flush: "Monsoon flush" },
];

export function TeaEstatesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tea estates gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Tea estates on the list</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{ESTATES.length} estates, one visit a year</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {ESTATES.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <TerraceArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{t.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{t.elev}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-muted px-2 py-0.5 text-[9px] font-semibold text-foreground">{t.region}</span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">{t.flush}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 59. PickleShelfGallery - pickle jars with SVG jar art               */
/* ------------------------------------------------------------------ */

function JarArt({ kind }: { kind: number }) {
  const bands = [
    [0.75, 0.4, 0.2],
    [0.5, 0.75, 0.3],
    [0.65, 0.3, 0.55],
    [0.4, 0.6, 0.75],
    [0.8, 0.55, 0.35],
    [0.55, 0.45, 0.7],
  ][kind % 6];
  const lv = [
    [34, 30, 40],
    [22, 38, 44],
    [40, 26, 38],
    [28, 36, 40],
    [18, 40, 46],
    [36, 34, 34],
  ][kind % 6];
  return (
    <svg viewBox="0 0 200 220" className="block aspect-[10/11] w-full" aria-hidden="true">
      <rect width="200" height="220" fill={M} fillOpacity="0.5" />
      <rect x="74" y="18" width="52" height="16" rx="5" fill={F} fillOpacity="0.5" />
      <path d="M64 40 h72 v130 a20 20 0 0 1 -20 20 h-32 a20 20 0 0 1 -20 -20 Z" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />
      <rect x="66" y={170 - lv[0] - lv[1] - lv[2]} width="68" height={lv[0]} fill={P} fillOpacity={bands[0]} />
      <rect x="66" y={170 - lv[1] - lv[2]} width="68" height={lv[1]} fill={P} fillOpacity={bands[1]} />
      <rect x="66" y={170 - lv[2]} width="68" height={lv[2]} fill={P} fillOpacity={bands[2]} />
      {[...Array(5)].map((_, i) => (<circle key={i} cx={80 + (i * 37) % 44} cy={84 + (i * 29) % 70} r="4" fill={F} fillOpacity="0.35" />))}
      <rect x="78" y="96" width="44" height="24" rx="3" fill={M} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
      <line x1="86" y1="105" x2="114" y2="105" stroke={MF} strokeWidth="2" strokeLinecap="round" />
      <line x1="90" y1="112" x2="110" y2="112" stroke={MF} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
    </svg>
  );
}

const PICKLES = [
  { name: "Avakaya", region: "Andhra", heat: "Fiery", base: "Raw mango, mustard" },
  { name: "Nimbu achar", region: "UP homes", heat: "Mild", base: "Lemon, slow sun" },
  { name: "Karuveppilai", region: "Tamil Nadu", heat: "Medium", base: "Curry leaves, tamarind" },
  { name: "Gajar-shalgam", region: "Punjab", heat: "Medium", base: "Winter carrots, turnip" },
  { name: "Prawn balchao", region: "Goa", heat: "Fiery", base: "Prawns, toddy vinegar" },
  { name: "Kasundi", region: "Bengal", heat: "Sharp", base: "Mustard, green mango" },
];

export function PickleShelfGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pickle shelf gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">The pickle shelf</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{PICKLES.length} jars, oldest at the back</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PICKLES.map((p, i) => (
          <figure key={p.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <JarArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{p.name}</span>
                <span className={`shrink-0 rounded-full px-1.5 py-px text-[9px] font-bold ${p.heat === "Fiery" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}>{p.heat}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{p.region} · {p.base}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 60. CinemaPostersGallery - hand-painted poster motifs               */
/* ------------------------------------------------------------------ */

function PosterArt({ kind }: { kind: number }) {
  const S = { strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (kind % 6) {
    case 0: /* rising sun over sea */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={P} fillOpacity="0.16" />
        <circle cx="120" cy="150" r="52" fill={P} fillOpacity="0.8" />
        <rect x="0" y="150" width="240" height="170" fill={F} fillOpacity="0.12" />
        {[...Array(5)].map((_, i) => (<line key={i} x1="30" y1={180 + i * 24} x2={210 - i * 18} y2={180 + i * 24} stroke={M} strokeWidth="4" {...S} />))}
        {[...Array(8)].map((_, i) => { const a = (Math.PI * (i + 0.5)) / 8; return (<line key={`r${i}`} x1={120 + 66 * Math.cos(a)} y1={150 - 66 * Math.sin(a)} x2={120 + 82 * Math.cos(a)} y2={150 - 82 * Math.sin(a)} stroke={P} strokeWidth="5" {...S} />); })}
      </svg>);
    case 1: /* auto-rickshaw */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={F} fillOpacity="0.08" />
        <path d="M60 120 h120 v70 h-120 Z" fill={P} fillOpacity="0.75" />
        <path d="M60 120 Q120 70 180 120" fill={P} fillOpacity="0.45" />
        <rect x="80" y="132" width="34" height="26" fill={M} />
        <circle cx="85" cy="205" r="18" fill={F} fillOpacity="0.75" /><circle cx="155" cy="205" r="18" fill={F} fillOpacity="0.75" />
        <circle cx="85" cy="205" r="7" fill={M} /><circle cx="155" cy="205" r="7" fill={M} />
        <line x1="40" y1="240" x2="200" y2="240" stroke={F} strokeOpacity="0.4" strokeWidth="3" {...S} strokeDasharray="10 8" />
      </svg>);
    case 2: /* train front */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={P} fillOpacity="0.2" />
        <rect x="60" y="70" width="120" height="150" rx="18" fill={F} fillOpacity="0.8" />
        <rect x="76" y="88" width="88" height="44" rx="6" fill={M} />
        <circle cx="92" cy="180" r="12" fill={P} /><circle cx="148" cy="180" r="12" fill={P} />
        <path d="M96 220 L70 290 M144 220 L170 290" stroke={F} strokeOpacity="0.6" strokeWidth="4" {...S} />
        <line x1="60" y1="290" x2="180" y2="290" stroke={F} strokeOpacity="0.4" strokeWidth="3" {...S} />
      </svg>);
    case 3: /* umbrella in rain */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={F} fillOpacity="0.1" />
        <path d="M40 140 Q120 60 200 140 Z" fill={P} fillOpacity="0.8" />
        <line x1="120" y1="140" x2="120" y2="230" stroke={F} strokeOpacity="0.7" strokeWidth="4" {...S} />
        <path d="M120 230 q0 16 -14 14" fill="none" stroke={F} strokeOpacity="0.7" strokeWidth="4" {...S} />
        {[...Array(9)].map((_, i) => (<line key={i} x1={26 + i * 23} y1={170 + (i % 3) * 34} x2={20 + i * 23} y2={190 + (i % 3) * 34} stroke={M} strokeWidth="3" {...S} />))}
      </svg>);
    case 4: /* kite */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={P} fillOpacity="0.12" />
        <path d="M120 60 L180 140 L120 220 L60 140 Z" fill={P} fillOpacity="0.7" />
        <path d="M120 60 L120 220 M60 140 L180 140" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <path d="M120 220 Q100 250 122 272 Q138 288 124 306" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" {...S} />
        <circle cx="195" cy="60" r="16" fill={P} fillOpacity="0.45" />
      </svg>);
    default: /* projector beam */
      return (<svg viewBox="0 0 240 320" className="block aspect-[3/4] w-full" aria-hidden="true">
        <rect width="240" height="320" fill={F} fillOpacity="0.85" />
        <path d="M30 120 L210 70 L210 230 L30 180 Z" fill={P} fillOpacity="0.5" />
        <circle cx="30" cy="150" r="20" fill={P} />
        <rect x="60" y="100" width="120" height="86" rx="4" fill={M} fillOpacity="0.9" />
        <path d="M70 150 Q105 118 140 146 Q160 162 172 148" fill="none" stroke={F} strokeOpacity="0.7" strokeWidth="3" {...S} />
      </svg>);
  }
}

const POSTERS = [
  { title: "Monsoon Post", motif: "A sun over black waters", meta: "Malayalam · 1986" },
  { title: "The Last Tram", motif: "A tram at the terminus", meta: "Bengali · 1974" },
  { title: "Night Local", motif: "Train front, twin lamps", meta: "Hindi · 1991" },
  { title: "Umbrella Repair", motif: "One umbrella, nine rains", meta: "Kannada · 2003" },
  { title: "Kite Runner of Basavanagudi", motif: "Diamond kite, long tail", meta: "Kannada · 2011" },
  { title: "Reel Change", motif: "Projector beam on screen", meta: "Tamil · 1968" },
];

export function CinemaPostersGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Cinema posters gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Hand-painted posters</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{POSTERS.length} imagined films, one wall</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {POSTERS.map((p, i) => (
          <figure key={p.title} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <PosterArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{p.title}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{p.motif} · {p.meta}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 61. BangleBoxGallery - bangle sets with SVG stack art               */
/* ------------------------------------------------------------------ */

function BangleArt({ kind }: { kind: number }) {
  const n = 4 + (kind % 3);
  const gap = [18, 24, 30][kind % 3];
  const op = [0.85, 0.55, 0.35, 0.7, 0.45, 0.6][kind % 6];
  return (
    <svg viewBox="0 0 220 200" className="block aspect-[11/10] w-full" aria-hidden="true">
      <rect width="220" height="200" fill={M} fillOpacity="0.5" />
      <line x1="30" y1="40" x2="190" y2="40" stroke={F} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
      {[...Array(n)].map((_, i) => (
        <circle key={i} cx={55 + i * gap + ((kind % 2) ? 6 : 0)} cy="110" r="38" fill="none"
          stroke={i === (kind % n) ? F : P} strokeOpacity={i === (kind % n) ? 0.5 : op - i * 0.07}
          strokeWidth={i === (kind % n) ? 7 : 5} />
      ))}
      <circle cx="0" cy="0" r="0" fill="none" />
    </svg>
  );
}

const BANGLES = [
  { name: "Lac set", from: "Hyderabad", wear: "Festivals", note: "Twenty-one red ones" },
  { name: "Glass stack", from: "Firozabad", wear: "Daily", note: "Replacements every month" },
  { name: "Brass pair", from: "Moradabad", wear: "Occasions", note: "Heavy, two is enough" },
  { name: "Thread-wrapped", from: "Local fair", wear: "College", note: "Silk thread, no clink" },
  { name: "Steel kada", from: "Ludhiana", wear: "Always", note: "One, never taken off" },
  { name: "Shell set", from: "Puri beach", wear: "Trips", note: "Bought from a cart" },
];

export function BangleBoxGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Bangle box gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">The bangle box</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BANGLES.length} sets, sorted by occasion</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BANGLES.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BangleArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{b.name}</span>
                <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-px text-[9px] font-bold text-primary">{b.wear}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{b.from} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 62. CoinAlbumGallery - old coins with SVG coin art                  */
/* ------------------------------------------------------------------ */

function CoinArt({ kind }: { kind: number }) {
  const faces = [
    { d: "1", sub: "anna", yr: "1947" },
    { d: "25", sub: "paise", yr: "1962" },
    { d: "1", sub: "rupee", yr: "1985" },
    { d: "2", sub: "rupees", yr: "1994" },
    { d: "5", sub: "rupees", yr: "2001" },
    { d: "10", sub: "rupees", yr: "2011" },
  ][kind % 6];
  const w = [4, 5, 6, 7, 8, 6][kind % 6];
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      <circle cx="100" cy="100" r="62" fill={P} fillOpacity="0.18" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      <circle cx="100" cy="100" r="50" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" strokeDasharray="3 5" />
      <text x="100" y="104" textAnchor="middle" fontSize="34" fontWeight="800" fill={F} fillOpacity="0.75">{faces.d}</text>
      <text x="100" y="126" textAnchor="middle" fontSize="12" fontWeight="600" fill={MF}>{faces.sub}</text>
      {[...Array(w)].map((_, i) => { const a = (2 * Math.PI * i) / w - Math.PI / 2; return (
        <circle key={i} cx={100 + 56 * Math.cos(a)} cy={100 + 56 * Math.sin(a)} r="2" fill={F} fillOpacity="0.4" />
      ); })}
      <text x="100" y="176" textAnchor="middle" fontSize="11" fontWeight="600" fill={MF}>{faces.yr}</text>
    </svg>
  );
}

const COINS = [
  { name: "One anna", era: "1947", cond: "Worn smooth", story: "Found in a spice tin" },
  { name: "Twenty-five paise", era: "1962", cond: "Readable", story: "Rhino on the back" },
  { name: "One rupee", era: "1985", cond: "Circulated", story: "Bus fare once" },
  { name: "Two rupees", era: "1994", cond: "Sharp edges", story: "Map series" },
  { name: "Five rupees", era: "2001", cond: "Heavy", story: "Wave lines, thick" },
  { name: "Ten rupees", era: "2011", cond: "Bimetal", story: "Two-tone ring" },
];

export function CoinAlbumGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Coin album gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Grandfather's coin album</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{COINS.length} coins, each with a story</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {COINS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <CoinArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{c.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{c.era}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{c.cond} · {c.story}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 63. SteelTrunksGallery - painted steel trunks with SVG art          */
/* ------------------------------------------------------------------ */

function TrunkArt({ kind }: { kind: number }) {
  const names = ["R.K. Nair", "S. Begum", "D'Souza", "K. Rao", "M. Iyer", "A. Singh"];
  const op = [0.75, 0.45, 0.6, 0.35, 0.55, 0.68][kind % 6];
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      <rect x="34" y="46" width="152" height="104" rx="8" fill={P} fillOpacity={op} stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
      <rect x="34" y="46" width="152" height="26" rx="8" fill={F} fillOpacity="0.22" />
      <line x1="34" y1="72" x2="186" y2="72" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
      <rect x="98" y="88" width="24" height="18" rx="3" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      {[46, 174].map((x) => (<g key={x}>
        <circle cx={x} cy="60" r="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx={x} cy="138" r="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>))}
      <text x="110" y="130" textAnchor="middle" fontSize="15" fontWeight="800" fill={M} fillOpacity="0.95" fontStyle="italic">{names[kind % 6]}</text>
      <rect x="34" y="150" width="152" height="6" fill={F} fillOpacity="0.12" />
    </svg>
  );
}

const TRUNKS = [
  { name: "The Kerala trunk", holds: "Onam kasavu and letters", moved: "8 houses", year: "1974" },
  { name: "College trunk", holds: "Hostel blankets, first job files", moved: "3 cities", year: "1991" },
  { name: "Wedding trunk", holds: "Trousseau saris, still folded", moved: "1 house", year: "2002" },
  { name: "Army trunk", holds: "Uniforms and medals", moved: "11 postings", year: "1968" },
  { name: "Books trunk", holds: "Bound magazines, no space on shelves", moved: "2 houses", year: "1988" },
  { name: "The everyday trunk", holds: "Winter quilts and spare pillows", moved: "Under the cot", year: "2010" },
];

export function SteelTrunksGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Steel trunks gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Trunks that moved with us</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{TRUNKS.length} steel petis, names painted on</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {TRUNKS.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <TrunkArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{t.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{t.year}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{t.holds} · {t.moved}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 64. WallClocksGallery - clocks showing different times              */
/* ------------------------------------------------------------------ */

function ClockArt({ kind }: { kind: number }) {
  const times = [
    { h: 10, m: 10, note: "showroom set" },
    { h: 4, m: 20, note: "stopped years ago" },
    { h: 7, m: 35, note: "five minutes fast" },
    { h: 1, m: 50, note: "lunch-time chime" },
    { h: 11, m: 5, note: "railway platform style" },
    { h: 6, m: 45, note: "temple bell time" },
  ][kind % 6];
  const ha = ((times.h % 12) + times.m / 60) * 30 - 90;
  const ma = times.m * 6 - 90;
  const hx = 100 + 26 * Math.cos((ha * Math.PI) / 180);
  const hy = 100 + 26 * Math.sin((ha * Math.PI) / 180);
  const mx = 100 + 40 * Math.cos((ma * Math.PI) / 180);
  const my = 100 + 40 * Math.sin((ma * Math.PI) / 180);
  const round = kind % 2 === 0;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {round
        ? <circle cx="100" cy="100" r="64" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />
        : <rect x="36" y="36" width="128" height="128" rx="14" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />}
      {[...Array(12)].map((_, i) => { const a = (i * 30 * Math.PI) / 180; const r1 = i % 3 === 0 ? 48 : 54; return (
        <line key={i} x1={100 + r1 * Math.sin(a)} y1={100 - r1 * Math.cos(a)} x2={100 + 58 * Math.sin(a)} y2={100 - 58 * Math.cos(a)} stroke={F} strokeOpacity={i % 3 === 0 ? 0.6 : 0.3} strokeWidth={i % 3 === 0 ? 3 : 1.5} strokeLinecap="round" />
      ); })}
      <line x1="100" y1="100" x2={hx} y2={hy} stroke={F} strokeOpacity="0.85" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="100" y1="100" x2={mx} y2={my} stroke={F} strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="100" r="4" fill={P} />
      <text x="100" y="182" textAnchor="middle" fontSize="11" fontWeight="600" fill={MF}>{times.h}:{String(times.m).padStart(2, "0")} {times.m < 30 ? "AM" : "PM"}</text>
    </svg>
  );
}

const CLOCKS = [
  { name: "Showroom clock", where: "Jeweller's wall", quirk: "Always ten past ten" },
  { name: "Stopped clock", where: "Store room", quirk: "Stuck since the move" },
  { name: "Fast clock", where: "Kitchen", quirk: "Amma keeps it five fast" },
  { name: "Chiming clock", where: "Hall", quirk: "Loud on the half hour" },
  { name: "Platform clock", where: "Old station master office", quirk: "Roman numerals worn off" },
  { name: "Temple clock", where: "Village temple office", quirk: "Wound every Monday" },
];

export function WallClocksGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Wall clocks gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Clocks we grew up under</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{CLOCKS.length} clocks, each keeping its own time</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CLOCKS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <ClockArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{c.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{c.where} · {c.quirk}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 65. TransistorRadiosGallery - old radios with SVG art               */
/* ------------------------------------------------------------------ */

function RadioArt({ kind }: { kind: number }) {
  const dial = [92, 104, 88, 98, 108, 95][kind % 6];
  const wide = kind % 2 === 0;
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      <line x1="150" y1="58" x2="186" y2="18" stroke={F} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
      <circle cx="186" cy="18" r="4" fill={F} fillOpacity="0.55" />
      <rect x="30" y="58" width="160" height="96" rx="10" fill={P} fillOpacity="0.2" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      {wide
        ? <rect x="42" y="70" width="86" height="72" rx="5" fill={F} fillOpacity="0.12" />
        : <circle cx="80" cy="106" r="34" fill={F} fillOpacity="0.12" />}
      {[...Array(6)].map((_, i) => (wide
        ? <line key={i} x1={48 + i * 14} y1="76" x2={48 + i * 14} y2="136" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        : <line key={i} x1={56 + i * 10} y1={84 + (i % 2) * 8} x2={56 + i * 10} y2={128 - (i % 2) * 8} stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      ))}
      <rect x="138" y="72" width="42" height="26" rx="4" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="142" y1="80" x2="176" y2="80" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
      <line x1={142 + (dial - 88) * 1.5} y1="76" x2={142 + (dial - 88) * 1.5} y2="94" stroke={P} strokeWidth="2.5" />
      <circle cx="150" cy="128" r="9" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      <circle cx="172" cy="128" r="9" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      <line x1="150" y1="128" x2="150" y2="121" stroke={F} strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      <line x1="172" y1="128" x2="177" y2="124" stroke={F} strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const RADIOS = [
  { name: "Murphy transistor", era: "1965", spot: "Grandfather's shelf", note: "BBC at nine sharp" },
  { name: "Bush portable", era: "1972", spot: "Kitchen window", note: "Vividh Bharati all day" },
  { name: "Philips two-in-one", era: "1981", spot: "Hall showcase", note: "Cassettes chewed monthly" },
  { name: "National Panasonic", era: "1976", spot: "Uncle's shop counter", note: "Match commentary, full volume" },
  { name: "Sony pocket", era: "1994", spot: "School bag side pocket", note: "One earphone shared" },
  { name: "Old valve set", era: "1954", spot: "Attic, under cloth", note: "Warms up before it speaks" },
];

export function TransistorRadiosGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Transistor radios gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Radios that still work</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{RADIOS.length} sets, all with a regular station</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {RADIOS.map((r, i) => (
          <figure key={r.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <RadioArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{r.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{r.era}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{r.spot} · {r.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 66. PressureCookerGallery - cookers with whistle-count art          */
/* ------------------------------------------------------------------ */

function CookerArt({ kind }: { kind: number }) {
  const whistles = [3, 5, 2, 7, 4, 6][kind % 6];
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      <path d="M60 78 h100 v56 a16 16 0 0 1 -16 16 h-68 a16 16 0 0 1 -16 -16 Z" fill={P} fillOpacity="0.25" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="52" y="66" width="116" height="14" rx="7" fill={F} fillOpacity="0.3" />
      <rect x="100" y="46" width="20" height="20" rx="4" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      <circle cx="110" cy="42" r="5" fill={F} fillOpacity="0.6" />
      <path d="M34 84 h18 M168 84 h18" stroke={F} strokeOpacity="0.55" strokeWidth="6" strokeLinecap="round" />
      {[...Array(whistles)].map((_, i) => (
        <path key={i} d={`M${146 + (i % 3) * 9} ${46 - Math.floor(i / 3) * 9} q3 -4 6 0`} fill="none" stroke={F} strokeOpacity={0.6 - Math.floor(i / 3) * 0.2} strokeWidth="2" strokeLinecap="round" />
      ))}
      <text x="110" y="118" textAnchor="middle" fontSize="15" fontWeight="800" fill={F} fillOpacity="0.65">{whistles} whistles</text>
      <ellipse cx="110" cy="164" rx="62" ry="8" fill={F} fillOpacity="0.08" />
    </svg>
  );
}

const COOKERS = [
  { name: "Amma's old Hawkins", size: "5 litre", age: "Older than me", note: "Rice by whistle count" },
  { name: "Prestige Deluxe", size: "3 litre", age: "Fifteen years", note: "Dal twice a day" },
  { name: "Small baby cooker", size: "1.5 litre", age: "Gifted at wedding", note: "Just for pongal" },
  { name: "Big festival cooker", size: "10 litre", age: "Borrowed mostly", note: "Biryani for thirty" },
  { name: "Butterfly tall", size: "6.5 litre", age: "Ten years", note: "Sunday sambar" },
  { name: "Induction-bottom one", size: "3 litre", age: "New, distrusted", note: "Whistles differently" },
];

export function PressureCookerGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Pressure cooker gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Cookers of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{COOKERS.length} cookers, each with a job</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {COOKERS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <CookerArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{c.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{c.size} · {c.age} · {c.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 67. SewingMachinesGallery - sewing machines with SVG art            */
/* ------------------------------------------------------------------ */

function MachineArt({ kind }: { kind: number }) {
  const treadle = kind % 2 === 0;
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      <rect x="30" y="128" width="160" height="10" rx="3" fill={F} fillOpacity="0.3" />
      <path d="M52 128 V86 Q52 62 78 62 h84 v18 h-76 v48 Z" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      <rect x="150" y="80" width="18" height="48" rx="4" fill={F} fillOpacity="0.35" />
      <circle cx="176" cy="86" r="14" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
      <circle cx="176" cy="86" r="4" fill={F} fillOpacity="0.55" />
      <line x1="76" y1="80" x2="76" y2="112" stroke={F} strokeOpacity="0.6" strokeWidth="2.5" />
      <line x1="70" y1="112" x2="82" y2="112" stroke={F} strokeOpacity="0.6" strokeWidth="2.5" strokeLinecap="round" />
      {treadle && (<g>
        <line x1="70" y1="138" x2="60" y2="170" stroke={F} strokeOpacity="0.45" strokeWidth="3" />
        <line x1="150" y1="138" x2="160" y2="170" stroke={F} strokeOpacity="0.45" strokeWidth="3" />
        <rect x="52" y="164" width="116" height="8" rx="4" fill={F} fillOpacity="0.3" />
        <circle cx="110" cy="156" r="9" fill="none" stroke={F} strokeOpacity="0.45" strokeWidth="3" />
      </g>)}
      {!treadle && (<g>
        <rect x="96" y="96" width="34" height="22" rx="4" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        {[...Array(4)].map((_, i) => (<line key={i} x1={102 + i * 7} y1="102" x2={102 + i * 7} y2="112" stroke={F} strokeOpacity="0.4" strokeWidth="2" />))}
      </g>)}
    </svg>
  );
}

const MACHINES = [
  { name: "Singer treadle", era: "1962", owner: "Grandmother's", note: "Still hems every sari fall" },
  { name: "Usha electric", era: "1989", owner: "Amma's", note: "Blouses for the street" },
  { name: "Singer Merritt", era: "1975", owner: "Aunt's", note: "School pinafores in July" },
  { name: "Brother automatic", era: "2011", owner: "Cousin's boutique", note: "Sixty stitch patterns, uses two" },
  { name: "Old cast-iron", era: "1948", owner: "Tailor chacha", note: "Heavier than the table" },
  { name: "Mini hand machine", era: "2005", owner: "Hostel days", note: "Buttons and quick fixes" },
];

export function SewingMachinesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Sewing machines gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Machines that dressed us</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MACHINES.length} machines, all still running</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MACHINES.map((m, i) => (
          <figure key={m.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <MachineArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{m.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{m.era}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{m.owner} · {m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 68. BrassLampsGallery - lamps with flame art                        */
/* ------------------------------------------------------------------ */

function LampArt({ kind }: { kind: number }) {
  const tiers = [1, 2, 3, 1, 2, 3][kind % 6];
  return (
    <svg viewBox="0 0 200 220" className="block aspect-[10/11] w-full" aria-hidden="true">
      <rect width="200" height="220" fill={M} fillOpacity="0.5" />
      <ellipse cx="100" cy="196" rx="46" ry="8" fill={P} fillOpacity="0.35" />
      <rect x="94" y={196 - 60 - tiers * 26} width="12" height={60 + tiers * 26} fill={F} fillOpacity="0.3" />
      {[...Array(tiers)].map((_, i) => (
        <ellipse key={i} cx="100" cy={136 - i * 26} rx={44 - i * 8} ry="10" fill={P} fillOpacity={0.4 + i * 0.15} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
      ))}
      <ellipse cx="100" cy={136 - (tiers - 1) * 26 - 22} rx="30" ry="8" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      <path d={`M100 ${118 - (tiers - 1) * 26 - 22} q-9 -12 0 -24 q9 12 0 24`} fill={F} fillOpacity="0.75" />
      <circle cx="100" cy={106 - (tiers - 1) * 26 - 22} r="14" fill={P} fillOpacity="0.18" />
    </svg>
  );
}

const LAMPS = [
  { name: "Nilavilakku", from: "Kerala side", lit: "Every evening", note: "Gingelly oil only" },
  { name: "Two-tier brass", from: "Kumbakonam", lit: "Fridays", note: "Polished with tamarind" },
  { name: "Three-tier kuthu", from: "Wedding gift", lit: "Festivals", note: "Comes out in December" },
  { name: "Small kamakshi", from: "Pooja shelf", lit: "Mornings", note: "One wick, one minute" },
  { name: "Annapakshi lamp", from: "Antique shop, Jew Town", lit: "Guests only", note: "Bird holds the wick" },
  { name: "Tall samai", from: "Navratri set", lit: "Nine nights", note: "Borrowed ladder to light" },
];

export function BrassLampsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Brass lamps gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Lamps of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LAMPS.length} brass lamps, each with its oil</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LAMPS.map((l, i) => (
          <figure key={l.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <LampArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{l.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{l.from} · {l.lit} · {l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 69. FilmCamerasGallery - old cameras with SVG art                   */
/* ------------------------------------------------------------------ */

function CameraArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="30" y="70" width="160" height="82" rx="8" fill={F} fillOpacity="0.75" />
        <rect x="30" y="70" width="160" height="20" fill={M} fillOpacity="0.85" />
        <circle cx="150" cy="80" r="5" fill={F} fillOpacity="0.5" />
        <circle cx="140" cy="112" r="27" fill={M} stroke={P} strokeWidth="6" strokeOpacity="0.9" />
        <circle cx="140" cy="112" r="13" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="48" y="84" width="26" height="16" rx="3" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="1.5" />
        <circle cx="92" cy="92" r="6" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="100" y="128" width="70" height="8" rx="4" fill={F} fillOpacity="0.25" />
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="40" y="74" width="140" height="74" rx="20" fill={F} fillOpacity="0.7" />
        <rect x="150" y="62" width="24" height="10" rx="5" fill={F} fillOpacity="0.55" />
        <rect x="54" y="86" width="28" height="22" rx="4" fill={P} fillOpacity="0.5" />
        <circle cx="118" cy="112" r="17" fill={M} stroke={P} strokeWidth="5" strokeOpacity="0.9" />
        <circle cx="118" cy="112" r="8" fill={F} fillOpacity="0.4" />
        <rect x="140" y="88" width="34" height="10" rx="5" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="96" y="138" width="48" height="6" rx="3" fill={F} fillOpacity="0.3" />
      </g>)}
      {k === 2 && (<g>
        <rect x="28" y="68" width="164" height="84" rx="9" fill={F} fillOpacity="0.78" />
        <path d="M84 68 L94 44 h32 l10 24 Z" fill={F} fillOpacity="0.78" />
        <rect x="28" y="68" width="164" height="14" fill={M} fillOpacity="0.8" />
        <circle cx="110" cy="112" r="30" fill={M} stroke={P} strokeWidth="7" strokeOpacity="0.9" />
        <circle cx="110" cy="112" r="15" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="117" cy="105" r="4" fill={M} />
        <rect x="160" y="88" width="22" height="52" rx="5" fill={F} fillOpacity="0.4" />
        <circle cx="46" cy="94" r="6" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 3 && (<g>
        <rect x="72" y="46" width="76" height="108" rx="6" fill={F} fillOpacity="0.72" />
        <rect x="86" y="36" width="48" height="10" rx="5" fill={F} fillOpacity="0.5" />
        <rect x="80" y="56" width="60" height="26" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="96" cy="69" r="7" fill={M} stroke={P} strokeOpacity="0.7" strokeWidth="3" />
        <circle cx="124" cy="69" r="7" fill={M} stroke={P} strokeOpacity="0.7" strokeWidth="3" />
        <circle cx="110" cy="116" r="16" fill={M} stroke={P} strokeWidth="5" strokeOpacity="0.9" />
        <circle cx="110" cy="116" r="7" fill={F} fillOpacity="0.4" />
        <rect x="72" y="94" width="76" height="4" fill={F} fillOpacity="0.3" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="30" y="70" width="160" height="82" rx="7" fill={F} fillOpacity="0.8" />
        <path d="M88 70 L96 48 L110 40 L124 48 L132 70 Z" fill={F} fillOpacity="0.8" />
        <circle cx="104" cy="112" r="28" fill={M} stroke={P} strokeWidth="6" strokeOpacity="0.9" />
        <circle cx="104" cy="112" r="14" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <rect x="30" y="140" width="160" height="5" fill={P} fillOpacity="0.7" />
        <circle cx="168" cy="92" r="7" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="140" y="78" width="40" height="8" rx="4" fill={M} fillOpacity="0.8" />
      </g>)}
      {k === 5 && (<g>
        <rect x="44" y="58" width="132" height="94" rx="12" fill={M} fillOpacity="0.85" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <rect x="44" y="58" width="132" height="16" rx="8" fill={F} fillOpacity="0.6" />
        <circle cx="110" cy="106" r="26" fill={F} fillOpacity="0.75" />
        <circle cx="110" cy="106" r="14" fill={M} stroke={P} strokeWidth="5" strokeOpacity="0.9" />
        <circle cx="60" cy="96" r="6" fill={F} fillOpacity="0.5" />
        <rect x="60" y="138" width="100" height="4" rx="2" fill={P} fillOpacity="0.9" />
        <rect x="60" y="144" width="100" height="4" rx="2" fill={P} fillOpacity="0.55" />
        <rect x="60" y="150" width="100" height="4" rx="2" fill={P} fillOpacity="0.25" />
      </g>)}
      <rect x="40" y="160" width="140" height="5" rx="2" fill={F} fillOpacity="0.3" />
    </svg>
  );
}

const CAMERAS = [
  { name: "Yashica electro", era: "1973", film: "35 mm rolls", note: "Wedding photographer's backup" },
  { name: "Kodak KB-10", era: "1995", film: "One roll a year", note: "Birthdays and excursions" },
  { name: "Canon AE-1", era: "1978", film: "Slides mostly", note: "Uncle's pride, never lent" },
  { name: "Hotshot box", era: "1966", film: "120 film", note: "Four photos per function" },
  { name: "Nikon FM2", era: "1984", film: "B&W rolls", note: "College photo club" },
  { name: "Polaroid one-step", era: "1990", film: "Ten-costly-shots", note: "Shake it, watch it appear" },
];

export function FilmCamerasGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Film cameras gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Cameras before screens</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{CAMERAS.length} cameras, each with a waiting game</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CAMERAS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <CameraArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{c.name}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">{c.era}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{c.film} · {c.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 70. TiffinCarriersGallery - dabba stacks with SVG art               */
/* ------------------------------------------------------------------ */

function DabbaArt({ kind }: { kind: number }) {
  const tiers = [2, 3, 4, 3, 1, 6][kind % 6];
  const w = [120, 132, 108, 126, 88, 136][kind % 6];
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      <path d="M100 30 q-14 0 -14 10 h28 q0 -10 -14 -10" fill={F} fillOpacity="0.5" />
      {[...Array(tiers)].map((_, i) => {
        const y = 52 + i * 30;
        const ww = w - i * 6;
        return (<g key={i}>
          <rect x={100 - ww / 2} y={y} width={ww} height="24" rx="6" fill={P} fillOpacity={0.3 + i * 0.15} stroke={F} strokeOpacity="0.4" strokeWidth="2" />
          <rect x={100 - ww / 2 - 4} y={y - 4} width={ww + 8} height="7" rx="3.5" fill={F} fillOpacity="0.35" />
        </g>);
      })}
      <rect x="34" y={52 + tiers * 30 - 8} width="10" height={30 - tiers * 2} rx="4" fill={F} fillOpacity="0.35" transform={`rotate(-8 39 ${52 + tiers * 30})`} />
      <rect x="156" y={52 + tiers * 30 - 8} width="10" height={30 - tiers * 2} rx="4" fill={F} fillOpacity="0.35" transform={`rotate(8 161 ${52 + tiers * 30})`} />
    </svg>
  );
}

const DABBAS = [
  { name: "Office two-tier", carries: "Rice and sambar", belt: "Blue strap", note: "Bus ride upright" },
  { name: "School triple", carries: "Lemon rice, fryums", belt: "Cartoon sticker", note: "Swapped lids once" },
  { name: "Picnic four-tier", carries: "Full family lunch", belt: "Canvas carrier", note: "Cubbon Park Sundays" },
  { name: "Steel triple", carries: "Chapati and palya", belt: "Old cycle clip", note: "Father's factory dabba" },
  { name: "Tiny snack dabba", carries: "Chikki and banana", belt: "No strap", note: "Train journeys only" },
  { name: "Caterer's tower", carries: "Function sambar", belt: "Rope handle", note: "Feeds twenty" },
];

export function TiffinCarriersGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Tiffin carriers gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Dabbas of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{DABBAS.length} carriers, all dented with stories</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {DABBAS.map((d, i) => (
          <figure key={d.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <DabbaArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{d.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{d.carries} · {d.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 71. InkBottlesGallery - fountain pen inks with distinct SVG bottles */
/* ------------------------------------------------------------------ */

function InkArt({ kind }: { kind: number }) {
  const k = kind % 6;
  const level = [0.8, 0.45, 0.65, 0.3, 0.9, 0.55][k];
  const ink = (x: number, y: number, w: number, h: number, rx: number, op: number) => {
    const ih = h * level;
    return <rect x={x} y={y + h - ih} width={w} height={ih} rx={rx} fill={P} fillOpacity={op} />;
  };
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="84" y="34" width="32" height="14" rx="3" fill={F} fillOpacity="0.6" />
        <rect x="90" y="48" width="20" height="12" fill={F} fillOpacity="0.4" />
        <circle cx="100" cy="118" r="56" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="118" r="42" fill={P} fillOpacity={0.25 + level * 0.55} />
        <rect x="70" y="104" width="60" height="26" rx="4" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="80" y="34" width="40" height="12" rx="3" fill={F} fillOpacity="0.6" />
        <rect x="62" y="50" width="76" height="118" rx="6" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {ink(68, 56, 64, 106, 4, 0.35 + level * 0.5)}
        {[0, 1, 2].map((i) => <rect key={i} x={66} y={66 + i * 12} width={68} height="3" rx="1.5" fill={F} fillOpacity="0.18" />)}
        <rect x="72" y="118" width="56" height="28" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <rect x="86" y="32" width="28" height="14" rx="3" fill={F} fillOpacity="0.6" />
        <path d="M100 50 L146 76 L146 132 L100 158 L54 132 L54 76 Z" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d={`M100 ${158 - 84 * level} L${54 + 46 * level} ${132 - 44 * level} L54 132 L100 158 L146 132 L${146 - 46 * level} ${132 - 44 * level} Z`} fill={P} fillOpacity="0.6" />
        <rect x="76" y="94" width="48" height="24" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="90" y="28" width="20" height="16" rx="3" fill={F} fillOpacity="0.6" />
        <rect x="78" y="46" width="44" height="126" rx="10" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {ink(84, 52, 32, 114, 6, 0.35 + level * 0.5)}
        <rect x="80" y="100" width="40" height="30" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="88" y="56" width="24" height="10" rx="2" fill={F} fillOpacity="0.6" />
        <rect x="64" y="70" width="72" height="72" rx="5" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {ink(70, 76, 60, 60, 3, 0.35 + level * 0.5)}
        <rect x="74" y="96" width="52" height="22" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 5 && (<g>
        <rect x="84" y="30" width="32" height="12" rx="3" fill={F} fillOpacity="0.6" />
        <path d="M100 44 L152 92 L132 162 L68 162 L48 92 Z" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d={`M${100 - 52 * level} ${92 + 70 * (1 - level)} L${68 + 64 * (1 - level) * 0.5} 162 L132 162 L${152 - 20 * (1 - level)} 92 Z`} fill={P} fillOpacity="0.55" />
        <path d="M100 44 L100 162 M48 92 L152 92" stroke={F} strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
        <rect x="78" y="104" width="44" height="22" rx="3" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
    </svg>
  );
}

const INKS = [
  { name: "Chelpark blue", shade: "Washable royal", level: "Nearly full", note: "School inkpot refills" },
  { name: "Bril green", shade: "Ledger green", level: "Half bottle", note: "Account books only" },
  { name: "Camlin royal", shade: "Deep blue-black", level: "Two-thirds", note: "Exam answers" },
  { name: "Sulekha black", shade: "True black", level: "Last few fills", note: "Certificates, no smudge" },
  { name: "Daytone red", shade: "Correction red", level: "Full, rarely opened", note: "Teacher's marking pen" },
  { name: "Parker quink", shade: "Blue permanent", level: "Half bottle", note: "The good pen's ink" },
];

export function InkBottlesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Ink bottles gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Inks on the study table</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{INKS.length} bottles, each with its own pen</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {INKS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <InkArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.level} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 72. TownBusesGallery - town buses with distinct liveries            */
/* ------------------------------------------------------------------ */

function BusArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 220 190" className="block aspect-[22/19] w-full" aria-hidden="true">
      <rect width="220" height="190" fill={M} fillOpacity="0.5" />
      <rect x="26" y="56" width="168" height="76" rx="10" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
      <rect x="34" y="66" width="152" height="26" rx="4" fill={F} fillOpacity="0.18" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={38 + i * 30} y="70" width="24" height="18" rx="2" fill={M} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />)}
      {k === 0 && <rect x="26" y="108" width="168" height="14" fill={P} fillOpacity="0.9" />}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="26" y="104" width="168" height="7" fill={P} fillOpacity="0.9" />
        <rect x="26" y="116" width="168" height="7" fill={P} fillOpacity="0.55" />
      </g>)}
      {k === 2 && <path d="M26 122 L194 100 L194 114 L26 136 Z" fill={P} fillOpacity="0.8" />}
      {k === 3 && (<g>
        <rect x="26" y="56" width="168" height="10" rx="5" fill={P} fillOpacity="0.85" />
        <rect x="26" y="112" width="168" height="10" fill={P} fillOpacity="0.45" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        {[0, 1, 2].map((i) => <rect key={i} x="26" y={104 + i * 9} width="168" height="5" fill={P} fillOpacity={0.9 - i * 0.3} />)}
      </g>)}
      {k === 5 && (<g>
        <rect x="26" y="110" width="168" height="12" fill={P} fillOpacity="0.7" />
        <circle cx="178" cy="116" r="14" fill={P} fillOpacity="0.9" stroke={M} strokeWidth="3" />
      </g>)}
      <rect x="36" y="96" width="34" height="12" rx="2" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      <circle cx="64" cy="140" r="14" fill={F} fillOpacity="0.75" />
      <circle cx="64" cy="140" r="6" fill={M} />
      <circle cx="156" cy="140" r="14" fill={F} fillOpacity="0.75" />
      <circle cx="156" cy="140" r="6" fill={M} />
      <rect x="26" y="132" width="168" height="4" fill={F} fillOpacity="0.3" />
    </svg>
  );
}

const BUSES = [
  { name: "12 Market circle", runs: "Kalasipalya loop", seats: "Always full at 6", note: "Conductor knows every face" },
  { name: "45B Cantonment", runs: "Station to cantonment", seats: "Half full afternoons", note: "Doubles as school bus" },
  { name: "7G Railway station", runs: "Town to junction", seats: "Train-time crowds", note: "Leaves when the train lands" },
  { name: "23 Ring route", runs: "Outer ring, both ways", seats: "Long ride, cheap", note: "Full circle in ninety minutes" },
  { name: "9D Old pet", runs: "Through the old lanes", seats: "Narrow road expert", note: "Mirrors folded in the bazaar" },
  { name: "31A College gate", runs: "New bus stand", seats: "Students own the back", note: "First bus at 6:10 sharp" },
];

export function TownBusesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Town buses gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Buses of the town</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BUSES.length} routes, each with its regulars</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {BUSES.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BusArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-xs font-bold text-foreground">{b.name}</span>
                <span className="shrink-0 text-[10px] text-muted-foreground">{b.seats}</span>
              </div>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{b.runs} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 73. UmbrellasGallery - umbrellas with distinct SVG canopies         */
/* ------------------------------------------------------------------ */

function UmbrellaArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M28 96 Q100 26 172 96 Z" fill={F} fillOpacity="0.78" />
        <path d="M28 96 Q46 84 64 96 Q82 84 100 96 Q118 84 136 96 Q154 84 172 96" fill="none" stroke={M} strokeWidth="2" />
        <line x1="100" y1="96" x2="100" y2="152" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <path d="M100 152 q0 14 12 14 q10 0 10 -10" fill="none" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <line x1="100" y1="26" x2="100" y2="16" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <path d="M48 96 Q100 40 152 96 Z" fill={P} fillOpacity="0.75" />
        <line x1="76" y1="96" x2="88" y2="55" stroke={M} strokeWidth="2" />
        <line x1="100" y1="96" x2="100" y2="48" stroke={M} strokeWidth="2" />
        <line x1="124" y1="96" x2="112" y2="55" stroke={M} strokeWidth="2" />
        <line x1="100" y1="96" x2="100" y2="158" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <rect x="94" y="156" width="12" height="16" rx="4" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 2 && (<g>
        <path d="M52 92 Q100 44 148 92 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="76" cy="72" r="5" fill={P} fillOpacity="0.9" />
        <circle cx="100" cy="62" r="5" fill={P} fillOpacity="0.9" />
        <circle cx="124" cy="72" r="5" fill={P} fillOpacity="0.9" />
        <circle cx="88" cy="84" r="5" fill={P} fillOpacity="0.9" />
        <circle cx="112" cy="84" r="5" fill={P} fillOpacity="0.9" />
        <line x1="100" y1="92" x2="100" y2="150" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <path d="M100 150 q0 12 10 12 q9 0 9 -9" fill="none" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
      </g>)}
      {k === 3 && (<g>
        <path d="M20 90 Q100 30 180 90 Z" fill={F} fillOpacity="0.7" />
        <path d="M20 90 Q100 52 180 90" fill="none" stroke={M} strokeWidth="2" />
        <line x1="100" y1="90" x2="100" y2="156" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <rect x="92" y="154" width="16" height="12" rx="3" fill={P} fillOpacity="0.8" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        <g transform="rotate(-16 100 96)">
          <path d="M34 96 Q100 30 166 96 Z" fill={P} fillOpacity="0.8" />
          <path d="M34 96 L166 96" stroke={M} strokeWidth="2" />
          <path d="M56 96 Q100 42 144 96" fill="none" stroke={M} strokeWidth="2" />
          <path d="M78 96 Q100 50 122 96" fill="none" stroke={M} strokeWidth="2" />
        </g>
        <line x1="108" y1="96" x2="124" y2="176" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <path d="M112 176 h24" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
      </g>)}
      {k === 5 && (<g>
        <path d="M36 96 Q100 30 164 96 L150 96 Q140 82 128 92 Q116 74 100 90 Q84 76 74 92 Q60 82 50 96 Z" fill={F} fillOpacity="0.55" />
        <path d="M128 92 q10 18 -4 26" fill="none" stroke={F} strokeWidth="2.5" strokeOpacity="0.6" />
        <line x1="100" y1="96" x2="100" y2="154" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
        <path d="M100 154 q0 13 11 13 q10 0 10 -10" fill="none" stroke={F} strokeWidth="3" strokeOpacity="0.7" />
      </g>)}
    </svg>
  );
}

const UMBRELLAS = [
  { name: "Big black", owner: "Appa's, twenty years", opens: "Two people fit", note: "Rib mended twice" },
  { name: "Folding three-fold", owner: "Office bag", opens: "One person, bag gets wet", note: "Forgotten at desks" },
  { name: "Kids' printed", owner: "Chinnu's", opens: "Ducks on the canopy", note: "Used even in the sun" },
  { name: "Golf umbrella", owner: "Uncle's gift", opens: "Half the street fits", note: "Comes out for weddings" },
  { name: "Beach parasol", owner: "Chennai trip", opens: "Tilts into the wind", note: "Sand still in the fold" },
  { name: "The bent one", owner: "Guest umbrella", opens: "One rib down", note: "Nobody throws it away" },
];

export function UmbrellasGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Umbrellas gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Umbrellas by the door</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{UMBRELLAS.length} umbrellas, one monsoon each</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {UMBRELLAS.map((u, i) => (
          <figure key={u.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <UmbrellaArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{u.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{u.owner} · {u.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 74. SchoolBagsGallery - school bags with distinct SVG shapes        */
/* ------------------------------------------------------------------ */

function BagArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="48" y="72" width="104" height="72" rx="8" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M48 88 h104" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M76 72 v-12 q24 -14 48 0 v12" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <rect x="70" y="100" width="16" height="18" rx="3" fill={F} fillOpacity="0.45" />
        <rect x="114" y="100" width="16" height="18" rx="3" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="58" y="50" width="84" height="112" rx="18" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="74" y="104" width="52" height="42" rx="8" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M74 66 q26 -14 52 0" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="3" />
        <rect x="92" y="40" width="16" height="12" rx="4" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M64 60 Q100 30 136 60" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <rect x="58" y="60" width="84" height="86" rx="10" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2" transform="rotate(6 100 100)" />
        <rect x="72" y="86" width="48" height="30" rx="5" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="2" transform="rotate(6 100 100)" />
      </g>)}
      {k === 3 && (<g>
        <rect x="44" y="76" width="112" height="64" rx="6" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="44" y="76" width="112" height="14" rx="6" fill={P} fillOpacity="0.7" />
        <rect x="88" y="60" width="24" height="16" rx="4" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="44" y1="108" x2="156" y2="108" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        <rect x="52" y="66" width="96" height="88" rx="6" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <line x1="52" y1="80" x2="148" y2="80" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="52" y1="140" x2="148" y2="140" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <rect x="64" y="96" width="30" height="26" rx="3" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="106" y="96" width="30" height="26" rx="3" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="90" y="54" width="20" height="12" rx="4" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 5 && (<g>
        <circle cx="100" cy="108" r="52" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="108" r="34" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <rect x="90" y="46" width="20" height="14" rx="5" fill={F} fillOpacity="0.5" />
        <circle cx="86" cy="102" r="4" fill={F} fillOpacity="0.5" />
        <circle cx="114" cy="102" r="4" fill={F} fillOpacity="0.5" />
        <path d="M88 118 q12 10 24 0" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
    </svg>
  );
}

const SCHOOLBAGS = [
  { name: "Blue satchel", grade: "Class 4", weight: "Too heavy, says Amma", note: "Buckle replaced in June" },
  { name: "Big backpack", grade: "Class 9", weight: "Six kilos on Tuesdays", note: "Bottle in the side net" },
  { name: "Sling bag", grade: "Tuition only", weight: "Two notebooks", note: "Evening classes" },
  { name: "Tiffin-flat bag", grade: "Office tiffin", weight: "Three dabbas flat", note: "Keeps the sambar upright" },
  { name: "Steel-frame bag", grade: "Appa's old one", weight: "Indestructible", note: "Now holds old marks cards" },
  { name: "Tiny round bag", grade: "LKG", weight: "Snacks and a hanky", note: "Name tag stitched inside" },
];

export function SchoolBagsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="School bags gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Bags by the door</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{SCHOOLBAGS.length} bags, packed and ready at eight</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SCHOOLBAGS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BagArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.grade} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 75. KitesGallery - terrace kites with distinct SVG shapes           */
/* ------------------------------------------------------------------ */

function KiteArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M100 30 L156 90 L100 150 L44 90 Z" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="100" y1="30" x2="100" y2="150" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <line x1="44" y1="90" x2="156" y2="90" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M100 150 q-6 14 4 24 q-12 4 -10 16" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="102" cy="166" r="3.5" fill={P} fillOpacity="0.9" />
        <circle cx="98" cy="182" r="3.5" fill={P} fillOpacity="0.9" />
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        <path d="M56 52 L148 44 L132 128 L84 136 Z" fill={P} fillOpacity="0.8" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="56" y1="52" x2="132" y2="128" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <line x1="148" y1="44" x2="84" y2="136" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="104" cy="90" r="12" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <rect x="54" y="52" width="60" height="44" rx="4" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="86" y="96" width="60" height="44" rx="4" fill={P} fillOpacity="0.75" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="114" y1="52" x2="146" y2="96" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <line x1="54" y1="96" x2="86" y2="96" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <line x1="100" y1="140" x2="100" y2="162" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
      </g>)}
      {k === 3 && (<g>
        <path d="M100 40 L162 148 L38 148 Z" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M100 40 L100 148" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M69 148 L100 94 L131 148" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M100 148 q4 12 -4 20 q12 2 12 14" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${92 - i * 14} ${36 + i * 36}) rotate(${i % 2 === 0 ? 8 : -8})`}>
            <path d="M0 0 L16 12 L0 24 L-16 12 Z" fill={P} fillOpacity={0.9 - i * 0.18} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
          </g>
        ))}
        <path d="M92 48 Q60 96 64 170" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <path d="M100 44 L146 96 L100 148 L54 96 Z" fill={M} stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <line x1="100" y1="44" x2="100" y2="148" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <line x1="54" y1="96" x2="146" y2="96" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <path d="M100 44 L146 96 M100 148 L54 96" stroke={F} strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 3" />
        <rect x="86" y="82" width="28" height="28" rx="2" fill={P} fillOpacity="0.55" />
        <path d="M100 148 q-8 12 0 22 q-10 2 -8 14" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
    </svg>
  );
}

const KITES = [
  { name: "Big patang", wind: "Sankranti main", string: "Manja, sharp", note: "Won three fights" },
  { name: "Fighter kite", wind: "Evening breeze", string: "Thin manja", note: "Quick on the pull" },
  { name: "Box kite", wind: "Strong wind only", string: "Plain twine", note: "Built from a kit" },
  { name: "Delta wing", wind: "Light wind", string: "Cotton thread", note: "Chinnu's first" },
  { name: "Serpent kite", wind: "Steady wind", string: "Long line", note: "Twenty small diamonds" },
  { name: "Newspaper kite", wind: "Any wind", string: "Saved manja", note: "Flour-and-water glue" },
];

export function KitesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Kites gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Kites on the terrace</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{KITES.length} kites, one broken manja spool</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {KITES.map((k2, i) => (
          <figure key={k2.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <KiteArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{k2.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{k2.wind} · {k2.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 76. GateDesignsGallery - house gates with distinct grill patterns   */
/* ------------------------------------------------------------------ */

function GateArt({ kind }: { kind: number }) {
  const k = kind % 6;
  const frame = <rect x="34" y="46" width="132" height="118" rx="6" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <defs>
        <clipPath id={`gateclip-${k}`}><rect x="34" y="46" width="132" height="118" rx="6" /></clipPath>
      </defs>
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {frame}
      {k === 0 && (<g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i}>
            <line x1={46 + i * 18} y1="60" x2={46 + i * 18} y2="164" stroke={F} strokeOpacity="0.45" strokeWidth="3" />
            <path d={`M${42 + i * 18} 60 L${46 + i * 18} 48 L${50 + i * 18} 60 Z`} fill={P} fillOpacity="0.8" />
          </g>
        ))}
      </g>)}
      {k === 1 && (<g clipPath={`url(#gateclip-${k})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <line x1={34 + i * 24} y1="164" x2={58 + i * 24} y2="46" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
            <line x1={34 + i * 24} y1="46" x2={58 + i * 24} y2="164" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
          </g>
        ))}
      </g>)}
      {k === 2 && (<g>
        <path d="M34 46 Q100 -8 166 46" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="100" y1="20" x2={46 + i * 27} y2="46" stroke={F} strokeOpacity="0.35" strokeWidth="2" />)}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={46 + i * 18} y1="46" x2={46 + i * 18} y2="164" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />)}
        <circle cx="100" cy="90" r="16" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />
      </g>)}
      {k === 3 && (<g>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="34" y1={62 + i * 24} x2="166" y2={62 + i * 24} stroke={F} strokeOpacity="0.45" strokeWidth="3" />)}
        {[0, 1, 2].map((i) => <circle key={i} cx={64 + i * 36} cy="105" r="12" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />)}
      </g>)}
      {k === 4 && (<g clipPath={`url(#gateclip-${k})`}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <g key={i}>
            <line x1={30 + i * 17} y1="164" x2={64 + i * 17} y2="46" stroke={F} strokeOpacity="0.35" strokeWidth="1.8" />
            <line x1={30 + i * 17} y1="46" x2={64 + i * 17} y2="164" stroke={F} strokeOpacity="0.35" strokeWidth="1.8" />
          </g>
        ))}
        <line x1="34" y1="82" x2="166" y2="82" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="34" y1="128" x2="166" y2="128" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <circle cx="100" cy="105" r="10" fill={P} fillOpacity="0.75" />
      </g>)}
      {k === 5 && (<g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={42 + i * 16} y1="46" x2={42 + i * 16} y2="164" stroke={F} strokeOpacity="0.45" strokeWidth="2.5" />)}
        <line x1="30" y1="164" x2="170" y2="164" stroke={F} strokeOpacity="0.6" strokeWidth="4" />
        <circle cx="52" cy="172" r="7" fill={F} fillOpacity="0.6" />
        <circle cx="148" cy="172" r="7" fill={F} fillOpacity="0.6" />
        <rect x="118" y="60" width="36" height="22" rx="3" fill={P} fillOpacity="0.75" />
      </g>)}
    </svg>
  );
}

const GATES = [
  { name: "Spear-top gate", house: "Corner house", made: "Fresh weld", note: "Clanged shut at ten" },
  { name: "Cross-hatch gate", house: "Doctor's house", made: "Heavy iron", note: "Dog watches through it" },
  { name: "Arch gate", house: "Retd. teacher's", made: "Old style", note: "Jasmine on the pillar" },
  { name: "Circle-rail gate", house: "New construction", made: "Primer coat", note: "Waiting for final paint" },
  { name: "Lattice gate", house: "Lakshmamma's", made: "Mango wood frame", note: "Swings both ways" },
  { name: "Sliding gate", house: "Godown lane", made: "Runs on wheels", note: "Wheels need oil" },
];

export function GateDesignsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Gate designs gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Gates of the lane</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{GATES.length} gates, each with its own clang</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GATES.map((g, i) => (
          <figure key={g.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <GateArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{g.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{g.house} · {g.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 77. DoorToransGallery - door torans with distinct SVG designs       */
/* ------------------------------------------------------------------ */

function ToranArt({ kind }: { kind: number }) {
  const k = kind % 6;
  const band = <rect x="30" y="40" width="140" height="10" rx="3" fill={F} fillOpacity="0.5" />;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {band}
      {k === 0 && (<g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${46 + i * 18} 50 Q${38 + i * 18} 78 ${46 + i * 18} 104 Q${54 + i * 18} 78 ${46 + i * 18} 50 Z`} fill={P} fillOpacity={i % 2 === 0 ? 0.75 : 0.5} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        ))}
      </g>)}
      {k === 1 && (<g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={52 + i * 24} y1="50" x2={52 + i * 24} y2="52" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
            {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={52 + i * 24} cy={58 + j * 14} r="5" fill={P} fillOpacity={j % 2 === 0 ? 0.85 : 0.55} />)}
          </g>
        ))}
      </g>)}
      {k === 2 && (<g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          i % 2 === 0
            ? <ellipse key={i} cx={44 + i * 19} cy="86" rx="7" ry="34" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
            : <g key={i}><line x1={44 + i * 19} y1="50" x2={44 + i * 19} y2="100" stroke={F} strokeOpacity="0.5" strokeWidth="2" /><circle cx={44 + i * 19} cy="106" r="7" fill={P} fillOpacity="0.85" /></g>
        ))}
      </g>)}
      {k === 3 && (<g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <path d={`M${34 + i * 17} 50 L${51 + i * 17} 50 L${42.5 + i * 17} 88 Z`} fill={i % 2 === 0 ? P : M} fillOpacity={i % 2 === 0 ? 0.7 : 1} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1={38 + i * 17} y1="56" x2={47 + i * 17} y2="56" stroke={F} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 2" />
          </g>
        ))}
      </g>)}
      {k === 4 && (<g>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <line x1={52 + i * 24} y1="50" x2={52 + i * 24} y2="92" stroke={F} strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx={52 + i * 24} cy="62" r="3" fill={F} fillOpacity="0.5" />
            <circle cx={52 + i * 24} cy="74" r="3" fill={F} fillOpacity="0.5" />
            <path d={`M${45 + i * 24} 92 L${59 + i * 24} 92 L${55 + i * 24} 106 L${49 + i * 24} 106 Z`} fill={P} fillOpacity="0.8" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx={52 + i * 24} cy="110" r="2.5" fill={F} fillOpacity="0.6" />
          </g>
        ))}
      </g>)}
      {k === 5 && (<g>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <line x1={42 + i * 23} y1="50" x2={42 + i * 23} y2={66 + (i % 3) * 16} stroke={F} strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx={42 + i * 23} cy={74 + (i % 3) * 16} r="9" fill={P} fillOpacity={0.5 + (i % 3) * 0.15} stroke={F} strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 2" />
          </g>
        ))}
      </g>)}
    </svg>
  );
}

const TORANS = [
  { name: "Mango-leaf toran", home: "Front door", note: "Fresh leaves every Friday" },
  { name: "Marigold strings", home: "Pooja room", note: "From the festival" },
  { name: "Banana-stem toran", home: "Wedding hall", note: "Cut at dawn" },
  { name: "Cloth pennants", home: "Ajji's door", note: "Stitched from old silk" },
  { name: "Beads and bells", home: "Balcony door", note: "Rings when it swings" },
  { name: "Wool pom-poms", home: "Kids' room", note: "Chinnu picked the colours" },
];

export function DoorToransGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Door torans gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Torans on the doors</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{TORANS.length} doorways, each dressed its own way</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TORANS.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <ToranArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{t.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{t.home} · {t.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 78. GrindingStonesGallery - grinding stones with distinct shapes    */
/* ------------------------------------------------------------------ */

function StoneArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="46" y="128" width="108" height="16" rx="4" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="68" y="102" width="64" height="18" rx="9" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="126" rx="20" ry="4" fill={P} fillOpacity="0.5" />
      </g>)}
      {k === 1 && (<g>
        <path d="M66 92 Q66 150 100 150 Q134 150 134 92" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="92" rx="34" ry="9" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="92" y="52" width="13" height="52" rx="6" transform="rotate(14 100 80)" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <ellipse cx="100" cy="126" rx="58" ry="13" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="98" r="17" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="92" r="5" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <ellipse cx="100" cy="126" rx="52" ry="12" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="106" rx="52" ry="11" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <line x1="100" y1="102" x2="142" y2="78" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <circle cx="146" cy="76" r="6" fill={P} fillOpacity="0.8" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 4 && (<g>
        <rect x="58" y="66" width="84" height="88" rx="8" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="92" rx="30" ry="10" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="100" y1="66" x2="100" y2="92" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <circle cx="124" cy="122" r="5" fill={P} fillOpacity="0.85" />
        <line x1="70" y1="154" x2="70" y2="164" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="130" y1="154" x2="130" y2="164" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
      {k === 5 && (<g>
        <ellipse cx="100" cy="126" rx="44" ry="11" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="94" cy="112" r="14" fill={P} fillOpacity="0.6" />
        <line x1="122" y1="100" x2="142" y2="70" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <circle cx="94" cy="112" r="5" fill={P} fillOpacity="0.85" />
      </g>)}
    </svg>
  );
}

const STONES = [
  { name: "Ammi kallu", use: "Chutneys, masala", note: "Inherited from Ajji" },
  { name: "Ural", use: "Pounding spices", note: "Neem wood pestle" },
  { name: "Ragada", use: "Mirchi pachadi", note: "Hand stone in the groove" },
  { name: "Chakki", use: "Wheat to atta", note: "Sunday morning sound" },
  { name: "Wet grinder", use: "Dosa batter", note: "Drum out, stone washed" },
  { name: "Sandal stone", use: "Sandal paste", note: "Kept in the pooja shelf" },
];

export function GrindingStonesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Grinding stones gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Stones of the kitchen</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STONES.length} stones, each older than the mixer</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {STONES.map((s, i) => (
          <figure key={s.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <StoneArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{s.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{s.use} · {s.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 79. WaterPotsGallery - water pots with distinct silhouettes         */
/* ------------------------------------------------------------------ */

function PotArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M68 92 Q52 152 100 156 Q148 152 132 92" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="90" rx="32" ry="9" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="88" rx="20" ry="5" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 1 && (<g>
        <circle cx="100" cy="126" r="30" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="93" y="58" width="14" height="48" rx="6" fill={P} fillOpacity="0.65" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="58" rx="12" ry="4" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <circle cx="94" cy="122" r="27" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M116 106 Q142 96 140 70" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="5" />
        <path d="M76 100 Q94 82 112 100" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <ellipse cx="94" cy="98" rx="14" ry="5" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <path d="M74 98 L126 98 L118 148 L82 148 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M118 100 Q138 92 140 74" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <ellipse cx="100" cy="96" rx="24" ry="6" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="88" r="5" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 4 && (<g>
        <path d="M64 106 Q58 152 100 154 Q142 152 136 106 Q120 120 100 120 Q80 120 64 106 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="104" rx="22" ry="7" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M78 132 Q100 142 122 132" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <circle cx="100" cy="124" r="30" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="96" rx="27" ry="8" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="88" r="5" fill={F} fillOpacity="0.6" />
        <path d="M70 116 Q60 124 70 132 M130 116 Q140 124 130 132" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
    </svg>
  );
}

const POTS = [
  { name: "Mud matka", use: "Kitchen water", note: "Cool without a fridge" },
  { name: "Surahi", use: "Bedside water", note: "Long neck, slow pour" },
  { name: "Steel sombu", use: "Puja water", note: "Polished every week" },
  { name: "Copper gangotri", use: "Abhishekam", note: "From the wedding set" },
  { name: "Handi", use: "Curd setting", note: "Sets thick by morning" },
  { name: "Kudam with lid", use: "Festival water", note: "Mango leaves on top" },
];

export function WaterPotsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Water pots gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Pots of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{POTS.length} pots, each with its own water</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {POTS.map((p, i) => (
          <figure key={p.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <PotArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{p.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{p.use} · {p.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 80. BroomsGallery - brooms with distinct silhouettes                */
/* ------------------------------------------------------------------ */

function BroomArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <line x1="100" y1="36" x2="100" y2="86" stroke={F} strokeOpacity="0.6" strokeWidth="4" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M100 92 Q${84 + i * 5.5} 124 ${62 + i * 12.5} 152`} fill="none" stroke={P} strokeOpacity={i === 3 ? 0.85 : 0.5} strokeWidth="3" />
        ))}
        <rect x="90" y="84" width="20" height="10" rx="3" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 1 && (<g>
        <line x1="100" y1="36" x2="100" y2="76" stroke={F} strokeOpacity="0.6" strokeWidth="4" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
          <line key={i} x1={78 + i * 4.4} y1="86" x2={76 + i * 4.8} y2="148" stroke={P} strokeOpacity="0.6" strokeWidth="2" />
        ))}
        <rect x="74" y="88" width="52" height="7" rx="3" fill={F} fillOpacity="0.5" />
        <rect x="74" y="104" width="52" height="7" rx="3" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 2 && (<g>
        <line x1="56" y1="156" x2="132" y2="62" stroke={F} strokeOpacity="0.6" strokeWidth="4" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="134" y1="60" x2={152 + i * 2} y2={40 + i * 8} stroke={P} strokeOpacity="0.6" strokeWidth="2.5" />
        ))}
        <path d="M150 44 Q166 40 172 52 M152 58 Q170 56 176 68" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <path d="M60 108 L108 108 L100 136 L66 136 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="84" y1="108" x2="84" y2="96" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <rect x="112" y="96" width="34" height="14" rx="4" fill={F} fillOpacity="0.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={116 + i * 6.5} y1="110" x2={114 + i * 6.5} y2="136" stroke={P} strokeOpacity="0.65" strokeWidth="2.5" />
        ))}
      </g>)}
      {k === 4 && (<g>
        <rect x="94" y="42" width="12" height="52" rx="5" fill={F} fillOpacity="0.55" />
        <rect x="64" y="94" width="72" height="18" rx="5" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <line key={i} x1={72 + i * 8} y1="112" x2={72 + i * 8} y2="142" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        ))}
      </g>)}
      {k === 5 && (<g>
        <line x1="100" y1="36" x2="100" y2="80" stroke={F} strokeOpacity="0.6" strokeWidth="4" />
        <rect x="72" y="80" width="56" height="14" rx="4" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${78 + i * 7.5} 94 L${74 + i * 8.5} 148`} stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        ))}
      </g>)}
    </svg>
  );
}

const BROOMS = [
  { name: "Phool jhadu", use: "Pooja room", note: "Soft grass, no dust line" },
  { name: "Coconut-stick broom", use: "Front yard", note: "Wet leaves too" },
  { name: "Ceiling broom", use: "Cobweb corners", note: "Out before Deepavali" },
  { name: "Hand brush set", use: "Sills and shelves", note: "Dustpan clipped on" },
  { name: "Bathroom brush", use: "Floor scrub", note: "Monday with soapnut" },
  { name: "Terrace broom", use: "Drying yard", note: "Hard bristles, fast" },
];

export function BroomsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Brooms gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Brooms behind the door</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BROOMS.length} brooms, one for each floor</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BROOMS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BroomArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.use} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 81. HandFansGallery - hand fans with distinct silhouettes           */
/* ------------------------------------------------------------------ */

function FanArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M100 52 Q142 62 136 108 Q130 146 100 150 Q70 146 64 108 Q58 62 100 52 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="100" y1="150" x2={72 + i * 14} y2={62 + Math.abs(i - 2) * 6} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />)}
        <rect x="96" y="148" width="8" height="24" rx="3" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 1 && (<g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 62 + i * 12.5;
          return (<g key={i}>
            <line x1="100" y1="150" x2={x} y2="82" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
            <ellipse cx={x} cy="74" rx="8" ry="13" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
            <circle cx={x} cy="74" r="3.5" fill={P} fillOpacity="0.9" />
          </g>);
        })}
        <rect x="96" y="148" width="8" height="22" rx="3" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 2 && (<g>
        <path d="M78 52 L122 52 L132 130 Q100 142 68 130 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={82 + i * 12} y1="54" x2={74 + i * 18} y2="128" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1={118 - i * 12} y1="54" x2={126 - i * 18} y2="128" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />)}
        <rect x="95" y="134" width="10" height="30" rx="4" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 3 && (<g>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line key={i} x1="100" y1="152" x2={46 + i * 13.5} y2={66 + Math.abs(i - 4) * 7} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        ))}
        <path d="M46 66 Q100 34 154 66" fill="none" stroke={P} strokeOpacity="0.75" strokeWidth="4" />
        <path d="M52 80 Q100 52 148 80" fill="none" stroke={P} strokeOpacity="0.4" strokeWidth="3" />
        <circle cx="100" cy="152" r="5" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 4 && (<g>
        <circle cx="100" cy="92" r="44" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="92" r="44" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="4" strokeDasharray="8 6" />
        <circle cx="100" cy="92" r="20" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="95" y="132" width="10" height="34" rx="4" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 5 && (<g>
        <path d="M100 48 L142 128 L58 128 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1="100" y1="48" x2={66 + i * 23} y2="128" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />)}
        <line x1="74" y1="100" x2="126" y2="100" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="96" y="128" width="8" height="30" rx="3" fill={F} fillOpacity="0.55" />
      </g>)}
    </svg>
  );
}

const FANS = [
  { name: "Palm visiri", use: "Pooja, vibhuti plate", note: "Woven last summer" },
  { name: "Peacock-feather fan", use: "Temple alankaram", note: "Seven feathers" },
  { name: "Bamboo paddle", use: "Kitchen embers", note: "Coals catch fast" },
  { name: "Folding paper fan", use: "Purse, bus rides", note: "Melon print" },
  { name: "Round pankha", use: "Baby's cradle side", note: "Slow and quiet" },
  { name: "Grass fan", use: "Terrace evenings", note: "Smells of rain" },
];

export function HandFansGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Hand fans gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Fans for the power cuts</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{FANS.length} fans, one for each hand</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {FANS.map((f, i) => (
          <figure key={f.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <FanArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{f.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{f.use} · {f.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 82. BasketsGallery - baskets with distinct silhouettes              */
/* ------------------------------------------------------------------ */

function BasketArt({ kind }: { kind: number }) {
  const k = kind % 6;
  const weave = (x1: number, y: number, x2: number, n: number) => (
    <line x1={x1} y1={y} x2={x2} y2={y} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" key={n} />
  );
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M66 84 L134 84 L124 148 L76 148 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[100, 116, 132].map((y, i) => weave(70, y, 130, i))}
        <path d="M78 84 Q78 58 100 58 Q122 58 122 84" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
      </g>)}
      {k === 1 && (<g>
        <ellipse cx="100" cy="112" rx="58" ry="26" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="104" rx="58" ry="26" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${56 + i * 8} ${100 + i * 3} Q100 ${128 + i * 2} ${144 - i * 8} ${100 + i * 3}`} fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />)}
      </g>)}
      {k === 2 && (<g>
        <path d="M74 76 L126 76 L120 152 L80 152 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[96, 116, 136].map((y, i) => weave(77, y, 123, i))}
        <path d="M84 76 Q84 52 100 52 Q116 52 116 76" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M92 76 Q92 60 100 60 Q108 60 108 76" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="68" y="72" width="64" height="80" rx="8" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={82 + (i % 3) * 18} cy={92 + Math.floor(i / 3) * 34} r="5" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />)}
        <rect x="62" y="66" width="76" height="10" rx="5" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 4 && (<g>
        <path d="M58 108 Q100 156 142 108" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="108" rx="42" ry="10" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={76 + i * 12} cy={100 + (i % 2) * 6} r="6" fill={P} fillOpacity="0.8" />)}
        <path d="M70 106 Q100 76 130 106" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 5 && (<g>
        <path d="M76 70 L124 70 L134 140 Q100 154 66 140 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[88, 106, 124].map((y, i) => weave(73, y, 127, i))}
        <ellipse cx="100" cy="70" rx="24" ry="8" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="62" rx="16" ry="6" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
      </g>)}
    </svg>
  );
}

const BASKETS = [
  { name: "Round koodai", use: "Vegetable shopping", note: "Checked weave, strong" },
  { name: "Muram", use: "Winnowing rice", note: "Ajji's wrist flick" },
  { name: "Tall shopping basket", use: "Wednesday market", note: "Two handles, full load" },
  { name: "Laundry basket", use: "Terrace drying", note: "Holes keep it light" },
  { name: "Flower basket", use: "Pooja mornings", note: "Jasmine and kanakambara" },
  { name: "Fish basket", use: "Coastal aunt's gift", note: "Conical, with lid" },
];

export function BasketsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Baskets gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Baskets of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BASKETS.length} baskets, each with its errand</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BASKETS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BasketArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.use} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 83. LanternsGallery - lanterns with distinct silhouettes            */
/* ------------------------------------------------------------------ */

function LanternArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <ellipse cx="100" cy="128" rx="30" ry="22" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="84" y="70" width="32" height="42" rx="10" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="76" y1="130" x2="76" y2="66" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <line x1="124" y1="130" x2="124" y2="66" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M76 66 Q100 48 124 66" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M100 108 Q96 100 100 92 Q104 100 100 108 Z" fill={P} fillOpacity="0.9" />
      </g>)}
      {k === 1 && (<g>
        <path d="M76 130 Q70 92 84 78 L116 78 Q130 92 124 130 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="132" rx="28" ry="7" fill={F} fillOpacity="0.45" />
        <ellipse cx="100" cy="76" rx="18" ry="5" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M82 76 Q82 48 100 48 Q118 48 118 76" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <line x1="90" y1="80" x2="90" y2="126" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <line x1="110" y1="80" x2="110" y2="126" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <rect x="70" y="62" width="60" height="80" rx="6" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <line x1="100" y1="62" x2="100" y2="142" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <line x1="70" y1="102" x2="130" y2="102" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="92" y="112" width="16" height="24" rx="2" fill={P} fillOpacity="0.6" />
        <path d="M100 112 Q96 104 100 96 Q104 104 100 112 Z" fill={P} fillOpacity="0.9" />
        <path d="M84 62 Q84 44 100 44 Q116 44 116 62" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 3 && (<g>
        <ellipse cx="100" cy="100" rx="42" ry="48" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[-28, -14, 0, 14, 28].map((dx) => <path key={dx} d={`M${100 + dx} 58 Q${100 + dx * 1.5} 100 ${100 + dx} 142`} fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />)}
        <rect x="88" y="48" width="24" height="8" rx="3" fill={F} fillOpacity="0.5" />
        <rect x="88" y="144" width="24" height="8" rx="3" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 4 && (<g>
        <path d="M100 44 L112 78 L148 78 L119 100 L130 136 L100 114 L70 136 L81 100 L52 78 L88 78 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="96" r="10" fill={P} fillOpacity="0.85" />
        <line x1="100" y1="28" x2="100" y2="44" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <rect x="72" y="86" width="56" height="56" rx="4" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M72 86 L100 62 L128 86" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="94" y="50" width="12" height="14" rx="2" fill={F} fillOpacity="0.5" />
        <path d="M100 130 Q96 122 100 114 Q104 122 100 130 Z" fill={P} fillOpacity="0.9" />
        <line x1="72" y1="100" x2="128" y2="100" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
    </svg>
  );
}

const LANTERNS = [
  { name: "Petromax", home: "Shop awning", note: "Hisses bright" },
  { name: "Hurricane lantern", home: "Power-cut regular", note: "Glass wiped weekly" },
  { name: "Candle lantern", home: "Balcony nights", note: "One candle, one hour" },
  { name: "Paper lantern", home: "Deepavali balcony", note: "Ribbed globe" },
  { name: "Star lantern", home: "Window in December", note: "Aunt sends one yearly" },
  { name: "Barn lantern", home: "Godown shelf", note: "Square, with a vent" },
];

export function LanternsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Lanterns gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Lanterns in the loft</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LANTERNS.length} lanterns, each lit once a year</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LANTERNS.map((l, i) => (
          <figure key={l.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <LanternArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{l.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{l.home} · {l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 84. StovesGallery - stoves with distinct silhouettes                */
/* ------------------------------------------------------------------ */

function StoveArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="70" y="92" width="60" height="48" rx="8" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="88" rx="26" ry="8" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={80 + i * 13} y1="80" x2={80 + i * 13} y2="68" stroke={F} strokeOpacity="0.55" strokeWidth="3" />)}
        <circle cx="122" cy="116" r="6" fill={P} fillOpacity="0.85" />
      </g>)}
      {k === 1 && (<g>
        <rect x="60" y="96" width="80" height="34" rx="6" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="96" rx="20" ry="7" fill={M} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={84 + i * 11} y1="89" x2={84 + i * 11} y2="78" stroke={F} strokeOpacity="0.55" strokeWidth="3" />)}
        <circle cx="128" cy="113" r="5" fill={P} fillOpacity="0.85" />
        <line x1="66" y1="130" x2="66" y2="140" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="134" y1="130" x2="134" y2="140" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
      {k === 2 && (<g>
        <path d="M72 78 L128 78 L122 144 L78 144 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={84 + (i % 3) * 16} cy={100 + Math.floor(i / 3) * 24} r="4" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />)}
        <ellipse cx="100" cy="78" rx="28" ry="7" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${88 + i * 12} 70 Q${90 + i * 12} 62 ${88 + i * 12} 56`} fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />)}
      </g>)}
      {k === 3 && (<g>
        <rect x="56" y="84" width="88" height="52" rx="8" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="92" cy="110" r="18" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <circle cx="92" cy="110" r="10" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        {[0, 1, 2].map((i) => <rect key={i} x={122 + i * 7} y="102" width="4" height="16" rx="2" fill={F} fillOpacity="0.5" />)}
      </g>)}
      {k === 4 && (<g>
        <rect x="64" y="88" width="72" height="54" rx="6" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <path d="M64 124 Q88 108 88 142 L64 142 Z" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="106" cy="84" rx="22" ry="8" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="128" y1="88" x2="142" y2="66" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
      {k === 5 && (<g>
        <rect x="86" y="96" width="28" height="44" rx="8" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="80" y="82" width="40" height="12" rx="4" fill={F} fillOpacity="0.5" />
        {[0, 1, 2].map((i) => <line key={i} x1={88 + i * 12} y1="82" x2={88 + i * 12} y2="72" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />)}
        <path d="M100 72 Q96 64 100 58 Q104 64 100 72 Z" fill={P} fillOpacity="0.9" />
      </g>)}
    </svg>
  );
}

const STOVES = [
  { name: "Kerosene stove", use: "Festival bulk cooking", note: "Pumped twice" },
  { name: "Single-burner gas", use: "Hostel room", note: "Cylinder under the cot" },
  { name: "Sigri", use: "Slow coal simmer", note: "Saaru tastes better" },
  { name: "Induction cooktop", use: "New flat", note: "Milk in two minutes" },
  { name: "Wood aduppu", use: "Village kitchen", note: "Smoke through the tiles" },
  { name: "Camping stove", use: "Trek bag", note: "Tea on the hill" },
];

export function StovesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Stoves gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Stoves across the family</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STOVES.length} ways to boil milk</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {STOVES.map((s, i) => (
          <figure key={s.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <StoveArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{s.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{s.use} · {s.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 85. TelephonesGallery - telephones with distinct silhouettes        */
/* ------------------------------------------------------------------ */

function PhoneArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M66 100 Q66 148 100 148 Q134 148 134 100 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="122" r="20" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="122" r="7" fill={P} fillOpacity="0.7" />
        <rect x="62" y="80" width="76" height="16" rx="8" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 1 && (<g>
        <rect x="62" y="96" width="66" height="52" rx="8" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => <circle key={`${i}-${j}`} cx={84 + j * 14} cy={106 + i * 11} r="3" fill={F} fillOpacity="0.5" />))}
        <rect x="128" y="84" width="18" height="72" rx="9" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 2 && (<g>
        <rect x="78" y="130" width="44" height="18" rx="6" fill={F} fillOpacity="0.45" />
        <rect x="88" y="46" width="24" height="92" rx="10" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="64" r="6" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        {[0, 1, 2].map((i) => <circle key={i} cx="100" cy={96 + i * 12} r="3" fill={F} fillOpacity="0.5" />)}
      </g>)}
      {k === 3 && (<g>
        <rect x="66" y="52" width="68" height="96" rx="8" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <rect x="78" y="64" width="30" height="18" rx="3" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="78" y="90" width="20" height="6" rx="3" fill={F} fillOpacity="0.55" />
        <rect x="112" y="62" width="14" height="70" rx="7" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 4 && (<g>
        <rect x="80" y="50" width="40" height="100" rx="8" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="87" y="58" width="26" height="20" rx="2" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        {[0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => <circle key={`${i}-${j}`} cx={91 + j * 9} cy={88 + i * 12} r="2.5" fill={F} fillOpacity="0.5" />))}
      </g>)}
      {k === 5 && (<g>
        <rect x="68" y="60" width="64" height="84" rx="10" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="82" r="8" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1].map((i) => [0, 1, 2].map((j) => <circle key={`${i}-${j}`} cx={88 + j * 12} cy={104 + i * 14} r="4" fill={P} fillOpacity="0.75" />))}
        <line x1="100" y1="46" x2="100" y2="60" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
    </svg>
  );
}

const PHONES = [
  { name: "Rotary dial", place: "Hall side table", note: "Still works" },
  { name: "Push-button landline", place: "Office room", note: "BSNL, twenty years" },
  { name: "Cordless", place: "Kitchen wall", note: "Walks around the house" },
  { name: "PCO coin phone", place: "Bus stand memory", note: "One rupee a minute" },
  { name: "Candybar mobile", place: "Drawer relic", note: "Snake champion" },
  { name: "Intercom", place: "Apartment gate", note: "Buzzes twice for us" },
];

export function TelephonesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Telephones gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Phones the house has known</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{PHONES.length} handsets, one number unchanged</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PHONES.map((p, i) => (
          <figure key={p.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <PhoneArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{p.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{p.place} · {p.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 86. BellsGallery - bells with distinct silhouettes                  */
/* ------------------------------------------------------------------ */

function BellArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <line x1="100" y1="36" x2="100" y2="52" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <path d="M76 120 Q72 70 100 62 Q128 70 124 120 L132 132 L68 132 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="142" r="7" fill={F} fillOpacity="0.6" />
        <path d="M84 100 Q100 92 116 100" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
      {k === 1 && (<g>
        <path d="M68 122 Q68 88 100 86 Q132 88 132 122 Z" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="60" y="122" width="80" height="8" rx="4" fill={F} fillOpacity="0.55" />
        <circle cx="100" cy="80" r="6" fill={F} fillOpacity="0.6" />
        <rect x="132" y="98" width="22" height="10" rx="5" fill={P} fillOpacity="0.75" />
      </g>)}
      {k === 2 && (<g>
        <rect x="94" y="48" width="12" height="40" rx="5" fill={F} fillOpacity="0.55" />
        <path d="M80 130 Q78 96 100 92 Q122 96 120 130 L128 140 L72 140 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="148" r="5" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 3 && (<g>
        <rect x="70" y="70" width="60" height="70" rx="12" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="100" cy="96" r="12" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="100" cy="96" r="4" fill={F} fillOpacity="0.6" />
        <path d="M84 122 L116 122 M88 130 L112 130" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
      </g>)}
      {k === 4 && (<g>
        <path d="M100 48 L100 62" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <path d="M100 62 Q126 70 124 108 L136 130 L64 130 L76 108 Q74 70 100 62 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M70 124 Q100 116 130 124" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <circle cx="100" cy="140" r="6" fill={F} fillOpacity="0.6" />
        <circle cx="100" cy="52" r="5" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 5 && (<g>
        <path d="M76 76 L124 76 L132 124 Q100 138 68 124 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="88" y="58" width="24" height="18" rx="4" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="100" cy="134" r="5" fill={F} fillOpacity="0.6" />
        <line x1="80" y1="96" x2="120" y2="96" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      </g>)}
    </svg>
  );
}

const BELLS = [
  { name: "Temple bell", place: "Garbhagudi door", note: "Ring before you enter" },
  { name: "Cycle bell", place: "Hero handlebar", note: "Tring tring" },
  { name: "School hand bell", place: "Principal's room", note: "Period change" },
  { name: "Door bell", place: "Front door", note: "Two short presses" },
  { name: "Pooja ghanta", place: "Pooja room", note: "Aarti at seven" },
  { name: "Cowbell", place: "Gowri's neck", note: "Heard from the field" },
];

export function BellsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Bells gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Bells with their own sound</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BELLS.length} bells, each one recognisable</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BELLS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BellArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.place} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 87. ChairsGallery - chairs and stools with distinct silhouettes     */
/* ------------------------------------------------------------------ */

function ChairArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M70 96 L130 96 L126 110 L74 110 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="72" y="46" width="56" height="50" rx="8" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={82 + i * 12} y1="54" x2={82 + i * 12} y2="90" stroke={F} strokeOpacity="0.3" strokeWidth="2" />)}
        <line x1="78" y1="110" x2="74" y2="150" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />
        <line x1="122" y1="110" x2="126" y2="150" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />
      </g>)}
      {k === 1 && (<g>
        <line x1="76" y1="150" x2="116" y2="96" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />
        <line x1="124" y1="150" x2="84" y2="96" stroke={F} strokeOpacity="0.5" strokeWidth="3.5" />
        <rect x="72" y="88" width="56" height="10" rx="4" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="118" y="44" width="12" height="48" rx="5" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M76 150 L84 92 L120 84 L126 150" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <path d="M84 92 L72 52 L88 48 L120 84" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M70 100 L130 92" stroke={P} strokeOpacity="0.85" strokeWidth="5" />
        <path d="M70 100 L130 92" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="54" y="96" width="92" height="12" rx="3" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="62" y1="108" x2="58" y2="134" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <line x1="138" y1="108" x2="142" y2="134" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <line x1="78" y1="108" x2="76" y2="134" stroke={F} strokeOpacity="0.4" strokeWidth="3" />
        <line x1="122" y1="108" x2="124" y2="134" stroke={F} strokeOpacity="0.4" strokeWidth="3" />
      </g>)}
      {k === 4 && (<g>
        <path d="M74 96 Q74 50 100 50 Q126 50 126 96" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={82 + i * 12} y1="58" x2={82 + i * 12} y2="92" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />)}
        <rect x="72" y="96" width="56" height="12" rx="5" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="78" y1="108" x2="76" y2="148" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="122" y1="108" x2="124" y2="148" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
      {k === 5 && (<g>
        <ellipse cx="100" cy="88" rx="34" ry="10" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <line x1="100" y1="98" x2="100" y2="146" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <line x1="100" y1="98" x2="76" y2="144" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="100" y1="98" x2="124" y2="144" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <ellipse cx="100" cy="148" rx="30" ry="5" fill={F} fillOpacity="0.25" />
      </g>)}
    </svg>
  );
}

const CHAIRS = [
  { name: "Plastic monobloc", place: "Function hall", note: "Stacks of fifty" },
  { name: "Folding chair", place: "Store room", note: "Out for guests" },
  { name: "Easy chair", place: "Ajja's corner", note: "Arms stretched long" },
  { name: "Wooden pida", place: "Kitchen floor", note: "Amma's cutting seat" },
  { name: "Cane chair", place: "Veranda", note: "Re-caned last year" },
  { name: "Round stool", place: "Pooja shelf side", note: "Three legs, no wobble" },
];

export function ChairsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Chairs gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Seats of the house</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{CHAIRS.length} seats, each with its person</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CHAIRS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <ChairArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{c.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{c.place} · {c.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 88. LeafPlatesGallery - plates and leaves with distinct silhouettes */
/* ------------------------------------------------------------------ */

function PlateArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M40 100 Q60 58 160 84 Q150 138 40 100 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M48 99 Q100 88 154 87" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${64 + i * 20} ${94 - i * 1.5} L${68 + i * 20} ${104 - i * 2}`} stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />)}
      </g>)}
      {k === 1 && (<g>
        <rect x="52" y="72" width="96" height="60" rx="10" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <line x1="86" y1="72" x2="86" y2="132" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <line x1="120" y1="72" x2="120" y2="132" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <ellipse cx="100" cy="102" rx="52" ry="34" fill="none" stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M60 76 L140 76 L134 128 Q100 140 66 128 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M60 76 L100 96 L140 76" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <line x1="100" y1="96" x2="100" y2="132" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
      </g>)}
      {k === 3 && (<g>
        <circle cx="100" cy="106" r="44" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="106" r="34" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="82" cy="92" r="9" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="106" cy="86" r="9" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="118" cy="108" r="9" fill={P} fillOpacity="0.7" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 4 && (<g>
        <circle cx="100" cy="104" r="44" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="104" r="28" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="100" cy="104" r="16" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
      {k === 5 && (<g>
        <ellipse cx="100" cy="106" rx="46" ry="30" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="102" rx="46" ry="30" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="100" rx="30" ry="18" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <ellipse cx="100" cy="100" rx="14" ry="8" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
    </svg>
  );
}

const PLATES = [
  { name: "Banana leaf", use: "Festival meals", note: "Tip away from you" },
  { name: "Steel partition plate", use: "Everyday meals", note: "Three katories worth" },
  { name: "Areca leaf plate", use: "Function disposal", note: "Composts in weeks" },
  { name: "Silver thali", use: "Aarti days", note: "From the wedding" },
  { name: "Melamine plate", use: "Kids' dinner", note: "Unbreakable" },
  { name: "Brass plate", use: "Pathyam days", note: "Tinned inside" },
];

export function LeafPlatesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Leaf plates gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">What the meal sits on</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{PLATES.length} plates, each with its occasion</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {PLATES.map((p, i) => (
          <figure key={p.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <PlateArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{p.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{p.use} · {p.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 89. FootwearGallery - footwear with distinct silhouettes            */
/* ------------------------------------------------------------------ */

function FootArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M100 58 C74 58 62 84 62 106 C62 130 78 152 100 152 C122 152 138 130 138 106 C138 84 126 58 100 58 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M100 118 L82 84 M100 118 L118 84" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        <circle cx="100" cy="118" r="4" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 1 && (<g>
        <path d="M58 118 Q100 102 142 118 L142 132 Q100 118 58 132 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="82" cy="112" r="6" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="2.5" />
        <path d="M82 112 L104 106 L122 112" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M62 124 Q100 112 138 124" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 3" />
      </g>)}
      {k === 2 && (<g>
        <path d="M62 128 L62 104 Q62 88 80 88 L96 88 Q112 88 118 100 L138 110 Q146 114 146 122 L146 128 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2].map((i) => <line key={i} x1={92 + i * 9} y1={92 + i * 4} x2={102 + i * 9} y2={88 + i * 4} stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />)}
        <line x1="62" y1="120" x2="146" y2="120" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
      {k === 3 && (<g>
        <path d="M58 132 L58 112 Q58 92 78 92 L94 92 Q112 92 122 104 L144 112 Q152 116 152 124 L152 132 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M58 126 Q104 118 152 126" fill="none" stroke={M} strokeWidth="6" />
        <path d="M58 126 Q104 118 152 126" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        {[0, 1, 2].map((i) => <line key={i} x1={96 + i * 10} y1={96 + i * 3} x2={106 + i * 10} y2={92 + i * 3} stroke={M} strokeWidth="3" />)}
      </g>)}
      {k === 4 && (<g>
        <path d="M58 116 Q100 102 142 116 L142 138 Q100 124 58 138 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
        <path d="M82 112 L86 88 M120 110 L114 86" stroke={F} strokeOpacity="0.6" strokeWidth="4.5" />
        <rect x="110" y="82" width="11" height="8" rx="2" fill="none" stroke={F} strokeOpacity="0.65" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <path d="M70 132 L70 72 Q70 60 82 60 L96 60 Q104 60 108 72 L120 102 L142 110 Q150 114 150 124 L150 132 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={86 + (i % 2) * 8} cy={76 + i * 10} r="2.5" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="1" />)}
        <path d="M108 74 Q120 90 122 104" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
    </svg>
  );
}

const FOOTWEAR = [
  { name: "Hawai chappal", owner: "Everyone", note: "By the door" },
  { name: "Kolhapuri", owner: "Appa", note: "Softened with use" },
  { name: "School shoe", owner: "Chinnu", note: "Polished Sunday night" },
  { name: "Sports shoe", owner: "Akka", note: "Morning walk pair" },
  { name: "Leather sandal", owner: "Ajja", note: "Buckle half loose" },
  { name: "Canvas high-top", owner: "College", note: "Washed, drying" },
];

export function FootwearGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Footwear gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Footwear at the door</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{FOOTWEAR.length} pairs, one per person</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {FOOTWEAR.map((f, i) => (
          <figure key={f.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <FootArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{f.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{f.owner} · {f.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 90. LaddersGallery - ladders with distinct silhouettes              */
/* ------------------------------------------------------------------ */

function LadderArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <line x1="72" y1="44" x2="60" y2="160" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <line x1="124" y1="44" x2="112" y2="160" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={69 - i * 2} y1={62 + i * 22} x2={121 - i * 2} y2={62 + i * 22} stroke={P} strokeOpacity="0.7" strokeWidth="3.5" />)}
      </g>)}
      {k === 1 && (<g>
        <line x1="84" y1="48" x2="60" y2="158" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <line x1="84" y1="48" x2="104" y2="158" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <line x1="118" y1="48" x2="100" y2="158" stroke={F} strokeOpacity="0.35" strokeWidth="4" />
        <line x1="118" y1="48" x2="140" y2="158" stroke={F} strokeOpacity="0.35" strokeWidth="4" />
        {[0, 1, 2].map((i) => <line key={i} x1={78 - i * 6} y1={80 + i * 28} x2={92 + i * 4} y2={80 + i * 28} stroke={P} strokeOpacity="0.7" strokeWidth="3" />)}
        <rect x="78" y="40" width="46" height="10" rx="4" fill={P} fillOpacity="0.6" />
      </g>)}
      {k === 2 && (<g>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="72" y1={52 + i * 24} x2="128" y2={52 + i * 24} stroke={P} strokeOpacity="0.7" strokeWidth="4.5" />)}
        <path d="M86 32 Q68 98 86 162" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        <path d="M114 32 Q132 98 114 162" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
      </g>)}
      {k === 3 && (<g>
        <line x1="70" y1="60" x2="70" y2="158" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <line x1="130" y1="158" x2="112" y2="60" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <rect x="66" y="56" width="52" height="10" rx="4" fill={P} fillOpacity="0.6" />
        {[0, 1, 2].map((i) => <rect key={i} x="70" y={90 + i * 26} width={20 + i * 12} height="9" rx="3" fill={P} fillOpacity={0.7 - i * 0.15} />)}
      </g>)}
      {k === 4 && (<g>
        <line x1="76" y1="52" x2="76" y2="160" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <line x1="116" y1="52" x2="116" y2="160" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <line x1="88" y1="36" x2="88" y2="120" stroke={F} strokeOpacity="0.35" strokeWidth="3.5" />
        <line x1="128" y1="36" x2="128" y2="120" stroke={F} strokeOpacity="0.35" strokeWidth="3.5" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1="76" y1={64 + i * 22} x2="116" y2={64 + i * 22} stroke={P} strokeOpacity="0.7" strokeWidth="3" />)}
        {[0, 1, 2].map((i) => <line key={i} x1="88" y1={46 + i * 26} x2="128" y2={46 + i * 26} stroke={P} strokeOpacity="0.45" strokeWidth="3" />)}
      </g>)}
      {k === 5 && (<g>
        <line x1="76" y1="40" x2="70" y2="158" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        <line x1="120" y1="40" x2="114" y2="158" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <line x1={74 - i} y1={54 + i * 19} x2={118 - i} y2={54 + i * 19} stroke={P} strokeOpacity="0.7" strokeWidth="3" />
            <circle cx={74 - i} cy={54 + i * 19} r="2.5" fill={F} fillOpacity="0.5" />
            <circle cx={118 - i} cy={54 + i * 19} r="2.5" fill={F} fillOpacity="0.5" />
          </g>
        ))}
      </g>)}
    </svg>
  );
}

const LADDERS = [
  { name: "Wooden ladder", use: "Loft access", note: "Grandfather made" },
  { name: "Folding ladder", use: "Bulb changes", note: "Clicks open" },
  { name: "Rope ladder", use: "Kids' tree", note: "Knotted rungs" },
  { name: "Step stool", use: "Kitchen shelf", note: "Three steps" },
  { name: "Extension ladder", use: "Gutter cleaning", note: "Two sections" },
  { name: "Bamboo ladder", use: "Village well", note: "Lashed tight" },
];

export function LaddersGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Ladders gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Ladders for every height</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LADDERS.length} ladders, one shared with the lane</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LADDERS.map((l, i) => (
          <figure key={l.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <LadderArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{l.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{l.use} · {l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 91. BicyclesGallery - bicycles with distinct silhouettes            */
/* ------------------------------------------------------------------ */

function BicycleArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <circle cx="64" cy="138" r="28" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="142" cy="138" r="28" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M64 138 L92 100 L126 100 L142 138 M92 100 L104 138 L64 138 M104 138 L126 100" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />
        <path d="M86 94 L98 94 M126 100 L132 88 L142 88" stroke={F} strokeOpacity="0.6" strokeWidth="3" fill="none" />
      </g>)}
      {k === 1 && (<g>
        <circle cx="64" cy="138" r="26" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="140" cy="138" r="26" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M64 138 L96 136 Q110 134 116 108 L140 138 M96 136 L92 100" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />
        <path d="M86 94 L98 94 M116 108 L122 92" stroke={F} strokeOpacity="0.6" strokeWidth="3" fill="none" />
        <rect x="118" y="96" width="20" height="14" rx="2" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <circle cx="72" cy="142" r="20" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="128" cy="142" r="20" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="150" cy="150" r="8" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
        <path d="M72 142 L92 112 L118 112 L128 142 M92 112 L98 142 L72 142" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />
        <path d="M88 106 L100 106 M118 112 L124 100 L132 100" stroke={F} strokeOpacity="0.6" strokeWidth="3" fill="none" />
      </g>)}
      {k === 3 && (<g>
        <circle cx="62" cy="140" r="30" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="5" />
        <circle cx="144" cy="140" r="30" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="5" />
        <path d="M62 140 L86 104 L120 112 L144 140 M86 104 L104 140 L62 140 M104 140 L120 112" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3.5" />
        <path d="M80 98 L94 98 M120 112 L126 96 L142 96" stroke={F} strokeOpacity="0.6" strokeWidth="3.5" fill="none" />
      </g>)}
      {k === 4 && (<g>
        <circle cx="52" cy="138" r="26" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <circle cx="150" cy="138" r="26" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M52 138 L78 100 L98 100 L118 100 L138 100 L150 138 M78 100 L88 138 M118 100 L108 138" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="3" />
        <path d="M72 94 L84 94 M112 94 L124 94 M138 100 L144 88 L154 88" stroke={F} strokeOpacity="0.6" strokeWidth="3" fill="none" />
      </g>)}
      {k === 5 && (<g>
        <circle cx="70" cy="146" r="18" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <circle cx="134" cy="146" r="18" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <path d="M70 146 L88 118 L116 118 L134 146 M88 118 L96 146 L70 146" fill="none" stroke={P} strokeOpacity="0.85" strokeWidth="4" />
        <path d="M82 112 L94 112 M116 118 L124 96 L140 96 M124 96 L128 88" stroke={F} strokeOpacity="0.65" strokeWidth="4" fill="none" />
      </g>)}
    </svg>
  );
}

const BICYCLES = [
  { name: "Roadster", owner: "Ajja", note: "Pump every Sunday" },
  { name: "Step-through", owner: "Amma", note: "Basket in front" },
  { name: "Kids' cycle", owner: "Chinnu", note: "One trainer wheel left" },
  { name: "Gear cycle", owner: "Akka", note: "Gears skip third" },
  { name: "Tandem", owner: "Rented", note: "Beach road, per hour" },
  { name: "BMX", owner: "Cousin's", note: "Jumps off the culvert" },
];

export function BicyclesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Bicycles gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Bicycles by the gate</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BICYCLES.length} cycles, one borrowed</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BICYCLES.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BicycleArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.owner} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 92. CharpaiGallery - cots and seats with distinct silhouettes       */
/* ------------------------------------------------------------------ */

function CotArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="48" y="92" width="104" height="22" rx="3" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={54 + i * 17} y1="92" x2={62 + i * 17} y2="114" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={62 + i * 17} y1="92" x2={54 + i * 17} y2="114" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />)}
        <path d="M54 114 L50 150 M146 114 L150 150 M68 114 L66 146 M132 114 L134 146" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 1 && (<g>
        <rect x="50" y="98" width="100" height="14" rx="6" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M62 112 L78 148 M78 112 L62 148 M122 112 L138 148 M138 112 L122 148" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <line x1="56" y1="130" x2="84" y2="130" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <line x1="116" y1="130" x2="144" y2="130" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <line x1="52" y1="60" x2="52" y2="152" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <line x1="148" y1="60" x2="148" y2="152" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <path d="M52 76 Q100 138 148 76 L148 88 Q100 150 52 88 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="52" cy="72" r="4" fill={F} fillOpacity="0.5" />
        <circle cx="148" cy="72" r="4" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="52" y="104" width="96" height="26" rx="3" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <rect x="52" y="84" width="96" height="14" rx="7" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M58 130 L56 148 M142 130 L144 148" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 4 && (<g>
        <rect x="56" y="70" width="88" height="10" rx="3" fill={P} fillOpacity="0.55" />
        <rect x="56" y="86" width="88" height="10" rx="3" fill={P} fillOpacity="0.45" />
        <rect x="52" y="110" width="96" height="12" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M56 122 L52 150 M144 122 L148 150 M60 70 L58 110 M140 70 L142 110" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 5 && (<g>
        <line x1="48" y1="52" x2="152" y2="52" stroke={F} strokeOpacity="0.5" strokeWidth="4" />
        <path d="M74 52 L70 106 M126 52 L130 106" stroke={F} strokeOpacity="0.6" strokeWidth="2.5" />
        <rect x="62" y="106" width="76" height="14" rx="6" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="66" y="88" width="68" height="16" rx="4" fill={P} fillOpacity="0.35" />
        <circle cx="74" cy="52" r="4" fill={F} fillOpacity="0.5" />
        <circle cx="126" cy="52" r="4" fill={F} fillOpacity="0.5" />
      </g>)}
    </svg>
  );
}

const COTS = [
  { name: "Charpai", use: "Terrace nights", note: "Rope re-woven" },
  { name: "Folding cot", use: "Guests", note: "Closes flat" },
  { name: "Hammock", use: "Mango tree", note: "Afternoons only" },
  { name: "Diwan", use: "Front room", note: "Bolster, faded" },
  { name: "Bench", use: "Under the neem", note: "Paint peeling" },
  { name: "Jhula", use: "Veranda", note: "Chains oiled" },
];

export function CharpaiGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Charpai gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Places to sit a while</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{COTS.length} seats, oldest one on the terrace</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {COTS.map((c, i) => (
          <figure key={c.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <CotArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{c.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{c.use} · {c.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 93. MosquitoNetsGallery - nets with distinct silhouettes            */
/* ------------------------------------------------------------------ */

function NetArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="58" y="56" width="84" height="92" rx="4" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={75 + i * 17} y1="56" x2={75 + i * 17} y2="148" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />)}
        {[0, 1, 2, 3].map((i) => <line key={i} x1="58" y1={75 + i * 20} x2="142" y2={75 + i * 20} stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />)}
      </g>)}
      {k === 1 && (<g>
        <path d="M100 52 L60 84 M100 52 L140 84" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="50" r="4" fill={F} fillOpacity="0.5" />
        <path d="M60 84 L60 132 Q100 148 140 132 L140 84 Q100 100 60 84 Z" fill={P} fillOpacity="0.15" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="56" y="132" width="88" height="14" rx="4" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M70 118 Q70 72 100 72 Q130 72 130 118" fill={P} fillOpacity="0.15" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <ellipse cx="100" cy="118" rx="30" ry="7" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M84 96 Q100 104 116 96" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <path d="M78 126 L74 138 M122 126 L126 138" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="62" y="52" width="76" height="10" rx="3" fill={P} fillOpacity="0.5" />
        <path d="M64 62 L64 144 Q80 138 98 142 L98 62 Z" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M136 62 L136 144 Q120 138 102 142 L102 62 Z" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="98" cy="100" r="2.5" fill={F} fillOpacity="0.6" />
        <circle cx="102" cy="100" r="2.5" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 4 && (<g>
        <path d="M62 120 Q62 76 100 76 Q138 76 138 120 Z" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="120" rx="38" ry="8" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="72" r="5" fill={F} fillOpacity="0.55" />
        <path d="M100 82 L100 112" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
      {k === 5 && (<g>
        <circle cx="100" cy="66" r="7" fill={F} fillOpacity="0.6" />
        <path d="M86 80 Q86 62 100 62 Q114 62 114 80" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M72 142 L74 92 Q76 74 100 74 Q124 74 126 92 L128 142 Z" fill={P} fillOpacity="0.12" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {[0, 1, 2].map((i) => <line key={i} x1={82 + i * 18} y1="86" x2={80 + i * 20} y2="142" stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />)}
      </g>)}
    </svg>
  );
}

const NETS = [
  { name: "Window mesh", use: "Bedroom window", note: "Velcro, one corner loose" },
  { name: "Bed net", use: "Cot, monsoon", note: "Tucked under mattress" },
  { name: "Cradle net", use: "Chinnu's cradle", note: "Folds to a ring" },
  { name: "Door screen", use: "Kitchen door", note: "Magnets click shut" },
  { name: "Food cover", use: "Dining table", note: "Umbrella fold" },
  { name: "Head net", use: "Terrace gardening", note: "Smells of citronella" },
];

export function MosquitoNetsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Mosquito nets gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Nets against the evening hum</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{NETS.length} nets, counted after the first bite</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {NETS.map((n, i) => (
          <figure key={n.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <NetArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{n.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{n.use} · {n.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 94. AlmirahsGallery - storage furniture with distinct silhouettes   */
/* ------------------------------------------------------------------ */

function AlmirahArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="68" y="52" width="64" height="100" rx="4" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <line x1="100" y1="52" x2="100" y2="152" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="76" y="62" width="16" height="34" rx="2" fill={P} fillOpacity="0.25" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="95" cy="104" r="2.5" fill={F} fillOpacity="0.6" />
        <circle cx="105" cy="104" r="2.5" fill={F} fillOpacity="0.6" />
        <path d="M74 152 L72 160 M126 152 L128 160" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
      </g>)}
      {k === 1 && (<g>
        <rect x="62" y="58" width="76" height="94" rx="4" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <line x1="100" y1="58" x2="100" y2="122" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="66" y="126" width="68" height="10" rx="2" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="66" y="139" width="68" height="10" rx="2" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="96" cy="90" r="2.5" fill={F} fillOpacity="0.6" />
        <circle cx="104" cy="90" r="2.5" fill={F} fillOpacity="0.6" />
      </g>)}
      {k === 2 && (<g>
        <rect x="64" y="56" width="72" height="96" rx="3" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <line x1="64" y1={88 + i * 28} x2="136" y2={88 + i * 28} stroke={F} strokeOpacity="0.45" strokeWidth="2" />
            {[0, 1, 2, 3, 4].map((j) => <rect key={j} x={70 + j * 12 + (i % 2) * 4} y={88 + i * 28 - 18} width="8" height="18" rx="1.5" fill={P} fillOpacity={0.35 + (j % 3) * 0.12} />)}
          </g>
        ))}
      </g>)}
      {k === 3 && (<g>
        <path d="M64 92 L64 108 M136 92 L136 108" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <rect x="52" y="84" width="96" height="10" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M74 122 L74 136 M126 122 L126 136" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <rect x="62" y="114" width="76" height="10" rx="3" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="72" y="66" width="10" height="18" rx="1.5" fill={P} fillOpacity="0.45" />
        <rect x="86" y="70" width="10" height="14" rx="1.5" fill={P} fillOpacity="0.35" />
        <circle cx="116" cy="77" r="7" fill={P} fillOpacity="0.4" />
      </g>)}
      {k === 4 && (<g>
        <rect x="58" y="64" width="84" height="80" rx="3" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2].map((i) => <line key={i} x1="58" y1={86 + i * 22} x2="142" y2={78 + i * 22} stroke={P} strokeOpacity="0.6" strokeWidth="4" />)}
        {[0, 1, 2].map((i) => <line key={i} x1="58" y1={90 + i * 22} x2="142" y2={82 + i * 22} stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />)}
      </g>)}
      {k === 5 && (<g>
        <rect x="76" y="88" width="48" height="40" rx="4" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="104" r="7" fill="none" stroke={F} strokeOpacity="0.6" strokeWidth="2.5" />
        <circle cx="100" cy="104" r="2" fill={F} fillOpacity="0.6" />
        <path d="M84 128 L82 136 M116 128 L118 136" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <rect x="88" y="80" width="24" height="6" rx="3" fill={F} fillOpacity="0.4" />
      </g>)}
    </svg>
  );
}

const ALMIRAHS = [
  { name: "Steel almirah", use: "Amma's room", note: "Mirror, slight tilt" },
  { name: "Wooden wardrobe", use: "Guest room", note: "Smells of camphor" },
  { name: "Open bookshelf", use: "Study corner", note: "Two shelves bowing" },
  { name: "Wall shelf", use: "Kitchen", note: "Brackets from the fair" },
  { name: "Shoe rack", use: "By the door", note: "One shelf for chappals" },
  { name: "Locker", use: "Inside the almirah", note: "Key with Ajja" },
];

export function AlmirahsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Almirahs gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Where things are put away</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{ALMIRAHS.length} storage pieces, one lock that sticks</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ALMIRAHS.map((a, i) => (
          <figure key={a.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <AlmirahArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{a.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{a.use} · {a.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 95. WalkingSticksGallery - walking sticks with distinct silhouettes */
/* ------------------------------------------------------------------ */

function StickArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M84 56 Q112 52 112 78 L108 152" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
        <path d="M84 56 Q112 52 112 66" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="108" cy="154" r="4" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 1 && (<g>
        <path d="M92 60 L104 152" stroke={F} strokeOpacity="0.55" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="78" y="50" width="28" height="14" rx="7" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="104" cy="154" r="4" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 2 && (<g>
        <path d="M100 56 L100 116" stroke={F} strokeOpacity="0.55" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M100 116 L82 154 M100 116 L100 156 M100 116 L118 154" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="88" y="48" width="24" height="10" rx="5" fill={P} fillOpacity="0.55" />
        <circle cx="82" cy="156" r="3.5" fill={F} fillOpacity="0.4" />
        <circle cx="100" cy="158" r="3.5" fill={F} fillOpacity="0.4" />
        <circle cx="118" cy="156" r="3.5" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 3 && (<g>
        <path d="M100 52 L104 150" stroke={F} strokeOpacity="0.5" strokeWidth="7" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={95 + i} y1={70 + i * 16} x2={109 + i} y2={70 + i * 16} stroke={P} strokeOpacity="0.85" strokeWidth="3" />)}
        <circle cx="104" cy="152" r="4.5" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 4 && (<g>
        <path d="M98 54 L102 150" stroke={F} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
        <path d="M98 54 Q104 44 112 50" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={94} y={72 + i * 18} width="12" height="7" rx="3" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.3" strokeWidth="1" />)}
        <circle cx="102" cy="152" r="4" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 5 && (<g>
        <path d="M88 66 L96 148" stroke={F} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
        <path d="M112 66 L104 148" stroke={F} strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
        <rect x="82" y="56" width="36" height="12" rx="6" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="92" y="92" width="16" height="8" rx="4" fill={P} fillOpacity="0.5" />
        <circle cx="96" cy="150" r="4" fill={F} fillOpacity="0.4" />
        <circle cx="104" cy="150" r="4" fill={F} fillOpacity="0.4" />
      </g>)}
    </svg>
  );
}

const STICKS = [
  { name: "Crook handle", owner: "Ajja", note: "Evening walks" },
  { name: "T-handle", owner: "Ajji", note: "Fritz, polished" },
  { name: "Tripod stick", owner: "Periappa", note: "Stands on its own" },
  { name: "Bamboo staff", owner: "Uncle", note: "From the estate" },
  { name: "Folding stick", owner: "Travel", note: "Fits the suitcase" },
  { name: "Underarm crutch", owner: "After the sprain", note: "Padding new" },
];

export function WalkingSticksGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Walking sticks gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Sticks by the door frame</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{STICKS.length} sticks, one borrowed and never returned</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {STICKS.map((s, i) => (
          <figure key={s.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <StickArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{s.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{s.owner} · {s.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 96. PadlocksGallery - locks with distinct silhouettes               */
/* ------------------------------------------------------------------ */

function LockArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M84 96 L84 76 Q84 56 100 56 Q116 56 116 76 L116 96" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <rect x="74" y="94" width="52" height="46" rx="8" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="112" r="6" fill={F} fillOpacity="0.55" />
        <rect x="98" y="114" width="4" height="12" rx="2" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 1 && (<g>
        <path d="M88 100 L88 66 Q88 50 100 50 Q112 50 112 66 L112 100" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <rect x="80" y="98" width="40" height="44" rx="5" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="116" r="5" fill={F} fillOpacity="0.55" />
        <rect x="98.5" y="118" width="3" height="10" rx="1.5" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 2 && (<g>
        <path d="M82 98 L82 74 Q82 58 100 58 Q118 58 118 74 L118 98" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <rect x="72" y="96" width="56" height="44" rx="6" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={79 + i * 12} y="106" width="8" height="24" rx="2" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />)}
      </g>)}
      {k === 3 && (<g>
        <circle cx="100" cy="112" r="34" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M88 84 L88 68 Q88 54 100 54 Q112 54 112 68 L112 84" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4" />
        <circle cx="100" cy="108" r="5" fill={F} fillOpacity="0.55" />
        <rect x="98.5" y="110" width="3" height="10" rx="1.5" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 4 && (<g>
        <path d="M78 108 Q78 66 100 66 Q122 66 122 108" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="4.5" />
        <rect x="88" y="104" width="24" height="34" rx="4" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="118" r="4" fill={F} fillOpacity="0.55" />
      </g>)}
      {k === 5 && (<g>
        <rect x="64" y="96" width="72" height="18" rx="9" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="82" cy="105" r="4" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="118" cy="105" r="4" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="92" y="86" width="16" height="30" rx="3" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M70 96 L70 82 M130 96 L130 82" stroke={F} strokeOpacity="0.5" strokeWidth="3" />
      </g>)}
    </svg>
  );
}

const LOCKS = [
  { name: "Standard padlock", use: "Almirah", note: "Two keys, one lost" },
  { name: "Long shackle", use: "Store room", note: "Reaches both loops" },
  { name: "Number lock", use: "School bag", note: "Code is the house number" },
  { name: "Round lock", use: "Cycle", note: "No corners to pry" },
  { name: "Shutter lock", use: "Godown", note: "Oiled every Diwali" },
  { name: "Bar lock", use: "Main gate", note: "Slides both ways" },
];

export function PadlocksGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Padlocks gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Locks and their keys</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LOCKS.length} locks, one key ring for all</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LOCKS.map((l, i) => (
          <figure key={l.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <LockArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{l.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{l.use} · {l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 97. SteelTumblersGallery - steel vessels with distinct silhouettes  */
/* ------------------------------------------------------------------ */

function VesselArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M80 62 L120 62 L113 148 Q100 154 87 148 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="62" rx="20" ry="4.5" fill="none" stroke={P} strokeOpacity="0.9" strokeWidth="3" />
        <path d="M84 84 L116 84" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      </g>)}
      {k === 1 && (<g>
        <path d="M62 108 Q62 144 100 144 Q138 144 138 108 Q138 100 128 98 L72 98 Q62 100 62 108 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="99" rx="30" ry="5" fill="none" stroke={P} strokeOpacity="0.9" strokeWidth="3" />
        <path d="M92 58 L108 58 L106 92 L94 92 Z" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <ellipse cx="100" cy="58" rx="8" ry="2.5" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <path d="M80 88 L120 88 L120 146 Q100 152 80 146 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M80 88 L72 74 L86 70 L92 88" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M120 96 Q136 102 132 122 Q129 134 120 132" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="86" y="64" width="28" height="8" rx="4" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <circle cx="100" cy="118" r="32" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M90 90 L88 72 Q88 64 100 64 Q112 64 112 72 L110 90" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <ellipse cx="100" cy="66" rx="12" ry="3.5" fill="none" stroke={P} strokeOpacity="0.9" strokeWidth="3" />
      </g>)}
      {k === 4 && (<g>
        <path d="M86 84 L114 84 L114 148 Q100 153 86 148 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M93 84 L93 70 L107 70 L107 84" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="91" y="58" width="18" height="10" rx="4" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M86 100 L114 100 M86 132 L114 132" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <rect x="84" y="80" width="32" height="66" rx="10" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M84 96 L116 96 M84 112 L116 112" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        <rect x="88" y="56" width="24" height="18" rx="5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M92 56 Q92 48 100 48 Q108 48 108 56" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
      </g>)}
    </svg>
  );
}

const TUMBLERS = [
  { name: "Steel tumbler", place: "Daily coffee", note: "Rolled rim" },
  { name: "Dabara set", place: "Filter coffee", note: "Froth in two pulls" },
  { name: "Water jug", place: "Dining table", note: "Lid rattles" },
  { name: "Lota", place: "Pooja shelf", note: "Polished weekly" },
  { name: "Fridge bottle", place: "Summer shelf", note: "Steel, not plastic" },
  { name: "Travel flask", place: "Train journeys", note: "Tea stays hot" },
];

export function SteelTumblersGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Steel tumblers gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Steel on the shelf</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{TUMBLERS.length} vessels, older than the fridge</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TUMBLERS.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <VesselArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{t.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{t.place} · {t.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 98. SuitcasesGallery - bags with distinct silhouettes               */
/* ------------------------------------------------------------------ */

function CaseArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="60" y="76" width="80" height="56" rx="6" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M88 76 L88 68 Q88 62 94 62 L106 62 Q112 62 112 68 L112 76" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <rect x="76" y="92" width="10" height="8" rx="2" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="114" y="92" width="10" height="8" rx="2" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M60 104 L140 104" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
      </g>)}
      {k === 1 && (<g>
        <path d="M92 66 L92 54 M108 66 L108 54" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <rect x="88" y="48" width="24" height="8" rx="4" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        <rect x="76" y="66" width="48" height="74" rx="9" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M88 66 L88 140 M112 66 L112 140" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
        <circle cx="86" cy="148" r="5" fill={F} fillOpacity="0.45" />
        <circle cx="114" cy="148" r="5" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 2 && (<g>
        <rect x="56" y="88" width="88" height="44" rx="22" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M84 88 L84 132 M116 88 L116 132" stroke={F} strokeOpacity="0.4" strokeWidth="3" />
        <path d="M86 88 Q86 74 100 74 Q114 74 114 88" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M62 110 L138 110" stroke={F} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 4" />
      </g>)}
      {k === 3 && (<g>
        <rect x="64" y="72" width="72" height="64" rx="14" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="78" y="88" width="44" height="30" rx="8" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M90 72 L90 64 Q90 58 96 58 L104 58 Q110 58 110 64 L110 72" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <path d="M118 88 L118 118" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      </g>)}
      {k === 4 && (<g>
        <rect x="74" y="80" width="52" height="46" rx="9" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M92 80 L92 72 Q92 66 100 66 Q108 66 108 72 L108 80" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <rect x="82" y="88" width="36" height="20" rx="4" fill={M} stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="95" y="120" width="10" height="7" rx="2" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
      {k === 5 && (<g>
        <path d="M64 138 L72 84 L128 84 L136 138 Q100 148 64 138 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M82 84 Q82 68 94 68 M118 84 Q118 68 106 68" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <path d="M72 98 L128 98" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        <rect x="90" y="98" width="20" height="12" rx="3" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
      </g>)}
    </svg>
  );
}

const SUITCASES = [
  { name: "VIP hard case", place: "Marriage trips", note: "Stickers from three states" },
  { name: "Trolley bag", place: "Work travel", note: "One wheel wobbles" },
  { name: "Duffel", place: "Hostel runs", note: "Rolls into nothing" },
  { name: "Soft suitcase", place: "Upper berth", note: "Expands an inch" },
  { name: "Vanity case", place: "Amma's locker", note: "Mirror inside" },
  { name: "Canvas holdall", place: "Almirah top", note: "Surplus store find" },
];

export function SuitcasesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Suitcases gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Bags that have seen stations</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{SUITCASES.length} suitcases, packed a hundred times</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {SUITCASES.map((s, i) => (
          <figure key={s.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <CaseArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{s.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{s.place} · {s.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 99. TorchLightsGallery - torches with distinct silhouettes          */
/* ------------------------------------------------------------------ */

function TorchArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M84 60 L116 60 L110 84 L90 84 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <ellipse cx="100" cy="60" rx="16" ry="4" fill="none" stroke={P} strokeOpacity="0.9" strokeWidth="3" />
        <rect x="88" y="84" width="24" height="62" rx="7" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="94" y="94" width="12" height="7" rx="3.5" fill={F} fillOpacity="0.45" />
        <path d="M88 140 L112 140" stroke={F} strokeOpacity="0.4" strokeWidth="3" />
      </g>)}
      {k === 1 && (<g>
        <rect x="93" y="56" width="14" height="88" rx="7" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="95" y="50" width="10" height="10" rx="5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M107 66 L113 66 L113 100" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M93 128 L107 128" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <rect x="82" y="56" width="36" height="22" rx="7" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        {[0, 1, 2].map((i) => <circle key={i} cx={90 + i * 10} cy="67" r="3" fill={M} stroke={F} strokeOpacity="0.45" strokeWidth="1.2" />)}
        <rect x="88" y="78" width="24" height="68" rx="9" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M94 92 L106 92" stroke={F} strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        <rect x="96" y="134" width="8" height="6" rx="2" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 3 && (<g>
        <path d="M58 104 Q100 72 142 104" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
        <path d="M58 104 Q100 78 142 104" fill="none" stroke={P} strokeOpacity="0.7" strokeWidth="2" />
        <rect x="84" y="92" width="32" height="24" rx="7" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="104" r="7" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 4 && (<g>
        <circle cx="100" cy="60" r="9" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" />
        <rect x="91" y="72" width="18" height="52" rx="9" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="93" y="70" width="14" height="8" rx="4" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="100" cy="96" r="3.5" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 5 && (<g>
        <rect x="74" y="70" width="52" height="64" rx="14" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="94" r="13" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <circle cx="100" cy="94" r="6" fill={P} fillOpacity="0.6" />
        <rect x="88" y="116" width="24" height="7" rx="3.5" fill={F} fillOpacity="0.4" />
      </g>)}
    </svg>
  );
}

const TORCHES = [
  { name: "Big cell torch", place: "Father's cupboard", note: "Three cells inside" },
  { name: "Pen torch", place: "Doctor uncle", note: "Clips to the pocket" },
  { name: "LED torch", place: "Scooter boot", note: "Charges on USB" },
  { name: "Headlamp", place: "Trek bag", note: "Hands stay free" },
  { name: "Keychain torch", place: "House keys", note: "Pinch to light" },
  { name: "Flat torch", place: "Kitchen drawer", note: "From the fair" },
];

export function TorchLightsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Torch lights gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">For when the power goes</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{TORCHES.length} torches, one in every room</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TORCHES.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <TorchArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{t.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{t.place} · {t.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 100. IronBoxesGallery - clothes irons with distinct silhouettes     */
/* ------------------------------------------------------------------ */

function IronArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M62 128 L70 96 Q72 88 82 88 L118 88 Q128 88 130 96 L138 128 Q100 138 62 128 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M84 88 Q84 68 100 68 Q116 68 116 88" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <path d="M92 88 Q92 76 100 76 Q108 76 108 88" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={82 + i * 12} cy="112" r="2.5" fill={F} fillOpacity="0.4" />)}
      </g>)}
      {k === 1 && (<g>
        <path d="M64 132 L74 100 Q78 92 88 92 L112 92 Q122 92 126 100 L136 132 Q100 142 64 132 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M64 132 L136 132" stroke={F} strokeOpacity="0.6" strokeWidth="3.5" />
        <path d="M84 92 L84 80 Q84 72 92 72 L108 72 Q116 72 116 80 L116 92" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M64 130 Q66 104 84 96 L116 96 Q134 104 136 130 Q100 140 64 130 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M80 96 Q86 76 100 74 Q114 76 120 96" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <circle cx="100" cy="110" r="6" fill={M} stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <path d="M100 104 L100 98" stroke={F} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
      </g>)}
      {k === 3 && (<g>
        <path d="M62 130 Q64 102 84 94 L118 94 Q136 102 138 130 Q100 140 62 130 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M82 94 Q88 74 102 72 Q116 74 122 94" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <rect x="86" y="102" width="28" height="10" rx="5" fill={M} stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={76 + i * 12} cy="126" r="2" fill={F} fillOpacity="0.45" />)}
      </g>)}
      {k === 4 && (<g>
        <path d="M78 128 Q80 108 92 102 L108 102 Q120 108 122 128 Q100 135 78 128 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M92 102 L92 90 L108 84 L108 102" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="108" cy="84" r="3" fill={F} fillOpacity="0.45" />
        <path d="M78 128 L122 128" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />
      </g>)}
      {k === 5 && (<g>
        <path d="M58 130 Q62 104 82 96 L116 96 Q134 104 136 130 Q97 140 58 130 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M58 130 L48 124" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M50 118 L44 112 M54 114 L50 106" stroke={F} strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        <path d="M82 96 Q88 78 102 76 Q116 78 122 96" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="3.5" />
        <path d="M96 84 L108 84" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      </g>)}
    </svg>
  );
}

const IRONS = [
  { name: "Coal iron", place: "Ajji's time", note: "Embers from the stove" },
  { name: "Dhobi iron", place: "Press shop", note: "Heavy as a brick" },
  { name: "Dry iron", place: "Daily shirts", note: "No fuss, no steam" },
  { name: "Steam iron", place: "Sunday batch", note: "Hisses at cotton" },
  { name: "Travel iron", place: "Suitcase corner", note: "Fold and pack" },
  { name: "Spray iron", place: "Borrowed once", note: "Mist before the pass" },
];

export function IronBoxesGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Iron boxes gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Press and crease</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{IRONS.length} irons, from coals to steam</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {IRONS.map((t, i) => (
          <figure key={t.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <IronArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{t.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{t.place} · {t.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 101. DoormatsGallery - doormats with distinct silhouettes           */
/* ------------------------------------------------------------------ */

function MatArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <rect x="60" y="76" width="80" height="52" rx="6" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="68" y="84" width="64" height="36" rx="4" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M72 ${90 + i * 8} L128 ${90 + i * 8}`} stroke={F} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="5 4" />)}
      </g>)}
      {k === 1 && (<g>
        <rect x="62" y="72" width="76" height="60" rx="9" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4, 5].map((c) => <rect key={`${r}-${c}`} x={70 + c * 11} y={80 + r * 12} width="5" height="8" rx="2.5" fill={F} fillOpacity="0.45" />))}
      </g>)}
      {k === 2 && (<g>
        <rect x="58" y="78" width="84" height="48" rx="4" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="66" y="78" width="10" height="48" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="94" y="78" width="12" height="48" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="124" y="78" width="10" height="48" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M58 78 L54 72 M58 126 L54 132 M142 78 L146 72 M142 126 L146 132" stroke={F} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      </g>)}
      {k === 3 && (<g>
        <ellipse cx="100" cy="102" rx="42" ry="28" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="102" rx="30" ry="19" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <ellipse cx="100" cy="102" rx="16" ry="9" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <path d="M100 74 L100 130 M66 88 L134 116 M66 116 L134 88" stroke={F} strokeOpacity="0.2" strokeWidth="1.5" />
      </g>)}
      {k === 4 && (<g>
        <rect x="60" y="74" width="80" height="56" rx="12" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <path key={`${r}-${c}`} d={`M${70 + c * 17} ${86 + r * 14} q4 -7 8 0 q-4 7 -8 0`} fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />))}
      </g>)}
      {k === 5 && (<g>
        <ellipse cx="100" cy="102" rx="44" ry="26" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${64 + i * 10} 90 q5 12 0 24`} fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" />)}
        <ellipse cx="100" cy="102" rx="18" ry="9" fill="none" stroke={P} strokeOpacity="0.8" strokeWidth="2.5" />
      </g>)}
    </svg>
  );
}

const MATS = [
  { name: "Coir mat", place: "Front door", note: "Shakes clean" },
  { name: "Rubber fingers", place: "Monsoon door", note: "Scrapes mud off" },
  { name: "Cotton durrie", place: "Pooja room step", note: "Washed monthly" },
  { name: "Grass mat", place: "Back door", note: "From the fair" },
  { name: "Loop mat", place: "Kitchen sink", note: "Catches the drips" },
  { name: "Braided oval", place: "Bedside", note: "Old sarees, re-spun" },
];

export function DoormatsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Doormats gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Wipe your feet</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MATS.length} mats, one at every door</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MATS.map((m, i) => (
          <figure key={m.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <MatArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{m.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{m.place} · {m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 102. RollingPinsGallery - rolling pins and boards, distinct shapes  */
/* ------------------------------------------------------------------ */

function RollingArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M56 102 L76 94 L124 94 L144 102 L124 110 L76 110 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M76 94 Q100 88 124 94 M76 110 Q100 116 124 110" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
        <rect x="48" y="99" width="10" height="6" rx="3" fill={F} fillOpacity="0.45" />
        <rect x="142" y="99" width="10" height="6" rx="3" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 1 && (<g>
        <rect x="60" y="95" width="80" height="14" rx="7" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="56" cy="102" r="7" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="144" cy="102" r="7" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <path d="M52 102 Q100 88 148 102 Q100 116 52 102 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M68 100 Q100 92 132 100" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <ellipse cx="100" cy="102" rx="38" ry="22" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="99" rx="30" ry="15" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        <circle cx="82" cy="122" r="3" fill={F} fillOpacity="0.45" />
        <circle cx="118" cy="122" r="3" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 4 && (<g>
        <ellipse cx="100" cy="112" rx="36" ry="20" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M68 96 L132 84 L136 92 L72 104 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="66" cy="100" r="4" fill={F} fillOpacity="0.45" />
        <circle cx="137" cy="88" r="4" fill={F} fillOpacity="0.45" />
      </g>)}
      {k === 5 && (<g>
        <circle cx="100" cy="86" r="20" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="122" r="20" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="118" y="80" width="22" height="7" rx="3.5" fill={F} fillOpacity="0.45" />
        <path d="M80 86 L66 80" stroke={F} strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />
      </g>)}
    </svg>
  );
}

const ROLLERS = [
  { name: "Belan", place: "Daily chapatis", note: "Sheesham, oiled" },
  { name: "Straight pin", place: "Poori mornings", note: "Even pressure" },
  { name: "French pin", place: "Cake aunt", note: "No handles, no fuss" },
  { name: "Chakla", place: "Flour shelf", note: "Rings when tapped" },
  { name: "Chakla-belan set", place: "Wedding gift", note: "Still unused" },
  { name: "Puri press", place: "Festival shelf", note: "Two hundred an hour" },
];

export function RollingPinsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Rolling pins gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Roll, press, puff</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{ROLLERS.length} tools around the flour bin</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {ROLLERS.map((r, i) => (
          <figure key={r.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <RollingArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{r.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{r.place} · {r.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}



/* ------------------------------------------------------------------ */
/* 103. MixieJarsGallery - mixer grinder jars with distinct shapes     */
/* ------------------------------------------------------------------ */

function MixieArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M78 72 L74 126 Q74 132 80 132 L120 132 Q126 132 126 126 L122 72 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="72" y="64" width="56" height="10" rx="5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="126" y="84" width="10" height="22" rx="4" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <rect x="88" y="132" width="24" height="6" rx="3" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 1 && (<g>
        <rect x="84" y="94" width="32" height="30" rx="6" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="81" y="88" width="38" height="8" rx="4" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="116" y="100" width="8" height="14" rx="3.5" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
        <circle cx="100" cy="84" r="3.5" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 2 && (<g>
        <rect x="80" y="78" width="40" height="50" rx="7" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="77" y="71" width="46" height="9" rx="4.5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M86 ${88 + i * 10} L96 ${88 + i * 10}`} stroke={F} strokeOpacity="0.35" strokeWidth="2" />)}
        <rect x="120" y="90" width="9" height="20" rx="4" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 3 && (<g>
        <path d="M76 76 L72 124 Q72 130 78 130 L118 130 Q124 130 124 124 L120 76 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M120 78 L142 70 L144 78 L122 88 Z" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="70" y="68" width="52" height="10" rx="5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="58" y="86" width="9" height="20" rx="4" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 4 && (<g>
        <rect x="78" y="86" width="44" height="42" rx="7" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M76 86 Q100 66 124 86" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="72" r="4.5" fill={F} fillOpacity="0.5" />
        <rect x="122" y="96" width="9" height="18" rx="4" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2" />
      </g>)}
      {k === 5 && (<g>
        <rect x="86" y="92" width="28" height="26" rx="5" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="83" y="86" width="34" height="8" rx="4" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="82" r="3" fill={F} fillOpacity="0.5" />
        <path d="M86 122 L80 130 M114 122 L120 130" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      </g>)}
    </svg>
  );
}

const MIXIE_JARS = [
  { name: "Big wet jar", place: "Daily chutneys", note: "One litre" },
  { name: "Chutney jar", place: "Small batches", note: "Two spoons of coconut" },
  { name: "Dry grind jar", place: "Masala Sundays", note: "Marked in ml" },
  { name: "Juicer jar", place: "Summer afternoons", note: "Spout pours clean" },
  { name: "Dome-lid jar", place: "Idli batter", note: "Sees the rise" },
  { name: "Mini jar", place: "Pepper, jeera", note: "Fits one fist" },
];

export function MixieJarsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Mixie jars gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Grind, blend, repeat</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MIXIE_JARS.length} jars hanging off one old mixie</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MIXIE_JARS.map((j, i) => (
          <figure key={j.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <MixieArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{j.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{j.place} · {j.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 104. BucketsMugsGallery - buckets and mugs, distinct silhouettes    */
/* ------------------------------------------------------------------ */

function BucketArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M68 78 L76 128 Q77 133 82 133 L118 133 Q123 133 124 128 L132 78 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="78" rx="32" ry="6" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M70 74 Q100 50 130 74" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
      {k === 1 && (<g>
        <rect x="82" y="90" width="30" height="36" rx="5" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="97" cy="90" rx="15" ry="4" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M112 96 Q124 96 124 106 Q124 116 112 116" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M82 88 L86 126 Q87 130 91 130 L107 130 Q111 130 112 126 L116 88 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="99" cy="88" rx="17" ry="4.5" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M116 94 Q128 94 128 104 Q128 114 115 114" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
      {k === 3 && (<g>
        <path d="M70 84 L77 126 Q78 131 83 131 L117 131 Q122 131 123 126 L130 84 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="66" y="74" width="68" height="12" rx="6" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="94" y="68" width="12" height="6" rx="3" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 4 && (<g>
        <path d="M64 82 L71 124 Q72 129 77 129 L101 129 Q106 129 107 124 L112 82 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="88" cy="82" rx="24" ry="5.5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <rect x="120" y="96" width="24" height="30" rx="4" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <path d="M144 102 Q154 102 154 111 Q154 120 144 120" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
      </g>)}
      {k === 5 && (<g>
        <ellipse cx="100" cy="88" rx="40" ry="10" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M60 88 L68 118 Q100 132 132 118 L140 88" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="88" rx="28" ry="6" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      </g>)}
    </svg>
  );
}

const BUCKETS = [
  { name: "Big bucket", place: "Bath room", note: "Fills the drum twice" },
  { name: "Plastic mug", place: "By the tap", note: "Blue, unbreakable" },
  { name: "Steel mug", place: "Pooja shelf", note: "Rings when it drops" },
  { name: "Lidded bucket", place: "Terrace", note: "Keeps leaves out" },
  { name: "Bucket and mug set", place: "Guest bathroom", note: "Matching pair" },
  { name: "Wide basin", place: "Soak whites", note: "Sunday laundry" },
];

export function BucketsMugsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Buckets and mugs gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Fill, pour, soak</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{BUCKETS.length} buckets and mugs around the taps</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {BUCKETS.map((b, i) => (
          <figure key={b.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <BucketArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{b.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{b.place} · {b.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 105. WinterWoollensGallery - woollens with distinct silhouettes     */
/* ------------------------------------------------------------------ */

function WoollenArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M70 106 Q70 68 100 68 Q130 68 130 106 L130 116 Q100 126 70 116 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="70" y="110" width="60" height="12" rx="6" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="62" r="8" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${78 + i * 9} 82 L${78 + i * 9} 104`} stroke={F} strokeOpacity="0.25" strokeWidth="2" />)}
      </g>)}
      {k === 1 && (<g>
        <path d="M62 92 Q100 78 138 92 L138 104 Q100 90 62 104 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M66 104 L60 122 M78 106 L74 126 M122 106 L126 126 M134 104 L140 122" stroke={F} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M62 98 L138 98" stroke={F} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 4" />
      </g>)}
      {k === 2 && (<g>
        <path d="M76 84 L84 84 L84 96 Q92 96 92 104 L92 122 Q92 130 84 130 L78 130 Q70 130 70 122 L70 96 Q70 88 76 84 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M108 84 L116 84 L116 96 Q124 96 124 104 L124 122 Q124 130 116 130 L110 130 Q102 130 102 122 L102 96 Q102 88 108 84 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1, 2].map((i) => <path key={i} d={`M72 ${104 + i * 8} L90 ${104 + i * 8} M104 ${104 + i * 8} L122 ${104 + i * 8}`} stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />)}
      </g>)}
      {k === 3 && (<g>
        <path d="M64 86 L80 74 L120 74 L136 86 L132 92 L124 88 L124 128 L76 128 L76 88 L68 92 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M88 74 Q100 84 112 74" fill="none" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M78 ${96 + i * 8} L122 ${96 + i * 8}`} stroke={F} strokeOpacity="0.25" strokeWidth="2" />)}
      </g>)}
      {k === 4 && (<g>
        <path d="M78 88 Q78 80 86 80 L92 80 Q100 80 100 88 L100 126 Q100 132 94 132 L84 132 Q78 132 78 126 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M104 88 Q104 80 112 80 L118 80 Q126 80 126 88 L126 126 Q126 132 120 132 L110 132 Q104 132 104 126 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        {[0, 1].map((i) => <path key={i} d={`M80 ${92 + i * 10} L98 ${92 + i * 10} M106 ${92 + i * 10} L124 ${92 + i * 10}`} stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />)}
      </g>)}
      {k === 5 && (<g>
        <path d="M66 84 L100 74 L134 84 L128 128 L72 128 Z" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M66 84 L100 96 L134 84" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M78 106 L122 106 M76 118 L124 118" stroke={F} strokeOpacity="0.25" strokeWidth="2" strokeDasharray="7 4" />
      </g>)}
    </svg>
  );
}

const WOOLLENS = [
  { name: "Monkey cap", place: "December mornings", note: "Ears fully covered" },
  { name: "Muffler", place: "Bus stop waits", note: "Fringes gone thin" },
  { name: "Wool gloves", place: "Two-wheeler rides", note: "Fingers still stiff" },
  { name: "Raglan sweater", place: "School blazer under", note: "Knitted at home" },
  { name: "Long socks", place: "Cold floors", note: "Pair, mostly matched" },
  { name: "Old shawl", place: "Evening TV", note: "Doubles as blanket" },
];

export function WinterWoollensGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Winter woollens gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Out of the camphor trunk</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{WOOLLENS.length} woollens that see three weeks a year</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {WOOLLENS.map((w, i) => (
          <figure key={w.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <WoollenArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{w.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{w.place} · {w.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 106. ClotheslineGallery - clips and line items, distinct shapes     */
/* ------------------------------------------------------------------ */

function LineArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M50 74 L150 74" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <rect x="88" y="76" width="10" height="26" rx="5" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M93 82 L93 96" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <rect x="106" y="76" width="10" height="26" rx="5" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
      </g>)}
      {k === 1 && (<g>
        <path d="M50 72 L150 72" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M84 74 L116 74 L112 122 L88 122 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="90" y="70" width="8" height="14" rx="4" fill={F} fillOpacity="0.4" />
        <rect x="104" y="70" width="8" height="14" rx="4" fill={F} fillOpacity="0.4" />
        <path d="M92 92 L108 92 M91 104 L109 104" stroke={F} strokeOpacity="0.25" strokeWidth="1.5" />
      </g>)}
      {k === 2 && (<g>
        <path d="M50 74 L150 74" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M100 74 L100 84 M100 84 Q78 92 74 104 M100 84 Q122 92 126 104" fill="none" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M74 104 L126 104" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="92" y="104" width="16" height="24" rx="3" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
      </g>)}
      {k === 3 && (<g>
        <path d="M50 72 L150 72" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M70 74 L130 74 L126 112 L74 112 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M74 112 L78 122 M122 112 L126 122" stroke={F} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="68" y="70" width="8" height="14" rx="4" fill={F} fillOpacity="0.4" />
        <rect x="124" y="70" width="8" height="14" rx="4" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 4 && (<g>
        <path d="M50 74 L150 74" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <path d="M86 76 Q86 88 80 92 Q74 96 74 106 L74 118 Q74 126 82 126 L88 126 Q96 126 96 118 L96 94 Q96 86 102 82" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M112 76 Q112 88 106 92 Q100 96 100 106 L100 118 Q100 126 108 126 L114 126 Q122 126 122 118 L122 94 Q122 86 128 82" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
      </g>)}
      {k === 5 && (<g>
        <path d="M50 72 L150 72" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="100" cy="102" r="26" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="102" r="14" fill="none" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <rect x="95" y="70" width="10" height="14" rx="5" fill={F} fillOpacity="0.4" />
      </g>)}
    </svg>
  );
}

const LINE_ITEMS = [
  { name: "Two pegs", place: "Everyday wash", note: "Spring still strong" },
  { name: "Small towel", place: "Face and hands", note: "Dries by noon" },
  { name: "Hanger and tee", place: "School uniform", note: "Collar to the sun" },
  { name: "Big bedsheet", place: "Sunday wash", note: "Takes the whole line" },
  { name: "Pair of socks", place: "Heels down", note: "One always fades" },
  { name: "Round drying ring", place: "Socks and hankies", note: "Sixteen clips on it" },
];

export function ClotheslineGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Clothesline gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Sun does the drying</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{LINE_ITEMS.length} things on the terrace line</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {LINE_ITEMS.map((l, i) => (
          <figure key={l.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <LineArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{l.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{l.place} · {l.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ */
/* 107. MasalaDabbasGallery - masala dabbas with distinct silhouettes  */
/* ------------------------------------------------------------------ */

function MasalaArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <circle cx="100" cy="102" r="40" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="102" r="12" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={100 + 25 * Math.cos((i * Math.PI) / 3)} cy={102 + 25 * Math.sin((i * Math.PI) / 3)} r="9" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.4" strokeWidth="1.5" />)}
      </g>)}
      {k === 1 && (<g>
        <rect x="70" y="84" width="60" height="42" rx="8" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="66" y="76" width="68" height="10" rx="5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="70" r="5" fill={F} fillOpacity="0.5" />
        <path d="M70 96 L130 96" stroke={F} strokeOpacity="0.25" strokeWidth="2" />
      </g>)}
      {k === 2 && (<g>
        <rect x="68" y="76" width="64" height="52" rx="6" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="76" y="84" width="22" height="16" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="102" y="84" width="22" height="16" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="76" y="104" width="22" height="16" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
        <rect x="102" y="104" width="22" height="16" rx="3" fill={P} fillOpacity="0.5" stroke={F} strokeOpacity="0.35" strokeWidth="1.5" />
      </g>)}
      {k === 3 && (<g>
        <rect x="74" y="104" width="52" height="22" rx="6" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="76" y="84" width="48" height="20" rx="6" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <rect x="78" y="66" width="44" height="18" rx="6" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="100" cy="60" r="4" fill={F} fillOpacity="0.5" />
      </g>)}
      {k === 4 && (<g>
        <path d="M70 92 Q70 128 100 128 Q130 128 130 92 Q130 80 118 78 L82 78 Q70 80 70 92 Z" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <ellipse cx="100" cy="78" rx="18" ry="5" fill={P} fillOpacity="0.6" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M76 104 Q100 112 124 104" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        <path d="M66 94 L58 90 M134 94 L142 90" stroke={F} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
      </g>)}
      {k === 5 && (<g>
        <rect x="72" y="82" width="56" height="44" rx="10" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M72 90 L128 90" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <rect x="88" y="74" width="24" height="9" rx="4.5" fill={P} fillOpacity="0.55" stroke={F} strokeOpacity="0.45" strokeWidth="2" />
        <path d="M84 104 L116 104 M84 114 L116 114" stroke={F} strokeOpacity="0.2" strokeWidth="2" strokeDasharray="5 4" />
      </g>)}
    </svg>
  );
}

const MASALA_DABBAS = [
  { name: "Open dabba", place: "Daily cooking", note: "Seven katoris" },
  { name: "Lidded dabba", place: "Back shelf", note: "Keeps the aroma" },
  { name: "Square box", place: "Fridge door", note: "Four corners, four masalas" },
  { name: "Tiered stack", place: "Festival shelf", note: "Comes down in October" },
  { name: "Brass heirloom", place: "Ajji's kitchen", note: "Heavier than it looks" },
  { name: "Plastic everyday", place: "Stove side", note: "Replaced yearly" },
];

export function MasalaDabbasGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Masala dabbas gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Pinch, roast, temper</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MASALA_DABBAS.length} dabbas of masala by the stove</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MASALA_DABBAS.map((m, i) => (
          <figure key={m.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <MasalaArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{m.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{m.place} · {m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 108. FridgeMagnetsGallery - fridge magnets, distinct silhouettes    */
/* ------------------------------------------------------------------ */

function MagnetArt({ kind }: { kind: number }) {
  const k = kind % 6;
  return (
    <svg viewBox="0 0 200 200" className="block aspect-square w-full" aria-hidden="true">
      <rect width="200" height="200" fill={M} fillOpacity="0.5" />
      {k === 0 && (<g>
        <path d="M100 70 Q132 78 130 104 Q128 130 100 132 Q72 130 70 104 Q68 78 100 70 Z" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M100 70 Q104 62 112 60" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M84 96 Q100 90 116 96" fill="none" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
      </g>)}
      {k === 1 && (<g>
        <path d="M66 98 L70 82 L130 82 L134 98 Z" fill={P} fillOpacity="0.45" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <rect x="70" y="98" width="60" height="22" rx="4" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="82" cy="124" r="6" fill={F} fillOpacity="0.45" />
        <circle cx="118" cy="124" r="6" fill={F} fillOpacity="0.45" />
        <rect x="76" y="88" width="48" height="6" rx="3" fill={F} fillOpacity="0.3" />
      </g>)}
      {k === 2 && (<g>
        <rect x="76" y="80" width="48" height="44" rx="4" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M84 92 L116 92 M84 100 L108 100" stroke={F} strokeOpacity="0.3" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={84 + i * 11} cy="114" r="2.5" fill={F} fillOpacity="0.4" />)}
      </g>)}
      {k === 3 && (<g>
        <rect x="78" y="78" width="44" height="44" rx="6" fill={P} fillOpacity="0.4" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M88 112 L94 88 L100 104 L106 88 L112 112" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="118" cy="84" r="3" fill={F} fillOpacity="0.4" />
      </g>)}
      {k === 4 && (<g>
        <rect x="78" y="92" width="44" height="34" rx="5" fill={P} fillOpacity="0.35" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M86 92 Q86 78 100 78 Q114 78 114 92" fill="none" stroke={F} strokeOpacity="0.5" strokeWidth="2.5" />
        <path d="M94 92 Q94 84 100 84 Q106 84 106 92" fill="none" stroke={F} strokeOpacity="0.4" strokeWidth="2" />
        <rect x="90" y="100" width="20" height="6" rx="3" fill={F} fillOpacity="0.3" />
      </g>)}
      {k === 5 && (<g>
        <path d="M100 66 L128 124 L72 124 Z" fill={P} fillOpacity="0.3" stroke={F} strokeOpacity="0.55" strokeWidth="2.5" />
        <path d="M92 84 L108 84 M86 98 L114 98 M80 112 L120 112" stroke={F} strokeOpacity="0.35" strokeWidth="2" />
        <rect x="96" y="58" width="8" height="8" rx="2" fill={F} fillOpacity="0.5" />
      </g>)}
    </svg>
  );
}

const MAGNETS = [
  { name: "Mango", place: "Goa trip", note: "Slightly faded" },
  { name: "Auto-rickshaw", place: "Airport souvenir", note: "Wheel wobbles" },
  { name: "Old bus ticket", place: "First date", note: "Laminated since" },
  { name: "Letter tile", place: "Spells the cat's name", note: "Half the set lost" },
  { name: "Clip magnet", place: "Holds school notes", note: "Strongest of the lot" },
  { name: "Temple gopuram", place: "Tirupati trip", note: "Tiny but heavy" },
];

export function FridgeMagnetsGallery() {
  return (
    <section className="w-full max-w-2xl select-none" aria-label="Fridge magnets gallery">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-foreground">Every magnet is a trip</h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{MAGNETS.length} magnets holding the fridge door together</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MAGNETS.map((m, i) => (
          <figure key={m.name} className="overflow-hidden rounded-md border border-border bg-card shadow-sm">
            <MagnetArt kind={i} />
            <figcaption className="px-3 py-2.5">
              <span className="block truncate text-xs font-bold text-foreground">{m.name}</span>
              <span className="block truncate text-[10px] text-muted-foreground">{m.place} · {m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export const GALLERY_FAMILY = [
  { id: "v01", name: "MasonryGallery", Component: MasonryGallery },
  { id: "v02", name: "LightboxGallery", Component: LightboxGallery },
  { id: "v03", name: "BentoGallery", Component: BentoGallery },
  { id: "v04", name: "AlbumViewer", Component: AlbumViewer },
  { id: "v05", name: "BeforeAfterSlider", Component: BeforeAfterSlider },
  { id: "v06", name: "PolaroidScatter", Component: PolaroidScatter },
  { id: "v07", name: "TiltGallery", Component: TiltGallery },
  { id: "v08", name: "CursorRevealGallery", Component: CursorRevealGallery },
  { id: "v09", name: "JustifiedGallery", Component: JustifiedGallery },
  { id: "v10", name: "HoverZoomGallery", Component: HoverZoomGallery },
  { id: "v11", name: "ScrollStripGallery", Component: ScrollStripGallery },
  { id: "v12", name: "PanoramaViewer", Component: PanoramaViewer },
  { id: "v13", name: "GridMorphGallery", Component: GridMorphGallery },
  { id: "v14", name: "FilmstripGallery", Component: FilmstripGallery },
  { id: "v15", name: "DepthOfFieldGallery", Component: DepthOfFieldGallery },
  { id: "v16", name: "DiamondGallery", Component: DiamondGallery },
  { id: "v17", name: "MovingBentoGallery", Component: MovingBentoGallery },
  { id: "v18", name: "DynamicGridGallery", Component: DynamicGridGallery },
  { id: "v19", name: "PolaroidFanGallery", Component: PolaroidFanGallery },
  { id: "v20", name: "HedgerowParallaxGallery", Component: HedgerowParallaxGallery },
  { id: "v21", name: "AccordionGallery", Component: AccordionGallery },
  { id: "v22", name: "CurtainRevealGallery", Component: CurtainRevealGallery },
  { id: "v23", name: "TriptychGallery", Component: TriptychGallery },
  { id: "v24", name: "CursorImageTrail", Component: CursorImageTrail },
  { id: "v25", name: "InfinitePanZoomGallery", Component: InfinitePanZoomGallery },
  { id: "v26", name: "LensMagnifierGallery", Component: LensMagnifierGallery },
  { id: "v27", name: "StickyStackGallery", Component: StickyStackGallery },
  { id: "v28", name: "CategoryHoverGallery", Component: CategoryHoverGallery },
  { id: "v29", name: "RadialOrbitGallery", Component: RadialOrbitGallery },
  { id: "v30", name: "ScrollLinkedGallery", Component: ScrollLinkedGallery },
  { id: "v31", name: "FluidExpandingGallery", Component: FluidExpandingGallery },
  { id: "v32", name: "WalletStackGallery", Component: WalletStackGallery },
  { id: "v33", name: "FilmRollGallery", Component: FilmRollGallery },
  { id: "v34", name: "ProjectFilterGrid", Component: ProjectFilterGrid },
  { id: "v35", name: "SnapStoryGallery", Component: SnapStoryGallery },
  { id: "v36", name: "StickyStepsGallery", Component: StickyStepsGallery },
  { id: "v37", name: "ExhibitWallGallery", Component: ExhibitWallGallery },
  { id: "v38", name: "StickyDateGallery", Component: StickyDateGallery },
  { id: "v39", name: "ListingCardsGallery", Component: ListingCardsGallery },
  { id: "v40", name: "PhotoEssayGallery", Component: PhotoEssayGallery },
  { id: "v41", name: "ContactSheetGallery", Component: ContactSheetGallery },
  { id: "v42", name: "LookbookHotspotsGallery", Component: LookbookHotspotsGallery },
  { id: "v43", name: "RouteStopsGallery", Component: RouteStopsGallery },
  { id: "v44", name: "TicketStubGallery", Component: TicketStubGallery },
  { id: "v45", name: "GearChecklistGallery", Component: GearChecklistGallery },
  { id: "v46", name: "FramePickerGallery", Component: FramePickerGallery },
  { id: "v47", name: "SeasonSwitcherGallery", Component: SeasonSwitcherGallery },
  { id: "v48", name: "PostcardFlipGallery", Component: PostcardFlipGallery },
  { id: "v49", name: "GrowthScrubGallery", Component: GrowthScrubGallery },
  { id: "v50", name: "HerbariumGallery", Component: HerbariumGallery },
  { id: "v51", name: "StampAlbumGallery", Component: StampAlbumGallery },
  { id: "v52", name: "PlantShelfGallery", Component: PlantShelfGallery },
  { id: "v53", name: "MatchboxLabelsGallery", Component: MatchboxLabelsGallery },
  { id: "v54", name: "HandloomWeavesGallery", Component: HandloomWeavesGallery },
  { id: "v55", name: "BirdingLogGallery", Component: BirdingLogGallery },
  { id: "v56", name: "KolamDesignsGallery", Component: KolamDesignsGallery },
  { id: "v57", name: "FolkGamesGallery", Component: FolkGamesGallery },
  { id: "v58", name: "TeaEstatesGallery", Component: TeaEstatesGallery },
  { id: "v59", name: "PickleShelfGallery", Component: PickleShelfGallery },
  { id: "v60", name: "CinemaPostersGallery", Component: CinemaPostersGallery },
  { id: "v61", name: "BangleBoxGallery", Component: BangleBoxGallery },
  { id: "v62", name: "CoinAlbumGallery", Component: CoinAlbumGallery },
  { id: "v63", name: "SteelTrunksGallery", Component: SteelTrunksGallery },
  { id: "v64", name: "WallClocksGallery", Component: WallClocksGallery },
  { id: "v65", name: "TransistorRadiosGallery", Component: TransistorRadiosGallery },
  { id: "v66", name: "PressureCookerGallery", Component: PressureCookerGallery },
  { id: "v67", name: "SewingMachinesGallery", Component: SewingMachinesGallery },
  { id: "v68", name: "BrassLampsGallery", Component: BrassLampsGallery },
  { id: "v69", name: "FilmCamerasGallery", Component: FilmCamerasGallery },
  { id: "v70", name: "TiffinCarriersGallery", Component: TiffinCarriersGallery },
  { id: "v71", name: "InkBottlesGallery", Component: InkBottlesGallery },
  { id: "v72", name: "TownBusesGallery", Component: TownBusesGallery },
  { id: "v73", name: "UmbrellasGallery", Component: UmbrellasGallery },
  { id: "v74", name: "SchoolBagsGallery", Component: SchoolBagsGallery },
  { id: "v75", name: "KitesGallery", Component: KitesGallery },
  { id: "v76", name: "GateDesignsGallery", Component: GateDesignsGallery },
  { id: "v77", name: "DoorToransGallery", Component: DoorToransGallery },
  { id: "v78", name: "GrindingStonesGallery", Component: GrindingStonesGallery },
  { id: "v79", name: "WaterPotsGallery", Component: WaterPotsGallery },
  { id: "v80", name: "BroomsGallery", Component: BroomsGallery },
  { id: "v81", name: "HandFansGallery", Component: HandFansGallery },
  { id: "v82", name: "BasketsGallery", Component: BasketsGallery },
  { id: "v83", name: "LanternsGallery", Component: LanternsGallery },
  { id: "v84", name: "StovesGallery", Component: StovesGallery },
  { id: "v85", name: "TelephonesGallery", Component: TelephonesGallery },
  { id: "v86", name: "BellsGallery", Component: BellsGallery },
  { id: "v87", name: "ChairsGallery", Component: ChairsGallery },
  { id: "v88", name: "LeafPlatesGallery", Component: LeafPlatesGallery },
  { id: "v89", name: "FootwearGallery", Component: FootwearGallery },
  { id: "v90", name: "LaddersGallery", Component: LaddersGallery },
  { id: "v91", name: "BicyclesGallery", Component: BicyclesGallery },
  { id: "v92", name: "CharpaiGallery", Component: CharpaiGallery },
  { id: "v93", name: "MosquitoNetsGallery", Component: MosquitoNetsGallery },
  { id: "v94", name: "AlmirahsGallery", Component: AlmirahsGallery },
  { id: "v95", name: "WalkingSticksGallery", Component: WalkingSticksGallery },
  { id: "v96", name: "PadlocksGallery", Component: PadlocksGallery },
  { id: "v97", name: "SteelTumblersGallery", Component: SteelTumblersGallery },
  { id: "v98", name: "SuitcasesGallery", Component: SuitcasesGallery },
  { id: "v99", name: "TorchLightsGallery", Component: TorchLightsGallery },
  { id: "v100", name: "IronBoxesGallery", Component: IronBoxesGallery },
  { id: "v101", name: "DoormatsGallery", Component: DoormatsGallery },
  { id: "v102", name: "RollingPinsGallery", Component: RollingPinsGallery },
  { id: "v103", name: "MixieJarsGallery", Component: MixieJarsGallery },
  { id: "v104", name: "BucketsMugsGallery", Component: BucketsMugsGallery },
  { id: "v105", name: "WinterWoollensGallery", Component: WinterWoollensGallery },
  { id: "v106", name: "ClotheslineGallery", Component: ClotheslineGallery },
  { id: "v107", name: "MasalaDabbasGallery", Component: MasalaDabbasGallery },
  { id: "v108", name: "FridgeMagnetsGallery", Component: FridgeMagnetsGallery },
];
