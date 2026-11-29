"use client";
import "./SliderPadFamily.css";

import * as React from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Delete02Icon } from "@hugeicons/core-free-icons";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/* v01 · XYPad — two values on one pad: drag a crosshair in 2D instead of two 1D sliders. */
export function XYPad() {
  // Shadow offset tuner: x = horizontal offset (-24..24px), y = vertical offset (-8..32px)
  const XMIN = -24, XMAX = 24, YMIN = -8, YMAX = 32;
  const [pt, setPt] = React.useState({ x: 8, y: 16 });
  const [drag, setDrag] = React.useState(false);
  const padRef = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const snap = (v: { x: number; y: number }) => {
    // gentle magnet to the zero lines
    const x = Math.abs(v.x) <= 2 ? 0 : v.x;
    const y = Math.abs(v.y - 12) <= 2 ? 12 : v.y;
    return { x, y };
  };

  const fromEvent = (e: { clientX: number; clientY: number }) => {
    const r = padRef.current!.getBoundingClientRect();
    const tx = clamp((e.clientX - r.left) / r.width, 0, 1);
    const ty = clamp((e.clientY - r.top) / r.height, 0, 1);
    return snap({
      x: Math.round(XMIN + tx * (XMAX - XMIN)),
      y: Math.round(YMIN + (1 - ty) * (YMAX - YMIN)),
    });
  };

  const px = ((pt.x - XMIN) / (XMAX - XMIN)) * 100;
  const py = (1 - (pt.y - YMIN) / (YMAX - YMIN)) * 100;

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 4 : 1;
    const map: Record<string, { x: number; y: number }> = {
      ArrowLeft: { x: pt.x - d, y: pt.y },
      ArrowRight: { x: pt.x + d, y: pt.y },
      ArrowUp: { x: pt.x, y: pt.y + d },
      ArrowDown: { x: pt.x, y: pt.y - d },
      Home: { x: 0, y: 12 },
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    const n = map[e.key];
    setPt({ x: clamp(n.x, XMIN, XMAX), y: clamp(n.y, YMIN, YMAX) });
  };

  return (
    <div className="sp sp-card">
      <div className="sp-head">
        <span className="sp-label">Drop shadow</span>
        <span className="sp-num">
          x {pt.x > 0 ? `+${pt.x}` : pt.x}px · y {pt.y > 0 ? `+${pt.y}` : pt.y}px
        </span>
      </div>
      <div className="sp-pad-row">
        <div
          className="sp-pad"
          ref={padRef}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            setDrag(true);
            setPt(fromEvent(e));
          }}
          onPointerMove={(e) => drag && setPt(fromEvent(e))}
          onPointerUp={() => setDrag(false)}
          onPointerCancel={() => setDrag(false)}
        >
          <span className="sp-axis sp-axis-x" aria-hidden="true" />
          <span className="sp-axis sp-axis-y" aria-hidden="true" />
          <span className="sp-cross sp-cross-v" style={{ left: `${px}%` }} aria-hidden="true" />
          <span className="sp-cross sp-cross-h" style={{ top: `${py}%` }} aria-hidden="true" />
          <span className="sp-corner sp-corner-t">up</span>
          <span className="sp-corner sp-corner-b">down</span>
          <span className="sp-corner sp-corner-l">left</span>
          <span className="sp-corner sp-corner-r">right</span>
          <div className="sp-handle-pos" style={{ left: `${px}%`, top: `${py}%` }}>
            <button
              type="button"
              className="sp-handle"
              data-drag={drag}
              aria-label="Shadow offset"
              aria-valuetext={`horizontal ${pt.x} pixels, vertical ${pt.y} pixels`}
              onKeyDown={onKey}
            >
              <motion.span
                className="sp-dot"
                animate={{ scale: drag && !reduced ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
              />
            </button>
          </div>
        </div>
        <div className="sp-preview" aria-hidden="true">
          <div
            className="sp-chip"
            style={{
              boxShadow: `${pt.x}px ${pt.y}px 24px hsl(var(--foreground) / 0.28)`,
              transform: reduced ? undefined : "translateZ(0)",
            }}
          >
            Card
          </div>
        </div>
      </div>
      <p className="sp-hint">Drag the dot or use arrow keys. Home centres both axes.</p>
    </div>
  );
}

/* v02 · GradientStops — multi-stop gradient editor: click the bar to add stops, drag to move, recolour or delete. */
type Stop = { id: number; pos: number; color: number };

