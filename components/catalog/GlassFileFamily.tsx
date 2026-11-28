"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { GlassStage, RECIPES, sdfRR, useSpringRect } from "./liquid-glass"; 

/* Liquid glass utility surfaces drawn with the real glass4 engine and the
   approved Drive recipes (cap, capSel) UNMODIFIED: file list with a tweened
   selection lens, swatch picker with a glass selection ring, copy field.
   Ink is theme-aware; responsive from the start. Panel heights come from
   hidden measure nodes (the measure rule must stay AFTER the overlay rule
   in the CSS file). */

type Rect = { left: number; top: number; width: number; height: number };
const ZERO: Rect = { left: 0, top: 0, width: 0, height: 0 };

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

/* Panel + optional selection lens drawn in one stage. */
function panelWithLens(radius: number, lensRadius: number, lens: Rect, inset = 0) {
  return ({ glass4, W, H }: any) => {
    const hw = W / 2 - 1, hh = H / 2 - 1;
    glass4({ sdf: sdfRR(W / 2, H / 2, hw, hh, Math.min(radius, hh)), x0: W / 2 - hw - 30, y0: H / 2 - hh - 30, x1: W / 2 + hw + 30, y1: H / 2 + hh + 30, ...RECIPES.cap });
    if (lens.width > inset * -2 + 4) {
      const l = lens.left - inset, t = lens.top - inset, w = lens.width + inset * 2, h = lens.height + inset * 2;
      const cx = l + w / 2, cy = t + h / 2, lw = w / 2 - 1, lh = h / 2 - 1;
      glass4({ sdf: sdfRR(cx, cy, lw, lh, Math.min(lensRadius, lh)), x0: cx - lw - 30, y0: cy - lh - 30, x1: cx + lw + 30, y1: cy + lh + 30, ...RECIPES.capSel });
    }
  };
}

/* ---------- file list ---------- */

const FILES = [
  { name: "glass-button.tsx", size: "4.2 KB", kind: "tsx" },
  { name: "recipe-notes.md", size: "1.8 KB", kind: "doc" },
  { name: "tokens-dark.json", size: "12 KB", kind: "data" },
];

function FileIcon({ kind }: { kind: string }) {
  return (
    <span className={"gfl-ico " + kind} aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none">
        <path d="M4 1.5h5.5L12.5 5v9.5H4z" />
        <path d="M9.5 1.5V5H12.5" />
      </svg>
    </span>
  );
}

