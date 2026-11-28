"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR } from "./liquid-glass";

/* Liquid glass styled kit drawn with the real glass4 engine and the approved
   Drive recipes (cap, capSel) UNMODIFIED. Buttons, badge: cap glass at natural
   width (a static hidden copy sizes the wrap). Toggle: cap track, capSel when
   on. Card: measured cap panel. Search: cap pill. Progress: cap track with a
   DOM fill. Theme-aware ink; responsive from the start. Overlay content is
   always POSITIONED so it paints above the absolute canvas. */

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

const drawRecipe = (recipe: any, r: number) => ({ glass4, W, H }: any) => {
  const hw = W / 2 - 1, hh = H / 2 - 1;
  glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(r, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...recipe });
};
const drawCap = (r: number) => drawRecipe(RECIPES.cap, r);
const drawCapSel = (r: number) => drawRecipe(RECIPES.capSel, r);

/* ---------- buttons (natural width: static hidden copy sizes the wrap) ---------- */

function GlassBtn({ label, primary, onClick, ariaLabel }: { label: string; primary?: boolean; onClick?: () => void; ariaLabel?: string }) {
  const draw = useCallback((primary ? drawCapSel : drawCap)(999), [primary]);
  return (
    <span className={"gk-btnwrap" + (primary ? " primary" : "")}>
      <span className="gk-btn gk-btn-size" aria-hidden="true">{label}</span>
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 999 }}>
        <button className={"gk-btn gk-btn-ov" + (primary ? " primary" : "")} aria-label={ariaLabel} onClick={onClick}>
          {label}
        </button>
      </GlassStage>
    </span>
  );
}

export function GlassPillButton() {
  const [done, setDone] = useState(false);
  return (
    <GlassBtn
      label={done ? "Saved" : "Get started"}
      onClick={() => {
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
    />
  );
}

export function GlassPrimaryButton() {
  const [count, setCount] = useState(0);
  return <GlassBtn primary label={"Deploy" + (count > 0 ? ` (${count})` : "")} onClick={() => setCount((c) => c + 1)} />;
}

/* ---------- toggle ---------- */

export function GlassToggle() {
  const [on, setOn] = useState(true);
  const draw = useCallback((on ? drawCapSel : drawCap)(999), [on]);
  return (
    <button
      className="gk-toggle"
      role="switch"
      aria-checked={on}
      aria-label="Enable notifications"
      onClick={() => setOn((v) => !v)}
    >
      <GlassStage height={32} draw={draw} style={{ width: 58, borderRadius: 999 }} ariaLabel={undefined} />
      <span className="gk-knob" aria-hidden="true" />
    </button>
  );
}

/* ---------- card ---------- */

function CardBody() {
  return (
    <>
      <span className="gk-tag">NEW</span>
      <h4>Liquid glass kit</h4>
      <p>Frosted surfaces that sit on any backdrop and read colours from the site theme. Dark and light, same code.</p>
    </>
  );
}

export function GlassCard() {
  const [mref, h] = useMeasuredHeight(160);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gk-card-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Liquid glass kit" style={{ borderRadius: 20 }}>
        <div className="gk-card">
          <CardBody />
        </div>
        <div className="gk-card gk-measure" aria-hidden="true" ref={mref}>
          <CardBody />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- search ---------- */

export function GlassSearchBar() {
  const [q, setQ] = useState("");
  const draw = useCallback(drawCap(999), []);
  return (
    <div className="gk-search-wrap">
      <GlassStage height={46} draw={draw} ariaLabel="Search components" style={{ borderRadius: 999 }}>
        <label className="gk-search">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            placeholder="Search components"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search components"
          />
        </label>
      </GlassStage>
    </div>
  );
}

/* ---------- live badge ---------- */

export function GlassLiveBadge() {
  const draw = useCallback(drawCap(999), []);
  return (
    <span className="gk-badgewrap">
      <span className="gk-badge gk-badge-size" aria-hidden="true">
        <span className="gk-dot" />
        Live preview
      </span>
      <GlassStage height={0} draw={draw} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 999 }}>
        <span className="gk-badge gk-badge-ov">
          <span className="gk-dot" aria-hidden="true" />
          Live preview
        </span>
      </GlassStage>
    </span>
  );
}

/* ---------- progress ---------- */

export function GlassProgress() {
  const [v, setV] = useState(35);
  const t = useRef<number | null>(null);
  useEffect(() => {
    t.current = window.setInterval(() => setV((x) => (x >= 100 ? 20 : x + 5)), 700);
    return () => { if (t.current) window.clearInterval(t.current); };
  }, []);
  const draw = useCallback(drawCap(999), []);
  return (
    <div className="gk-progress-wrap">
      <GlassStage height={10} draw={draw} style={{ borderRadius: 999 }}>
        <div className="gk-progress" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
          <div className="gk-fill" style={{ width: `${v}%` }} />
        </div>
      </GlassStage>
    </div>
  );
}
