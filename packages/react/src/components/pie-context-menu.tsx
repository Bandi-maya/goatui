"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { EASE_OUT } from "../lib/date-shared";

export interface PieAction {
  label: string;
  icon?: React.ReactNode;
}

export interface PieContextMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  actions?: PieAction[];
  hint?: string;
  onSelect?: (label: string) => void;
}

const DEFAULT_ACTIONS: PieAction[] = [
  { label: "Cut" }, { label: "Copy" }, { label: "Paste" },
  { label: "Duplicate" }, { label: "Rename" }, { label: "Delete" },
];

function wedgePath(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${p(r0, a0)} L${p(r1, a0)} A${r1},${r1} 0 ${large} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 ${large} 0 ${p(r0, a0)} Z`;
}

/** Migration of gallery MenuFamily.PieContextMenu. Radial (pie) menu opened by right-click, pointer-angle selection. */
export const PieContextMenu = React.forwardRef<HTMLDivElement, PieContextMenuProps>(function PieContextMenu(
  { className, actions = DEFAULT_ACTIONS, hint = "Right-click (or click) for the pie menu", onSelect, ...props }, ref
) {
  const reduce = useReducedMotion();
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const [hot, setHot] = React.useState(-1);
  const [chosen, setChosen] = React.useState<string | null>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!pos) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setPos(null); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [pos]);

  const openAt = (e: React.MouseEvent) => {
    e.preventDefault();
    const b = stageRef.current!.getBoundingClientRect();
    setChosen(null);
    setPos({
      x: Math.max(96, Math.min(e.clientX - b.left, b.width - 96)),
      y: Math.max(96, Math.min(e.clientY - b.top, b.height - 96)),
    });
  };

  const onMove = (e: React.MouseEvent) => {
    if (!pos) return;
    const rect = stageRef.current!.getBoundingClientRect();
    const dx = e.clientX - (rect.left + pos.x);
    const dy = e.clientY - (rect.top + pos.y);
    const dist = Math.hypot(dx, dy);
    if (dist < 26 || dist > 110) { setHot(-1); return; }
    const n = actions.length;
    const seg = (Math.PI * 2) / n;
    let a = Math.atan2(dy, dx) + seg / 2 + Math.PI / 2;
    a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    setHot(Math.floor(a / seg) % n);
  };

  const pick = (i: number) => {
    setChosen(actions[i].label);
    setPos(null);
    onSelect?.(actions[i].label);
  };

  const N = actions.length;
  const seg = (Math.PI * 2) / N;

  return (
    <div
      ref={(node) => {
        (stageRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      role="application"
      aria-label="Canvas, right click for radial menu"
      onContextMenu={openAt}
      onClick={(e) => { if (!pos) openAt(e); }}
      onMouseMove={onMove}
      className={cn("relative h-[280px] w-full select-none overflow-hidden rounded-xl border border-dashed border-border bg-card", className)}
      {...props}
    >
      {!pos && (
        <p className="flex h-full items-center justify-center gap-1.5 px-6 text-center text-xs text-muted-foreground">
          {hint}
          {chosen && <span className="font-semibold text-foreground"> · last: {chosen}</span>}
        </p>
      )}
      <AnimatePresence>
        {pos && (
          <motion.div
            className="absolute z-30"
            style={{ left: pos.x - 96, top: pos.y - 96 }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <svg width="192" height="192" viewBox="0 0 192 192" role="menu" aria-label="Quick actions">
              {actions.map((a, i) => {
                const a0 = -Math.PI / 2 - seg / 2 + i * seg + 0.03;
                const a1 = a0 + seg - 0.06;
                return (
                  <path
                    key={a.label}
                    d={wedgePath(96, 96, 30, 88, a0, a1)}
                    role="menuitem"
                    aria-label={a.label}
                    onClick={() => pick(i)}
                    className={cn(
                      "cursor-pointer stroke-border transition-colors",
                      hot === i ? "fill-primary stroke-primary" : "fill-popover hover:fill-muted"
                    )}
                    strokeWidth="1"
                  />
                );
              })}
              <circle cx="96" cy="96" r="24" className="cursor-pointer fill-card stroke-border" strokeWidth="1" onClick={() => setPos(null)}>
                <title>Close</title>
              </circle>
            </svg>
            {actions.map((a, i) => {
              const mid = -Math.PI / 2 + i * seg;
              const lx = 96 + 59 * Math.cos(mid);
              const ly = 96 + 59 * Math.sin(mid);
              return (
                <span
                  key={a.label}
                  aria-hidden
                  className={cn("pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-[9px] font-bold uppercase tracking-wide", hot === i ? "text-primary-foreground" : "text-muted-foreground")}
                  style={{ left: lx, top: ly }}
                >
                  {a.label}
                </span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