function FileRows({ sel, onSel, measure }: { sel: number; onSel?: (i: number) => void; measure?: boolean }) {
  return (
    <ul className={"gfl-list" + (measure ? " gfl-measure" : "")} aria-label={measure ? undefined : "Project files"} aria-hidden={measure || undefined}>
      {FILES.map((f, i) => (
        <li key={f.name}>
          <button
            className={"gfl-row" + (sel === i ? " on" : "")}
            aria-pressed={measure ? undefined : sel === i}
            onClick={() => onSel?.(i)}
            tabIndex={measure ? -1 : 0}
          >
            <FileIcon kind={f.kind} />
            <span className="gfl-name">{f.name}</span>
            <span className="gfl-size">{f.size}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function GlassFileList() {
  const [sel, setSel] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [mref, h] = useMeasuredHeight(150);
  const [rect, setRect] = useState<Rect>(ZERO);
  useLayoutEffect(() => {
    const read = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const row = wrap.querySelectorAll<HTMLElement>(".gfl-row")[sel];
      if (!row) return;
      const next = { left: row.offsetLeft, top: row.offsetTop, width: row.offsetWidth, height: row.offsetHeight };
      setRect((p) => (p.left === next.left && p.top === next.top && p.width === next.width && p.height === next.height ? p : next));
    };
    read();
    const ro = new ResizeObserver(read);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [sel]);
  const lens = useSpringRect(rect);
  const draw = useCallback(panelWithLens(16, 11, lens), [lens.left, lens.top, lens.width, lens.height]);
  return (
    <div className="gfl-list-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Project files" style={{ borderRadius: 16 }}>
        <div ref={wrapRef}>
          <FileRows sel={sel} onSel={setSel} />
        </div>
        <div ref={mref}>
          <FileRows sel={sel} measure />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- swatch picker ---------- */

const SWATCHES = [
  { id: "ocean", label: "Ocean blue" },
  { id: "slate", label: "Slate" },
  { id: "sand", label: "Warm sand" },
  { id: "ink", label: "Ink" },
];

function SwatchBody({ picked, onPick, measure }: { picked: string; onPick?: (id: string) => void; measure?: boolean }) {
  return (
    <>
      <span className="gfl-swatches-label" id={measure ? undefined : "gfl-sw-label"}>Accent</span>
      <div className="gfl-swatch-row" role={measure ? undefined : "radiogroup"} aria-labelledby={measure ? undefined : "gfl-sw-label"}>
        {SWATCHES.map((s) => (
          <button
            key={s.id}
            className={"gfl-swatch " + s.id + (picked === s.id ? " on" : "")}
            role={measure ? undefined : "radio"}
            aria-checked={measure ? undefined : picked === s.id}
            aria-label={measure ? undefined : s.label}
            onClick={() => onPick?.(s.id)}
            tabIndex={measure ? -1 : 0}
          >
            {picked === s.id && (
              <svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="m2.5 6.2 2.4 2.4 4.6-5" /></svg>
            )}
          </button>
        ))}
      </div>
      <span className="gfl-swatch-name" aria-live={measure ? undefined : "polite"}>
        {SWATCHES.find((s) => s.id === picked)?.label}
      </span>
    </>
  );
}

export function GlassSwatchPicker() {
  const [picked, setPicked] = useState("ocean");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [rect, setRect] = useState<Rect>(ZERO);
  useLayoutEffect(() => {
    const read = () => {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const sw = wrap.querySelector<HTMLElement>(".gfl-swatch." + picked);
      if (!sw) return;
      const next = { left: sw.offsetLeft, top: sw.offsetTop, width: sw.offsetWidth, height: sw.offsetHeight };
      setRect((p) => (p.left === next.left && p.top === next.top && p.width === next.width && p.height === next.height ? p : next));
    };
    read();
    const ro = new ResizeObserver(read);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [picked]);
  const lens = useSpringRect(rect);
  /* Lens ring inflated 4px past the swatch so the glass rim shows around the circle. */
  const draw = useCallback(panelWithLens(16, 999, lens, 4), [lens.left, lens.top, lens.width, lens.height]);
  return (
    <div className="gfl-swatches-wrap" ref={wrapRef}>
      {/* static hidden copy sizes the wrap so the panel keeps its natural width */}
      <div className="gfl-swatches gfl-swatches-size" aria-hidden="true">
        <SwatchBody picked={picked} measure />
      </div>
      <GlassStage height={0} draw={draw} ariaLabel="Accent color" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: 16 }}>
        <div className="gfl-swatches gfl-swatches-overlay">
          <SwatchBody picked={picked} onPick={setPicked} />
        </div>
      </GlassStage>
    </div>
  );
}

/* ---------- copy field ---------- */

export function GlassCopyField() {
  const [copied, setCopied] = useState(false);
  const value = "npx goatui add glass-card";
  const [mref, h] = useMeasuredHeight(48);
  const draw = useCallback(panelWithLens(13, 11, ZERO), []);
  return (
    <div className="gfl-copy-wrap">
      <GlassStage height={h} draw={draw} ariaLabel="Copy install command" style={{ borderRadius: 13 }}>
        <div className="gfl-copy">
          <code className="gfl-copy-value">{value}</code>
          <button
            className="gfl-copy-btn"
            aria-label={copied ? "Copied" : "Copy command"}
            aria-live="polite"
            onClick={() => {
              if (typeof navigator !== "undefined" && navigator.clipboard) {
                navigator.clipboard.writeText(value).catch(() => {});
              }
              setCopied(true);
              setTimeout(() => setCopied(false), 1600);
            }}
          >
            {copied ? (
              <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m2.5 7.2 3 3 6-6.5" /></svg>
            ) : (
              <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <rect x="4.5" y="4.5" width="8" height="8" rx="1.8" />
                <path d="M9.5 4.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1" />
              </svg>
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="gfl-copy gfl-measure" aria-hidden="true" ref={mref}>
          <code className="gfl-copy-value">{value}</code>
          <span className="gfl-copy-btn">
            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="4.5" y="4.5" width="8" height="8" rx="1.8" />
              <path d="M9.5 4.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1" />
            </svg>
            Copy
          </span>
        </div>
      </GlassStage>
    </div>
  );
}
