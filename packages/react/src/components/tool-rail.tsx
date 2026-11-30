"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface CanvasTool { id: string; label: string; /** Shortcut letter shown in the tooltip and label. */ key?: string; icon?: React.ReactNode }
export interface ToolRailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  tools?: CanvasTool[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Lay the rail out in a row instead of a column. */
  horizontal?: boolean;
}

const s = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const icons: Record<string, React.ReactNode> = {
  select: <svg {...s}><path d="M5 3.500 15 9l-4.500 1.200L8.800 15z" /></svg>,
  hand: <svg {...s}><path d="M7 10V5a1 1 0 0 1 2 0v4M9 9V4a1 1 0 0 1 2 0v5M11 9V5a1 1 0 0 1 2 0v5M13 8a1 1 0 0 1 2 0v4a5 5 0 0 1-5 5H9a4 4 0 0 1-3-1.500L3.500 11a1 1 0 0 1 1.600-1.200L7 12" /></svg>,
  pen: <svg {...s}><path d="m4 16 1-4L13.500 3.500a1.500 1.500 0 0 1 2 0l1 1a1.500 1.500 0 0 1 0 2L8 15z" /></svg>,
  shape: <svg {...s}><rect x="3" y="9" width="8" height="8" rx="2" /><circle cx="13" cy="7" r="4" /></svg>,
  text: <svg {...s}><path d="M4 5V4h12v1M10 4v12M8 16h4" /></svg>,
  note: <svg {...s}><path d="M4 4h12v8l-4 4H4z" /><path d="M12 16v-4h4" /></svg>,
  eraser: <svg {...s}><path d="m8 16-4-4 7-7a1.500 1.500 0 0 1 2 0l2 2a1.500 1.500 0 0 1 0 2l-7 7zM8 16h8" /></svg>,
};
const defaults: CanvasTool[] = [{ id: "select", label: "Select", key: "V" }, { id: "hand", label: "Hand", key: "H" }, { id: "pen", label: "Pen", key: "P" }, { id: "shape", label: "Shape", key: "R" }, { id: "text", label: "Text", key: "T" }, { id: "note", label: "Note", key: "N" }, { id: "eraser", label: "Eraser", key: "E" }];

/** A rail of canvas tools. One is active at a time, arrow keys move through them, and a shortcut letter selects a tool when focus is on the rail. */
const ToolRail = React.forwardRef<HTMLDivElement, ToolRailProps>(({ tools = defaults, value, defaultValue, onValueChange, horizontal, className, ...props }, ref) => {
  const [v, setV] = useControllable<string>(value, defaultValue ?? tools[0]?.id ?? "", onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent, i: number) => {
    const fwd = horizontal ? "ArrowRight" : "ArrowDown", back = horizontal ? "ArrowLeft" : "ArrowUp";
    const d = e.key === fwd ? 1 : e.key === back ? -1 : 0;
    if (d) { e.preventDefault(); const n = (i + d + tools.length) % tools.length; setV(tools[n].id); refs.current[n]?.focus(); return; }
    const hit = tools.findIndex((t) => t.key && t.key.toLowerCase() === e.key.toLowerCase());
    if (hit >= 0 && !e.metaKey && !e.ctrlKey) { setV(tools[hit].id); refs.current[hit]?.focus(); }
  };
  return (
    <div ref={ref} role="toolbar" aria-label="Canvas tools" aria-orientation={horizontal ? "horizontal" : "vertical"} className={cn("inline-flex max-w-full self-start gap-1 rounded-full border border-border bg-card p-1", horizontal ? "flex-row" : "flex-col", className)} {...props}>
      {tools.map((t, i) => (
        <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" aria-pressed={v === t.id} aria-label={t.label + (t.key ? " (" + t.key + ")" : "")} title={t.label + (t.key ? " (" + t.key + ")" : "")} tabIndex={v === t.id ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setV(t.id)}
          className={cn("inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v === t.id ? "bg-primary text-primary-foreground" : "text-foreground [@media(hover:hover)]:hover:bg-muted")}>
          {t.icon ?? icons[t.id] ?? <span aria-hidden className="text-xs font-semibold">{t.label.charAt(0)}</span>}
        </button>
      ))}
    </div>
  );
});
ToolRail.displayName = "ToolRail";
export { ToolRail };
