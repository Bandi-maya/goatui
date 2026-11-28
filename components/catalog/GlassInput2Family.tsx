"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRects, type SpringRect } from "./liquid-glass";

/* Liquid glass input surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap) UNMODIFIED: upload dropzone, rating stars,
   settings toggle list. Panels are canvas glass; controls layered over the
   glass stay DOM. Theme-aware ink; responsive from the start. Panel heights
   come from hidden measure nodes (the measure rule must stay AFTER the
   overlay rule in the CSS file). */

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

/* ---------- upload dropzone ---------- */

function DropBody({ file, measure }: { file: string | null; measure?: boolean }) {
  return (
    <>
      <span className="gi2-drop-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none"><path d="M12 16V5m0 0-4 4m4-4 4 4" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" /></svg>
      </span>
      {file ? (
        <span className="gi2-drop-file" role={measure ? undefined : "status"}>
          <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6.5 5 9l4.5-5" /></svg>
          {file}
        </span>
      ) : (
        <>
          <strong>Drop a file, or browse</strong>
          <span className="gi2-drop-hint">SVG, PNG or TSX, up to 2 MB</span>
        </>
      )}
    </>
  );
}

export function GlassUploadZone() {
  const [file, setFile] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0].name);
  };
  const [mref, h] = useMeasuredHeight(150);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gi2-drop-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Upload a file" style={{ borderRadius: 20 }}>
        <label
          className={"gi2-drop" + (drag ? " drag" : "")}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) setFile(f.name);
          }}
        >
          <input type="file" className="gi2-drop-input" onChange={pick} aria-label="Upload a file" />
          <DropBody file={file} />
        </label>
        <div className={"gi2-drop gi2-measure" + (drag ? " drag" : "")} aria-hidden="true" ref={mref}>
          <DropBody file={file} measure />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- rating stars ---------- */

function StarsBody({ rating, hover, onRate, onHover, measure }: {
  rating: number; hover: number;
  onRate?: (n: number) => void; onHover?: (n: number) => void;
  measure?: boolean;
}) {
  const shown = hover || rating;
  return (
    <div className={"gi2-stars" + (measure ? " gi2-stars-size" : "")} role={measure ? undefined : "radiogroup"} aria-label={measure ? undefined : "Rating"} aria-hidden={measure || undefined}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          role={measure ? undefined : "radio"}
          aria-checked={measure ? undefined : rating === n}
          aria-label={measure ? undefined : n + (n === 1 ? " star" : " stars")}
          className={"gi2-star" + (n <= shown ? " on" : "")}
          onClick={() => onRate?.(n)}
          onMouseEnter={() => onHover?.(n)}
          onMouseLeave={() => onHover?.(0)}
          tabIndex={measure ? -1 : 0}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8 12.5 7l5.7.5-4.3 3.8 1.3 5.6L10 14l-5.2 2.9 1.3-5.6L1.8 7.5 7.5 7Z" /></svg>
        </button>
      ))}
      <span className="gi2-stars-val" aria-live={measure ? undefined : "polite"}>{rating}/5</span>
    </div>
  );
}

export function GlassRatingStars() {
  const [rating, setRating] = useState(3);
  const [hover, setHover] = useState(0);
  const shown = hover || rating;
  const liveRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<SpringRect[]>([]);
  useLayoutEffect(() => {
    const box = liveRef.current;
    if (!box) return;
    const m = () => {
      const br = box.getBoundingClientRect();
      const stars = Array.from(box.querySelectorAll<HTMLElement>(".gi2-star"));
      if (shown > 0 && stars.length >= shown) {
        const a = stars[0].getBoundingClientRect(), b = stars[shown - 1].getBoundingClientRect();
        setTargets([{ id: "rate", left: a.left - br.left - 3, top: a.top - br.top - 2, width: b.right - a.left + 6, height: a.height + 4 }]);
      } else setTargets([]);
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [shown]);
  const lens = useSpringRects(targets);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(16, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    for (const r of lens) {
      if (r.width < 2) continue;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, ihw = r.width / 2, ihh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
    }
  }, [lens]);
  return (
    <div className="gi2-stars-wrap">
      {/* static hidden copy sizes the wrap so the panel keeps its natural width */}
      <StarsBody rating={rating} hover={hover} measure />
      <GlassStage height={0} draw={draw} ariaLabel="Rating" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 16 }}>
        <div ref={liveRef} className="gi2-stars-live">
          <StarsBody rating={rating} hover={hover} onRate={setRating} onHover={setHover} />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- settings toggle list ---------- */

const SETTINGS = [
  { id: "dark", label: "Dark mode", desc: "Follow the site theme", on: true },
  { id: "motion", label: "Reduce motion", desc: "Calms spring animations", on: false },
  { id: "hints", label: "Copy hints", desc: "Toast after copying code", on: true },
];

function SettingsBody({ state, onToggle, measure }: { state: typeof SETTINGS; onToggle?: (id: string) => void; measure?: boolean }) {
  return (
    <>
      {state.map((s) => (
        <div key={s.id} className="gi2-setting">
          <div className="gi2-setting-text">
            <strong>{s.label}</strong>
            <p>{s.desc}</p>
          </div>
          <button
            className={"gi2-switch" + (s.on ? " on" : "")}
            role={measure ? undefined : "switch"}
            aria-checked={measure ? undefined : s.on}
            aria-label={measure ? undefined : s.label}
            onClick={() => onToggle?.(s.id)}
            tabIndex={measure ? -1 : 0}
          >
            <span className="gi2-knob" />
          </button>
        </div>
      ))}
    </>
  );
}

export function GlassSettingsList() {
  const [state, setState] = useState(SETTINGS);
  const toggle = (id: string) =>
    setState((cur) => cur.map((s) => (s.id === id ? { ...s, on: !s.on } : s)));
  const [mref, h] = useMeasuredHeight(198);
  const draw = useCallback(drawCap(20), []);
  return (
    <div className="gi2-settings-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Settings" style={{ borderRadius: 20 }}>
        <div className="gi2-settings" role="group" aria-label="Settings">
          <SettingsBody state={state} onToggle={toggle} />
        </div>
        <div className="gi2-settings gi2-measure" aria-hidden="true" ref={mref}>
          <SettingsBody state={state} measure />
        </div>
      </GlassStage>
    </div>
  );
}
