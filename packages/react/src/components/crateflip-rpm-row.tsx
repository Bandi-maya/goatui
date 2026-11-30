"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipRpmRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Speeds on offer in revolutions a minute. Defaults to 33, 45 and 78. */
  speeds?: number[];
  /** Controlled speed. */
  selected?: number;
  /** Initial speed when uncontrolled. */
  defaultSelected?: number;
  /** Called with the speed when the choice changes. */
  onSelectedChange?: (speed: number) => void;
}

const DEFAULT = [33, 45, 78];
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

/** A record speed row. A radio group of speeds, the chosen one outlined with the primary token and a tick, arrow keys move among them, and a line in words (33 rpm, or Pick a speed). Speeds are props from the counter, nothing is played. */
const CrateflipRpmRow = React.forwardRef<HTMLDivElement, CrateflipRpmRowProps>(({ speeds = DEFAULT, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(speeds.map(String), selected === undefined ? undefined : String(selected), defaultSelected === undefined ? undefined : String(defaultSelected), (id) => onSelectedChange?.(Number(id)));
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Speed" className="flex gap-2">
        {speeds.map((n, i) => { const on = String(n) === cur; return (
          <button key={n} type="button" role="radio" aria-checked={on} data-id={String(n)} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(String(n))} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 items-center justify-center rounded-md border-2 bg-card text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 flex-1 gap-1", on ? "border-primary" : "border-border")}>{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}{n}</button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur === undefined ? "Pick a speed" : `${cur} rpm`}</p>
    </div>
  );
});
CrateflipRpmRow.displayName = "CrateflipRpmRow";

export { CrateflipRpmRow };
