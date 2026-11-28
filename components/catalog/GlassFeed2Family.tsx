"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass feedback surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap, capSel) UNMODIFIED: toast stack, slider,
   vertical tabs with a tweened selection lens. Ink is theme-aware; responsive
   from the start. Panel heights come from hidden measure nodes (the measure
   rule must stay AFTER the overlay rule in the CSS file). */

type Rect = { left: number; top: number; width: number; height: number };

/* Measure a hidden copy of the content and size the stage to it. */
function useMeasuredHeight(fallback: number): [React.RefObject<HTMLDivElement | null>, number] {
  const ref = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(fallback);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const next = el.offsetHeight || fallback;
      setH((prev) => (prev === next ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, h];
}

const drawCap = (r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
};

const TOASTS = [
  { id: 1, kind: "ok", title: "Copied", body: "GlassCard code is on your clipboard." },
  { id: 2, kind: "warn", title: "Unsaved changes", body: "Your theme edits are not applied yet." },
];

type Toast = (typeof TOASTS)[number];

function ToastContent({ t, onDismiss, measure }: { t: Toast; onDismiss?: (id: number) => void; measure?: boolean }) {
  return (
    <>
      <span className="gf2-toast-icon" aria-hidden="true">
        {t.kind === "ok" ? (
          <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
        ) : (
          <svg viewBox="0 0 12 12" fill="none"><path d="M6 2.5v4" /><circle cx="6" cy="9.3" r=".9" /></svg>
        )}
      </span>
      <div className="gf2-toast-text">
        <strong>{t.title}</strong>
        <p>{t.body}</p>
      </div>
      <button className="gf2-toast-x" aria-label={"Dismiss: " + t.title} onClick={() => onDismiss?.(t.id)} tabIndex={measure ? -1 : 0}>
        <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
      </button>
    </>
  );
}

function FeedToast({ t, onDismiss }: { t: Toast; onDismiss: (id: number) => void }) {
  const [mref, h] = useMeasuredHeight(66);
  const draw = useCallback(drawCap(16), []);
  return (
    <GlassStage height={h} draw={draw} ariaLabel={t.title} style={{ borderRadius: 16 }}>
      <div className={"gf2-toast " + t.kind}>
        <ToastContent t={t} onDismiss={onDismiss} />
      </div>
      <div className={"gf2-toast gf2-measure " + t.kind} aria-hidden="true" ref={mref}>
        <ToastContent t={t} measure />
      </div>
    </GlassStage>
  );
}

export function GlassToastStack() {
  const [items, setItems] = useState(TOASTS);
  const dismiss = (id: number) => setItems((cur) => cur.filter((t) => t.id !== id));
  return (
    <div className="gf2-stack" role="region" aria-label="Notifications" aria-live="polite">
      {items.map((t) => (
        <FeedToast key={t.id} t={t} onDismiss={dismiss} />
      ))}
    </div>
  );
}

export function GlassSlider() {
  const [val, setVal] = useState(64);
  const draw = useCallback(drawCap(18), []);
  return (
    <div className="gf2-slider-wrap">
      <GlassStage height={112} draw={draw} ariaLabel="Blur strength slider" style={{ borderRadius: 18 }}>
        <div className="gf2-slider">
          <div className="gf2-slider-head">
            <label htmlFor="gf2-range">Blur strength</label>
            <span aria-live="polite">{val}px</span>
          </div>
          <input
            id="gf2-range"
            type="range"
            min={0}
            max={100}
            value={val}
            onChange={(e) => setVal(Number(e.target.value))}
            style={{ "--gf2-fill": val + "%" } as React.CSSProperties}
          />
          <div className="gf2-slider-scale" aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
        </div>
      </GlassStage>
    </div>
  );
}

const TABS = [
  { id: "preview", label: "Preview", desc: "Live render with your theme." },
  { id: "code", label: "Code", desc: "TSX and CSS, ready to paste." },
  { id: "a11y", label: "Accessibility", desc: "Roles, labels and keyboard model." },
];

export function GlassVerticalTabs() {
  const [tab, setTab] = useState("code");
  const active = TABS.find((t) => t.id === tab)!;
  const boxRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>({ left: 0, top: 0, width: 0, height: 0 });
  const [mref, h] = useMeasuredHeight(150);
  useLayoutEffect(() => {
    const box = boxRef.current;
    const el = box?.querySelector<HTMLElement>(".gf2-vtab.now");
    if (!box || !el) return;
    const read = () => {
      const er = el.getBoundingClientRect(), br = box.getBoundingClientRect();
      const next = { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height };
      setRect((prev) => (prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height ? prev : next));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(box);
    return () => ro.disconnect();
  }, [tab]);
  const lens = useSpringRect(rect);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(18, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (lens.width > 0) {
      const cx = lens.left + lens.width / 2, cy = lens.top + lens.height / 2;
      const hw2 = lens.width / 2, hh2 = lens.height / 2;
      glass4({ sdf: sdfRR(cx, cy, hw2, hh2, Math.min(10, hh2)), x0: cx - hw2 - 30, y0: cy - hh2 - 30, x1: cx + hw2 + 30, y1: cy + hh2 + 30, ...RECIPES.capSel });
    }
  }, [lens.left, lens.top, lens.width, lens.height]);
  return (
    <div className="gf2-vtabs-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Sections" style={{ borderRadius: 18 }}>
        <div className="gf2-vtabs" ref={boxRef}>
          <div className="gf2-vtabs-rail" role="tablist" aria-orientation="vertical" aria-label="Sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                aria-controls={"gf2-panel-" + t.id}
                id={"gf2-tab-" + t.id}
                className={"gf2-vtab" + (tab === t.id ? " now" : "")}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div
            className="gf2-vpanel"
            role="tabpanel"
            id={"gf2-panel-" + active.id}
            aria-labelledby={"gf2-tab-" + active.id}
          >
            <strong>{active.label}</strong>
            <p>{active.desc}</p>
          </div>
        </div>
        <div className="gf2-vtabs gf2-measure" aria-hidden="true" ref={mref}>
          <div className="gf2-vtabs-rail">
            {TABS.map((t) => (
              <button key={t.id} className="gf2-vtab" tabIndex={-1}>{t.label}</button>
            ))}
          </div>
          <div className="gf2-vpanel">
            <strong>{active.label}</strong>
            <p>{active.desc}</p>
          </div>
        </div>
      </GlassStage>
    </div>
  );
}
