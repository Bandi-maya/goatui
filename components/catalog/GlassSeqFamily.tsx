"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass sequence components drawn with the real glass4 engine and the
   approved Drive recipes (cap, capPair, capSel, strip) UNMODIFIED: timeline,
   carousel, drawer. Ink is theme-aware; responsive from the start (tighter
   padding and type under 480px). Visuals live in GlassSeqFamily.css. */

const EVENTS = [
  { time: "09:12", title: "Pull request opened", body: "glass-chat-family adds 3 components to the catalog." },
  { time: "10:40", title: "Review approved", body: "2 approvals, no change requests. CI green in 3m 12s." },
  { time: "11:05", title: "Merged to main", body: "Squash merged. Catalog regenerated: 604 items." },
  { time: "11:30", title: "Release tagged", body: "v0.15.0 published with release notes.", live: true },
];

function capPanel(radius: number, margin: number) {
  return ({ glass4, W, H }: any) => {
    const hw = W / 2 - margin, hh = H / 2 - margin;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, radius), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  };
}

/* Card heights come from hidden measure nodes (the .gsq-measure rule must
   follow the overlay rule in the CSS file). */
function useMeasuredHeight(ref: React.RefObject<HTMLDivElement | null>, base: number) {
  const [h, setH] = useState(base);
  useLayoutEffect(() => {
    const measure = () => { const el = ref.current; if (el) setH(Math.ceil(el.offsetHeight) + 12); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [ref]);
  return h;
}

function TimelineEvent({ e, last }: { e: (typeof EVENTS)[number]; last: boolean }) {
  const measureRef = useRef<HTMLDivElement>(null);
  const h = useMeasuredHeight(measureRef, 92);
  const draw = useCallback(capPanel(16, 5), []);
  const body = (
    <>
      <div className="gsq-event-head">
        <strong>{e.title}</strong>
        <time>{e.time}</time>
      </div>
      <p>{e.body}</p>
    </>
  );
  return (
    <li className={"gsq-event" + (e.live ? " live" : "")}>
      <span className="gsq-event-rail" aria-hidden="true">
        <span className="gsq-event-dot" />
        {!last && <span className="gsq-event-line" />}
      </span>
      <GlassStage height={h} draw={draw} className="gsq-stage-event" style={{ borderRadius: 16 }} ariaLabel={e.title}>
        <div className="gsq-event-card">{body}</div>
        <div className="gsq-event-card gsq-measure" ref={measureRef} aria-hidden="true">{body}</div>
      </GlassStage>
    </li>
  );
}

export function GlassTimeline() {
  return (
    <ol className="gsq-timeline" aria-label="Activity timeline">
      {EVENTS.map((e, i) => (
        <TimelineEvent key={e.time} e={e} last={i === EVENTS.length - 1} />
      ))}
    </ol>
  );
}

const SLIDES = [
  { k: "Aurora", c: "linear-gradient(135deg,hsl(var(--primary)/.9),hsl(var(--primary)/.35))" },
  { k: "Ember", c: "linear-gradient(135deg,hsl(var(--foreground)/.8),hsl(var(--foreground)/.3))" },
  { k: "Mist", c: "linear-gradient(135deg,hsl(var(--muted-foreground)/.7),hsl(var(--muted-foreground)/.25))" },
];

export function GlassCarousel() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((i + d + SLIDES.length) % SLIDES.length);
  const stageRef = useRef<HTMLDivElement>(null);
  const draw = useCallback(({ glass4, W, H }: any) => {
    /* frame around the slide area (dots row lives below it) */
    const fh = H - 26;
    const hw = W / 2 - 5, hh = fh / 2 - 5;
    glass4({ sdf: sdfRR(W / 2, fh / 2, hw, hh, 18), x0: W / 2 - hw - 30, y0: fh / 2 - hh - 30, x1: W / 2 + hw + 30, y1: fh / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <GlassStage height={206} draw={draw} className="gsq-stage-car" style={{ borderRadius: 18 }} ariaLabel="Showcase carousel">
      <div className="gsq-car" ref={stageRef} aria-roledescription="carousel" aria-label="Showcase">
        <div className="gsq-car-stage">
          <div className="gsq-car-slide" style={{ background: SLIDES[i].c }} role="group" aria-label={SLIDES[i].k}>
            <span>{SLIDES[i].k}</span>
          </div>
          <button type="button" className="gsq-car-btn prev" aria-label="Previous slide" onClick={() => go(-1)}>
            <svg viewBox="0 0 14 14" fill="none"><path d="M9 3 5 7l4 4" /></svg>
          </button>
          <button type="button" className="gsq-car-btn next" aria-label="Next slide" onClick={() => go(1)}>
            <svg viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" /></svg>
          </button>
        </div>
        <div className="gsq-car-dots" role="tablist" aria-label="Slides">
          {SLIDES.map((s, d) => (
            <button
              key={s.k}
              type="button"
              role="tab"
              aria-selected={d === i}
              aria-label={s.k}
              className={"gsq-car-dot" + (d === i ? " on" : "")}
              onClick={() => setI(d)}
            />
          ))}
        </div>
      </div>
    </GlassStage>
  );
}

export function GlassDrawer() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [rect, setRect] = useState({ left: 0, top: 0, width: 0, height: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const el = btnRef.current;
      const stage = el?.closest("[data-stage]");
      if (el && stage) {
        const er = el.getBoundingClientRect(), br = stage.getBoundingClientRect();
        setRect({ left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open]);
  const draw = useCallback(({ glass4, W, H }: any) => {
    if (!open && rect.width > 0) {
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2, hw = rect.width / 2, hh = rect.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, 11), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.capPair });
    }
    if (open) {
      const dw = Math.min(232, W * 0.72), m = 6;
      const hw = dw / 2, hh = H / 2 - m, cx = W - dw / 2 - m, cy = H / 2;
      glass4({ sdf: sdfRR(cx, cy, hw, hh, 16), x0: cx - hw - 30, y0: cy - hh - 30, x1: cx + hw + 30, y1: cy + hh + 30, ...RECIPES.cap });
    }
  }, [open, rect]);
  return (
    <GlassStage height={292} draw={draw} className="gsq-stage-drawer" style={{ borderRadius: 18 }} ariaLabel="Drawer demo">
      <div className="gsq-drawer-demo" data-stage>
        {!open && (
          <button type="button" className="gsq-btn" ref={btnRef} onClick={() => setOpen(true)} aria-haspopup="dialog">Open drawer</button>
        )}
        {open && (
          <>
            <div className="gsq-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
            <aside className="gsq-drawer" role="dialog" aria-modal="true" aria-label="Filters">
              <div className="gsq-drawer-head">
                <strong>Filters</strong>
                <button type="button" className="gsq-x" aria-label="Close" onClick={() => setOpen(false)}>
                  <svg viewBox="0 0 12 12" fill="none"><path d="M3 3l6 6M9 3 3 9" /></svg>
                </button>
              </div>
              <label className="gsq-check"><input type="checkbox" defaultChecked /> Liquid glass</label>
              <label className="gsq-check"><input type="checkbox" defaultChecked /> Animations</label>
              <label className="gsq-check"><input type="checkbox" /> Deprecated</label>
              <button type="button" className="gsq-btn primary" onClick={() => setOpen(false)}>Apply filters</button>
            </aside>
          </>
        )}
      </div>
    </GlassStage>
  );
}
