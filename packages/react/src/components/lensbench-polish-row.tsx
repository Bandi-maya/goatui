"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchPolishRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Passes planned for the lens. */
  planned: number;
  /** Controlled passes done. */
  done?: number;
  /** Initial passes done when uncontrolled. */
  defaultDone?: number;
  /** Called with the passes done when they change. */
  onDoneChange?: (n: number) => void;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A polish passes row. One segment per planned pass (solid when done), a Remove pass and an Add pass button, and the count in words (2 of 4 passes done, All 4 passes done, No passes done). Controlled or uncontrolled, the count stays between zero and the plan. Passes are counted at the bench, nothing is advised. */
const LensbenchPolishRow = React.forwardRef<HTMLDivElement, LensbenchPolishRowProps>(({ planned, done, defaultDone = 0, onDoneChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultDone);
  const cur = Math.min(planned, Math.max(0, done ?? inner));
  const set = (n: number) => { const c = Math.min(planned, Math.max(0, n)); if (done === undefined) setInner(c); onDoneChange?.(c); };
  const btn = "min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: planned }, (_, i) => <span key={i} className={cn("h-4 flex-1 rounded-md border-2 border-foreground", i < cur ? "bg-foreground" : "bg-card")} />)}</div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" className={btn} disabled={cur <= 0} onClick={() => set(cur - 1)}>Remove pass</button>
        <p role="status" className="text-center text-xs font-semibold text-foreground">{cur === 0 ? "No passes done" : cur === planned ? `All ${planned} passes done` : `${cur} of ${planned} passes done`}</p>
        <button type="button" className={btn} disabled={cur >= planned} onClick={() => set(cur + 1)}>Add pass</button>
      </div>
    </div>
  );
});
LensbenchPolishRow.displayName = "LensbenchPolishRow";

export { LensbenchPolishRow };
