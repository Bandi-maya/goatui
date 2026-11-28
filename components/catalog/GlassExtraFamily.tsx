"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRects, type SpringRect } from "./liquid-glass";

/* Liquid glass input extras drawn with the real glass4 engine and the
   approved Drive recipes (cap, capSel, strip) UNMODIFIED: filter bar, rating
   stars, upload dropzone. Ink is theme-aware; responsive from the start
   (tighter padding and type under 480px). Visuals live in
   GlassExtraFamily.css. */

const FILTERS = ["All", "Glass", "Buttons", "Forms", "Charts", "Nav"];

type Rect = { left: number; top: number; width: number; height: number };

export function GlassFilterBar() {
  const [on, setOn] = useState<string[]>(["All"]);
  const barRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<SpringRect[]>([]);
  const toggle = (f: string) =>
    setOn((cur) =>
      f === "All" ? ["All"] : cur.includes(f) ? cur.filter((x) => x !== f && x !== "All").length ? cur.filter((x) => x !== f && x !== "All") : ["All"] : [...cur.filter((x) => x !== "All"), f]
    );
  const measure = useCallback(() => {
    const bar = barRef.current;
    const stage = bar?.closest("[data-stage]");
    if (!bar || !stage) return;
    const br = stage.getBoundingClientRect();
    const rs: SpringRect[] = Array.from(bar.querySelectorAll<HTMLElement>(".gxf-chip.on")).map((el) => {
      const er = el.getBoundingClientRect();
      return { left: er.left - br.left, top: er.top - br.top, width: er.width, height: er.height, id: el.dataset.lens };
    });
    setTargets(rs);
  }, [on]);
  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);
  const lens = useSpringRects(targets);
  const draw = useCallback(({ glass4, W, H }: any) => {
    /* strip behind the whole chip row (wraps to two rows under 480px, so the
       panel follows the stage height) */
    const hw = W / 2 - 4, hh = H / 2 - 4;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, hh > 24 ? 24 : hh), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    for (const r of lens) {
      if (r.width === 0) continue;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, ihw = r.width / 2, ihh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
    }
  }, [lens]);
  const boxRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(48);
  useLayoutEffect(() => {
    const m = () => { const el = boxRef.current; if (el) setH(Math.ceil(el.offsetHeight)); };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);
  const chips = (hidden: boolean) => (
    <div className={"gxf-bar" + (hidden ? " gxf-measure" : "")} role={hidden ? undefined : "group"} aria-label={hidden ? undefined : "Filters"} ref={hidden ? boxRef : barRef} data-stage={hidden ? undefined : true} aria-hidden={hidden || undefined}>
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          tabIndex={hidden ? -1 : undefined}
          className={"gxf-chip" + (on.includes(f) ? " on" : "")}
          data-lens={f}
          aria-pressed={hidden ? undefined : on.includes(f)}
          onClick={hidden ? undefined : () => toggle(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
  return (
    <GlassStage height={h} draw={draw} className="gxf-stage-bar" style={{ borderRadius: 999 }} ariaLabel="Filters">
      {chips(false)}
      {chips(true)}
    </GlassStage>
  );
}

export function GlassRating({ max = 5, initial = 3, label = "Rating" }: { max?: number; initial?: number; label?: string }) {
  const [val, setVal] = useState(initial);
  const [hover, setHover] = useState(0);
  const show = hover || val;
  const boxRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(240);
  useLayoutEffect(() => {
    const measure = () => { const el = boxRef.current; if (el) setW(Math.ceil(el.offsetWidth) + 10); };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const [targets, setTargets] = useState<SpringRect[]>([]);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const m = () => {
      const br = box.getBoundingClientRect();
      const stars = Array.from(box.querySelectorAll<HTMLElement>(".gxf-star"));
      if (show > 0 && stars.length >= show) {
        const a = stars[0].getBoundingClientRect(), b = stars[show - 1].getBoundingClientRect();
        setTargets([{ id: "rate", left: a.left - br.left - 4, top: a.top - br.top - 2, width: b.right - a.left + 8, height: a.height + 4 }]);
      } else setTargets([]);
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, [show]);
  const lens = useSpringRects(targets);
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 4, hh = H / 2 - 4;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 16), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    for (const r of lens) {
      if (r.width < 2) continue;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, ihw = r.width / 2, ihh = r.height / 2;
      glass4({ sdf: sdfRR(cx, cy, ihw, ihh, ihh), x0: cx - ihw - 30, y0: cy - ihh - 30, x1: cx + ihw + 30, y1: cy + ihh + 30, ...RECIPES.capSel });
    }
  }, [lens]);
  return (
    <GlassStage height={54} draw={draw} className="gxf-stage-rate" style={{ borderRadius: 16, width: w }} ariaLabel={label}>
      <div className="gxf-rate" role="radiogroup" aria-label={label} ref={boxRef}>
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={n === val}
            aria-label={n + " star" + (n > 1 ? "s" : "")}
            className={"gxf-star" + (n <= show ? " on" : "")}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setVal(n)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 1.8 12.5 7l5.7.5-4.3 3.8 1.3 5.6L10 13.9l-5.2 3-0.3-5.7L1 7.5 6.8 6.6 10 1.8Z" />
            </svg>
          </button>
        ))}
        <span className="gxf-rate-val" aria-live="polite">{val}/{max}</span>
      </div>
    </GlassStage>
  );
}

export function GlassDropzone() {
  const [over, setOver] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const pick = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFiles(Array.from(e.target.files || []).map((f) => f.name));
  const draw = useCallback(({ glass4, W, H }: any) => {
    const hw = W / 2 - 5, hh = H / 2 - 5;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, 20), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
  }, []);
  return (
    <GlassStage height={170} draw={draw} className="gxf-stage-drop" style={{ borderRadius: 20 }} ariaLabel="Upload dropzone">
      <label
        className={"gxf-drop" + (over ? " over" : "")}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); setFiles(Array.from(e.dataTransfer.files).map((f) => f.name)); }}
      >
        <input type="file" multiple className="gxf-drop-input" onChange={pick} />
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 16V6m0 0-4 4m4-4 4 4M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
        </svg>
        {files.length === 0 ? (
          <>
            <strong>Drop files here or browse</strong>
            <span>SVG, PNG, JPG or MP4, up to 16 MB</span>
          </>
        ) : (
          <ul className="gxf-drop-files" aria-live="polite">
            {files.map((f) => <li key={f}>{f}</li>)}
          </ul>
        )}
      </label>
    </GlassStage>
  );
}