const PALETTE = [
  { name: "Blue", hsl: "217 91% 60%" },
  { name: "Teal", hsl: "190 80% 42%" },
  { name: "Emerald", hsl: "160 84% 39%" },
  { name: "Green", hsl: "140 60% 45%" },
  { name: "Amber", hsl: "38 92% 50%" },
  { name: "Orange", hsl: "24 90% 52%" },
  { name: "Red", hsl: "0 72% 55%" },
  { name: "Slate", hsl: "220 14% 46%" },
];

export function GradientStops() {
  const nextId = React.useRef(3);
  const [stops, setStops] = React.useState<Stop[]>([
    { id: 1, pos: 8, color: 0 },
    { id: 2, pos: 92, color: 4 },
  ]);
  const [sel, setSel] = React.useState<number>(1);
  const [dragId, setDragId] = React.useState<number | null>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const sorted = [...stops].sort((a, b) => a.pos - b.pos);
  const selected = stops.find((s) => s.id === sel) ?? sorted[0];

  const posFromEvent = (e: { clientX: number }) => {
    const r = barRef.current!.getBoundingClientRect();
    return clamp(Math.round(((e.clientX - r.left) / r.width) * 100), 0, 100);
  };

  const addStop = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest(".sp-stop")) return;
    const id = nextId.current++;
    const pos = posFromEvent(e);
    setStops((a) => [...a, { id, pos, color: selected.color }]);
    setSel(id);
    setDragId(id);
  };

  const moveStop = (e: React.PointerEvent) => {
    if (dragId === null) return;
    const pos = posFromEvent(e);
    setStops((a) => a.map((s) => (s.id === dragId ? { ...s, pos } : s)));
  };

  const gradient = `linear-gradient(90deg, ${sorted.map((s) => `hsl(${PALETTE[s.color].hsl}) ${s.pos}%`).join(", ")})`;

  return (
    <div className="sp sp-card">
      <div className="sp-head">
        <span className="sp-label">Gradient</span>
        <span className="sp-num">{stops.length} stops</span>
      </div>
      <div
        className="sp-bar-zone"
        ref={barRef}
        onPointerDown={addStop}
        onPointerMove={moveStop}
        onPointerUp={() => setDragId(null)}
        onPointerCancel={() => setDragId(null)}
      >
        <div className="sp-bar" style={{ background: gradient }} />
        <AnimatePresence initial={false}>
          {sorted.map((s) => (
            <motion.div
              key={s.id}
              className="sp-stop-pos"
              style={{ left: `${s.pos}%` }}
              initial={reduced ? false : { opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              <button
                type="button"
                className="sp-stop"
                data-sel={sel === s.id}
                style={{ background: `hsl(${PALETTE[s.color].hsl})` }}
                aria-label={`Stop at ${s.pos} percent, ${PALETTE[s.color].name}`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                  setSel(s.id);
                  setDragId(s.id);
                }}
                onKeyDown={(e) => {
                  const d = e.shiftKey ? 10 : 1;
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault();
                    const np = clamp(s.pos + (e.key === "ArrowRight" ? d : -d), 0, 100);
                    setStops((a) => a.map((x) => (x.id === s.id ? { ...x, pos: np } : x)));
                  }
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSel(s.id);
                  }
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {selected && (
        <div className="sp-editor">
          <div className="sp-swatches" role="radiogroup" aria-label="Stop colour">
            {PALETTE.map((p, i) => (
              <button
                key={p.name}
                type="button"
                role="radio"
                aria-checked={selected.color === i}
                className="sp-swatch"
                data-on={selected.color === i}
                style={{ background: `hsl(${p.hsl})` }}
                aria-label={p.name}
                onClick={() => setStops((a) => a.map((s) => (s.id === selected.id ? { ...s, color: i } : s)))}
              />
            ))}
          </div>
          <div className="sp-editor-side">
            <span className="sp-num">{selected.pos}%</span>
            <button
              type="button"
              className="sp-del"
              disabled={stops.length <= 2}
              aria-label="Delete stop"
              onClick={() => {
                const rest = stops.filter((s) => s.id !== selected.id);
                setStops(rest);
                setSel(rest[0]?.id ?? 0);
              }}
            >
              <HugeiconsIcon icon={Delete02Icon} size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      )}
      <p className="sp-hint">Click the bar to add a stop. Drag stops to move them.</p>
    </div>
  );
}

export const SLIDER_PAD_FAMILY = [
  { id: "v01", name: "XYPad", Component: XYPad },
  { id: "v02", name: "GradientStops", Component: GradientStops },
] as const;
