"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ArrowArm = "left" | "right";

export interface ArrowGuardSize {
  id: string;
  /** Size as written, for example Medium. */
  label: string;
  /** Forearm range as written, for example 22 to 25 cm. */
  range: string;
  /** Guards left in this size. */
  left: number;
}

export interface ArrowGuardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sizes on offer. */
  sizes: ArrowGuardSize[];
  /** Controlled selected size id. */
  selected?: string;
  /** Initial selected size id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the size id when the choice changes. */
  onSelectedChange?: (id: string) => void;
  /** Controlled arm. */
  arm?: ArrowArm;
  /** Initial arm when uncontrolled. */
  defaultArm?: ArrowArm;
  /** Called with the arm when it changes. */
  onArmChange?: (arm: ArrowArm) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};

/** An arm guard row. A left or right arm choice as two radio buttons, then a radio group of sizes with the forearm range and guards left in words (3 left, None left). Sizes with none left are disabled and dashed. The line writes the choice (Medium, left arm). Arrow keys move each choice. Sizes are props, nothing is fitted or advised. */
const ArrowGuardRow = React.forwardRef<HTMLDivElement, ArrowGuardRowProps>(({ sizes, selected, defaultSelected, onSelectedChange, arm, defaultArm, onArmChange, className, ...props }, ref) => {
  const open = sizes.filter((s) => s.left > 0);
  const { cur, pick, onKey } = useRadio(open.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  const a = useRadio(["left", "right"], arm, defaultArm, onArmChange ? (id) => onArmChange(id as ArrowArm) : undefined);
  const ch = open.find((s) => s.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Arm" className="mb-2 grid grid-cols-2 gap-2">
        {(["left", "right"] as const).map((s, i) => { const on = a.cur === s; return (
          <button key={s} type="button" role="radio" aria-checked={on} data-id={s} tabIndex={on || (a.cur === undefined && i === 0) ? 0 : -1} onClick={() => a.pick(s)} onKeyDown={(e) => a.onKey(e, i)} className={cn("flex min-h-10 items-center justify-center gap-1 rounded-md border-2 bg-card p-2 text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{s === "left" ? "Left arm" : "Right arm"}</button>); })}
      </div>
      <div role="radiogroup" aria-label="Size" className="flex flex-col gap-2">
        {sizes.map((s) => { const ok = s.left > 0; const oi = open.findIndex((o) => o.id === s.id); const on = s.id === cur && ok; return (
          <button key={s.id} type="button" role="radio" aria-checked={on} aria-disabled={!ok} disabled={!ok} data-id={s.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !ok && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{s.label}</span><span className="block text-xs text-muted-foreground">{s.range}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!ok ? "None left" : on ? "Selected" : `${s.left} left`}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.label}${a.cur ? `, ${a.cur} arm` : ""}` : "Pick a size"}</p>
    </div>
  );
});
ArrowGuardRow.displayName = "ArrowGuardRow";

export { ArrowGuardRow };
