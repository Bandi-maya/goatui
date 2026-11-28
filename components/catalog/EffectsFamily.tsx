"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from "framer-motion";
import "./EffectsFamily.css";

/* ------------------------------------------------------------------ */
/* v01 · CursorSpotlight — a glow follows the pointer across the card  */
/* ------------------------------------------------------------------ */

export function CursorSpotlight() {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className="gu-fx-spotlight" onPointerMove={onMove}>
      <div className="gu-fx-spotlight-glow" aria-hidden="true" />
      <p className="gu-fx-title">Spotlight card</p>
      <p className="gu-fx-sub">Move your pointer. The light follows.</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v02 · MagneticWrap — the chip leans toward the cursor               */
/* ------------------------------------------------------------------ */

export function MagneticWrap() {
  const ref = useRef<HTMLDivElement | null>(null);
  const rm = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const onMove = (e: React.PointerEvent) => {
    if (rm) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setOffset({ x: dx * 0.18, y: dy * 0.18 });
  };
  return (
    <div
      ref={ref}
      className="gu-fx-pad"
      onPointerMove={onMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <motion.span
        className="gu-fx-chip"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 220, damping: 16, mass: 0.6 }}
      >
        Magnetic
      </motion.span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v03 · TiltWrap — 3D tilt on pointer, settles with a spring          */
/* ------------------------------------------------------------------ */

export function TiltWrap() {
  const rm = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.PointerEvent) => {
    if (rm) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 14, ry: px * 16 });
  };
  return (
    <div
      ref={ref}
      className="gu-fx-pad gu-fx-perspective"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <motion.div
        className="gu-fx-tilt-card"
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <p className="gu-fx-title">Tilt card</p>
        <p className="gu-fx-sub">A gentle 3D lean, never a gimmick.</p>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v04 · GlowBorder — a conic highlight travels around the frame       */
/* ------------------------------------------------------------------ */

export function GlowBorder() {
  return (
    <div className="gu-fx-pad">
      <div className="gu-fx-glowborder">
        <div className="gu-fx-glowborder-inner">
          <p className="gu-fx-title">Travelling border</p>
          <p className="gu-fx-sub">One highlight lap every four seconds.</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v05 · MarqueeRow — infinite row, pauses under the pointer           */
/* ------------------------------------------------------------------ */

const MARQUEE_ITEMS = ["Fast", "Accessible", "Responsive", "Themeable", "Typed", "Lightweight"];

export function MarqueeRow({ items = MARQUEE_ITEMS }: { items?: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="gu-fx-marquee" aria-label={items.join(", ")}>
      <div className="gu-fx-marquee-track" aria-hidden="true">
        {row.map((it, i) => (
          <span key={i} className="gu-fx-marquee-item">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v06 · ScrollProgress — bar that fills as the preview scrolls        */
/* ------------------------------------------------------------------ */

export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });
  return (
    <div className="gu-fx-scrollbox">
      <motion.div className="gu-fx-scrollbar" style={{ scaleX }} />
      <div ref={ref} className="gu-fx-scrollarea">
        {Array.from({ length: 6 }, (_, i) => (
          <p key={i} className="gu-fx-scrolltext">
            Section {i + 1} — keep scrolling and watch the bar fill at the top of this
            little page. It tracks the scroll position with a soft spring.
          </p>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v07 · RevealOnScroll — cards fade up as they enter the viewport     */
/* ------------------------------------------------------------------ */

export function RevealOnScroll() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className="gu-fx-reveal">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="gu-fx-reveal-card"
          initial={{ opacity: 0, y: 26 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="gu-fx-title">Reveal {i + 1}</p>
          <p className="gu-fx-sub">Appears once, stays put.</p>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v08 · CountUpStat — numbers count up when they enter view           */
/* ------------------------------------------------------------------ */

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const rm = useReducedMotion();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (rm) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, rm]);
  return (
    <span ref={ref} className="gu-fx-count">
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function CountUpStat() {
  return (
    <div className="gu-fx-stats">
      <div className="gu-fx-stat">
        <CountUp to={692} />
        <span className="gu-fx-stat-label">Components</span>
      </div>
      <div className="gu-fx-stat">
        <CountUp to={38} suffix="k" />
        <span className="gu-fx-stat-label">Copies</span>
      </div>
      <div className="gu-fx-stat">
        <CountUp to={99} suffix="%" />
        <span className="gu-fx-stat-label">Satisfaction</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v09 · RipplePress — material ripple wherever the press lands        */
/* ------------------------------------------------------------------ */

type Ripple = { id: number; x: number; y: number };

export function RipplePress() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const idRef = useRef(0);
  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = ++idRef.current;
    setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples((rs) => rs.filter((rp) => rp.id !== id)), 620);
  };
  return (
    <div className="gu-fx-pad">
      <button type="button" className="gu-fx-ripplebtn" onPointerDown={onDown}>
        {ripples.map((r) => (
          <span key={r.id} className="gu-fx-ripple" style={{ left: r.x, top: r.y }} />
        ))}
        Press me
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v10 · ParallaxFloat — layers drift at different speeds on scroll    */
/* ------------------------------------------------------------------ */

export function ParallaxFloat() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -150]);
  return (
    <div ref={ref} className="gu-fx-parallax">
      <div className="gu-fx-parallax-sticky">
        <motion.span className="gu-fx-orb gu-fx-orb-a" style={{ y: ySlow }} />
        <motion.span className="gu-fx-orb gu-fx-orb-b" style={{ y: yMid }} />
        <motion.span className="gu-fx-orb gu-fx-orb-c" style={{ y: yFast }} />
        <p className="gu-fx-parallax-hint">Scroll inside the box</p>
      </div>
      <div className="gu-fx-parallax-space" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v11 · LongPressConfirm — hold the button until the ring fills       */
/* ------------------------------------------------------------------ */

export function LongPressConfirm({ holdMs = 900 }: { holdMs?: number }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef<number | null>(null);
  const startT = useRef(0);
  const stop = () => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
  };
  const begin = () => {
    if (done) {
      setDone(false);
      setProgress(0);
      return;
    }
    startT.current = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - startT.current) / holdMs);
      setProgress(p);
      if (p >= 1) {
        setDone(true);
        stop();
        return;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  const cancel = () => {
    if (!done) setProgress(0);
    stop();
  };
  useEffect(() => stop, []);
  return (
    <div className="gu-fx-pad">
      <button
        type="button"
        className={`gu-fx-longpress ${done ? "is-done" : ""}`}
        onPointerDown={begin}
        onPointerUp={cancel}
        onPointerLeave={cancel}
        style={{
          background: `conic-gradient(hsl(var(--primary)) ${progress * 360}deg, hsl(var(--secondary)) 0deg)`,
        }}
      >
        <span className="gu-fx-longpress-inner">
          {done ? "Confirmed" : progress > 0 ? "Keep holding" : "Hold to confirm"}
        </span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v12 · DragDismissChip — flick the chip down to dismiss it           */
/* ------------------------------------------------------------------ */

export function DragDismissChip() {
  const [gone, setGone] = useState(false);
  const [key, setKey] = useState(0);
  return (
    <div className="gu-fx-pad">
      {gone ? (
        <button
          type="button"
          className="gu-fx-restore"
          onClick={() => {
            setGone(false);
            setKey((k) => k + 1);
          }}
        >
          Bring it back
        </button>
      ) : (
        <motion.div
          key={key}
          className="gu-fx-dragchip"
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.6}
          onDragEnd={(_, info) => {
            const velocity = Math.abs(info.offset.y) / Math.max(1, info.velocity.y === 0 ? 1 : 1000);
            if (info.offset.y > 70 || info.velocity.y > 550 || velocity > 0.11) setGone(true);
          }}
          whileDrag={{ scale: 0.97 }}
        >
          Drag down to dismiss
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v13 · StickyStackCards — cards stack while you scroll the box       */
/* ------------------------------------------------------------------ */

export function StickyStackCards() {
  return (
    <div className="gu-fx-stackbox">
      {["Research", "Design", "Build"].map((t, i) => (
        <div key={t} className="gu-fx-stackcard" style={{ top: 12 + i * 14 }}>
          <p className="gu-fx-title">
            {i + 1}. {t}
          </p>
          <p className="gu-fx-sub">
            Each card pins a little lower than the last, so the stack reads like steps.
          </p>
        </div>
      ))}
      <div className="gu-fx-stackspace" aria-hidden="true" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v14 · HoverRaiseCard — lifts and deepens its shadow on hover        */
/* ------------------------------------------------------------------ */

export function HoverRaiseCard() {
  return (
    <div className="gu-fx-pad">
      <div className="gu-fx-raisecard" tabIndex={0}>
        <p className="gu-fx-title">Hover to raise</p>
        <p className="gu-fx-sub">A 160ms lift with a deeper shadow. Keyboard focus gets it too.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v15 · FieldDots — a dot grid that swells near the pointer           */
/* ------------------------------------------------------------------ */

const FIELD_COLS = 14;
const FIELD_ROWS = 6;

export function FieldDots() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
  };
  return (
    <div
      ref={ref}
      className="gu-fx-field"
      onPointerMove={onMove}
      onPointerLeave={() => setPos(null)}
    >
      {Array.from({ length: FIELD_COLS * FIELD_ROWS }, (_, i) => {
        const col = i % FIELD_COLS;
        const row = Math.floor(i / FIELD_COLS);
        let scale = 1;
        if (pos && ref.current) {
          const r = ref.current.getBoundingClientRect();
          const dx = ((col + 0.5) / FIELD_COLS) * r.width - pos.x;
          const dy = ((row + 0.5) / FIELD_ROWS) * r.height - pos.y;
          const dist = Math.hypot(dx, dy);
          scale = 1 + Math.max(0, 1 - dist / 120) * 1.6;
        }
        return <span key={i} className="gu-fx-field-dot" style={{ transform: `scale(${scale})` }} />;
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v16 · CursorTrail — a short trail of dots follows the pointer       */
/* ------------------------------------------------------------------ */

export function CursorTrail() {
  const [pts, setPts] = useState<{ x: number; y: number; id: number }[]>([]);
  const idRef = useRef(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const id = ++idRef.current;
    setPts((p) => [...p.slice(-11), { x: e.clientX - r.left, y: e.clientY - r.top, id }]);
  };
  return (
    <div ref={ref} className="gu-fx-trail" onPointerMove={onMove}>
      {pts.map((p, i) => (
        <span
          key={p.id}
          className="gu-fx-trail-dot"
          style={{ left: p.x, top: p.y, opacity: (i + 1) / pts.length }}
        />
      ))}
      <p className="gu-fx-trail-hint">Sweep your pointer across this box</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* v17 · SnapGallery — horizontal scroll-snap cards                    */
/* ------------------------------------------------------------------ */

export function SnapGallery() {
  return (
    <div className="gu-fx-snap">
      {["One", "Two", "Three", "Four"].map((t, i) => (
        <div key={t} className="gu-fx-snap-card">
          <p className="gu-fx-title">{t}</p>
          <p className="gu-fx-sub">Card {i + 1} of 4 — swipe or scroll sideways.</p>
        </div>
      ))}
    </div>
  );
}

/* =========================================================
   ClickBurst
   A ring of small dots bursts outward from each click.
   ========================================================= */
interface Burst {
  id: number;
  x: number;
  y: number;
}
export function ClickBurst({ count = 10 }: { count?: number }) {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const idRef = useRef(0);
  const fire = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const b = { id: ++idRef.current, x: e.clientX - r.left, y: e.clientY - r.top };
    setBursts((v) => [...v.slice(-5), b]);
    setTimeout(() => setBursts((v) => v.filter((q) => q.id !== b.id)), 700);
  };
  return (
    <div className="gu-fx-burst" onPointerDown={fire} role="button" tabIndex={0}>
      <span className="gu-fx-burst-hint">Click anywhere in this box</span>
      {bursts.map((b) => (
        <span key={b.id} className="gu-fx-burst-ring" style={{ left: b.x, top: b.y }}>
          {Array.from({ length: count }, (_, i) => (
            <i key={i} style={{ ['--gu-burst-a' as string]: `${(360 / count) * i}deg` }} />
          ))}
        </span>
      ))}
    </div>
  );
}

/* =========================================================
   SpotlightCard
   Pointer-tracked highlight inside a card, edge glow on hover.
   ========================================================= */
export function SpotlightCard({
  title = "Spotlight card",
  body = "A soft light follows your pointer across the surface.",
}: {
  title?: string;
  body?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gu-spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--gu-spot-y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className="gu-fx-spotcard" onPointerMove={move}>
      <div className="gu-fx-spotcard-inner">
        <p className="gu-fx-spotcard-title">{title}</p>
        <p className="gu-fx-spotcard-body">{body}</p>
      </div>
    </div>
  );
}

/* =========================================================
   ScrollVelocitySkew
   Rows skew gently with scroll velocity inside a small page.
   ========================================================= */
export function ScrollVelocitySkew({ items = ["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta"] }: { items?: string[] }) {
  const areaRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const area = areaRef.current;
    const row = rowRef.current;
    if (!area || !row) return;
    let last = area.scrollTop;
    let lastT = performance.now();
    let skew = 0;
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const dy = area.scrollTop - last;
      const dt = Math.max(16, now - lastT);
      last = area.scrollTop;
      lastT = now;
      const target = Math.max(-6, Math.min(6, (dy / dt) * 28));
      skew += (target - skew) * 0.12;
      row.style.transform = `skewY(${skew.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div ref={areaRef} className="gu-fx-skewarea">
      <div ref={rowRef} className="gu-fx-skewcol">
        {items.map((it) => (
          <div key={it} className="gu-fx-skewcard">
            <p className="gu-fx-skewcard-title">{it}</p>
            <p className="gu-fx-skewcard-body">Scroll fast and I lean with the motion, then settle straight.</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   ScrollSpyDots — dot rail tracks the section in view, click to jump
   ========================================================= */
export function ScrollSpyDots({
  sections = [
    { label: "Overview", copy: "What the library is, who it is for, and why paste beats install." },
    { label: "Features", copy: "Tokens, variants, and motion that respects reduced-motion settings." },
    { label: "Pricing", copy: "Free while in beta. Pro adds private teams and saved stacks." },
    { label: "FAQ", copy: "Yes, you can rename everything. No, there is no telemetry." },
  ],
}: {
  sections?: { label: string; copy: string }[];
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const kids = Array.from(track.querySelectorAll<HTMLElement>("[data-spy-section]"));
    const mid = track.scrollTop + track.clientHeight * 0.35;
    let idx = 0;
    kids.forEach((k, i) => {
      if (k.offsetTop <= mid) idx = i;
    });
    setActive(idx);
  };
  const jump = (i: number) => {
    const track = trackRef.current;
    const kid = track?.querySelectorAll<HTMLElement>("[data-spy-section]")[i];
    if (track && kid) track.scrollTo({ top: kid.offsetTop - 8, behavior: "smooth" });
  };
  return (
    <div className="gu-fx-spy">
      <div className="gu-fx-spy-rail" role="tablist" aria-label="Sections">
        {sections.map((s, i) => (
          <button
            key={s.label}
            role="tab"
            aria-selected={active === i}
            className={`gu-fx-spy-dot ${active === i ? "is-on" : ""}`}
            onClick={() => jump(i)}
          >
            <span className="gu-fx-spy-dot-label">{s.label}</span>
          </button>
        ))}
      </div>
      <div className="gu-fx-spy-track" ref={trackRef} onScroll={onScroll}>
        {sections.map((s) => (
          <section key={s.label} data-spy-section className="gu-fx-spy-section">
            <p className="gu-fx-spy-head">{s.label}</p>
            <p className="gu-fx-spy-copy">{s.copy}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   HoverPreviewList — rows reveal a floating preview card
   ========================================================= */
export function HoverPreviewList({
  items = [
    { name: "Atlas dashboard", meta: "Analytics shell · 24 sections", tone: "221 83% 53%" },
    { name: "Northwind store", meta: "Checkout flow · 11 sections", tone: "174 62% 40%" },
    { name: "Fieldnotes", meta: "Docs site · 9 sections", tone: "24 75% 50%" },
  ],
}: {
  items?: { name: string; meta: string; tone: string }[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [y, setY] = useState(0);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const half = 78;
    setY(Math.min(Math.max(e.clientY - r.top, half), r.height - half));
  };
  const current = active !== null ? items[active] : null;
  return (
    <div ref={ref} className="gu-fx-hpl" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
      <ul className="gu-fx-hpl-rows">
        {items.map((it, i) => (
          <li key={it.name}>
            <button
              className={`gu-fx-hpl-row ${active === i ? "is-on" : ""}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <span className="gu-fx-hpl-name">{it.name}</span>
              <span className="gu-fx-hpl-meta">{it.meta}</span>
              <svg className="gu-fx-hpl-chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M5 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <div
        className={`gu-fx-hpl-card ${current ? "is-on" : ""}`}
        style={{ top: y }}
        aria-hidden="true"
      >
        {current && (
          <>
            <div className="gu-fx-hpl-visual" style={{ background: `hsl(${current.tone})` }}>
              {[34, 58, 42, 70, 52].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <p className="gu-fx-hpl-card-name">{current.name}</p>
            <p className="gu-fx-hpl-card-meta">{current.meta}</p>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   DragReorderList — drag rows to reorder them
   ========================================================= */
export function DragReorderList({
  items = [
    { title: "Research", meta: "Skim the brief, list the open questions" },
    { title: "Wireframe", meta: "Three layouts, one honest opinion" },
    { title: "Build", meta: "Tokens first, polish last" },
    { title: "Ship", meta: "Paste, preview, publish" },
  ],
}: {
  items?: { title: string; meta: string }[];
}) {
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [drag, setDrag] = useState<{ pos: number; dy: number; over: number } | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const strideRef = useRef(60);
  const startYRef = useRef(0);

  const measure = () => {
    const list = listRef.current;
    if (!list) return 60;
    const rows = list.querySelectorAll<HTMLElement>("[data-drl-row]");
    if (rows.length >= 2) return rows[1].offsetTop - rows[0].offsetTop;
    if (rows.length === 1) return rows[0].offsetHeight + 8;
    return 60;
  };

  const onPointerDown = (pos: number) => (e: React.PointerEvent<HTMLLIElement>) => {
    if (drag) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    strideRef.current = measure();
    startYRef.current = e.clientY;
    setDrag({ pos, dy: 0, over: pos });
  };
  const onPointerMove = (e: React.PointerEvent<HTMLLIElement>) => {
    setDrag((cur) => {
      if (!cur) return cur;
      const stride = strideRef.current || 60;
      const minDy = -cur.pos * stride - stride * 0.35;
      const maxDy = (order.length - 1 - cur.pos) * stride + stride * 0.35;
      const dy = Math.min(Math.max(e.clientY - startYRef.current, minDy), maxDy);
      const over = Math.min(Math.max(cur.pos + Math.round(dy / stride), 0), order.length - 1);
      return { ...cur, dy, over };
    });
  };
  const endDrag = () => {
    if (!drag) return;
    const { pos, over } = drag;
    if (over !== pos) {
      setOrder((prev) => {
        const next = [...prev];
        const [moved] = next.splice(pos, 1);
        next.splice(over, 0, moved);
        return next;
      });
    }
    setDrag(null);
  };

  const stride = strideRef.current;
  return (
    <ul className="gu-fx-drl" ref={listRef}>
      {order.map((itemIdx, pos) => {
        const it = items[itemIdx];
        const isDrag = drag?.pos === pos;
        let ty = 0;
        if (drag) {
          if (isDrag) ty = drag.dy;
          else if (drag.pos < pos && pos <= drag.over) ty = -stride;
          else if (drag.over <= pos && pos < drag.pos) ty = stride;
        }
        return (
          <li
            key={it.title}
            data-drl-row
            className={`gu-fx-drl-row ${isDrag ? "is-drag" : ""}`}
            style={{ transform: ty ? `translateY(${ty}px)` : undefined }}
            onPointerDown={onPointerDown(pos)}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span className="gu-fx-drl-num">{String(pos + 1).padStart(2, "0")}</span>
            <span className="gu-fx-drl-body">
              <span className="gu-fx-drl-title">{it.title}</span>
              <span className="gu-fx-drl-meta">{it.meta}</span>
            </span>
            <svg className="gu-fx-drl-grip" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              {[3, 7, 11].map((y) =>
                [4.5, 9.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill="currentColor" />)
              )}
            </svg>
          </li>
        );
      })}
    </ul>
  );
}

/* =========================================================
   ClipboardCopyChip — tap to copy, confirms with a check
   ========================================================= */
export function ClipboardCopyChip({ text = "npx goatui@latest add" }: { text?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* clipboard unavailable; the chip still confirms intent */
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    []
  );
  return (
    <div className="gu-fx-pad">
      <button
        type="button"
        className={`gu-fx-copy ${copied ? "is-on" : ""}`}
        onClick={copy}
        aria-live="polite"
      >
        <code className="gu-fx-copy-text">{text}</code>
        <span className="gu-fx-copy-icon" aria-hidden="true">
          {copied ? (
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14">
              <rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M9.5 4.5v-1a1.5 1.5 0 0 0-1.5-1.5H4a1.5 1.5 0 0 0-1.5 1.5v4A1.5 1.5 0 0 0 4 11h1" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </span>
        <span className="gu-fx-copy-label">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
