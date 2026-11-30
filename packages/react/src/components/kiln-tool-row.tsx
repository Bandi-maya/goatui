"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnTool {
  id: string;
  /** Tool as written, for example Rib. */
  name: string;
  /** Studio tools left to borrow. */
  left: number;
}

export interface KilnToolRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tools in the studio kit. */
  tools: KilnTool[];
  /** Controlled ids of the borrowed tools. */
  borrowed?: string[];
  /** Initial ids of the borrowed tools when uncontrolled. */
  defaultBorrowed?: string[];
  /** Called with the borrowed ids when a tool is toggled. */
  onBorrowedChange?: (ids: string[]) => void;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A tool kit row. Each studio tool is a toggle button that reads Borrowing with a tick or Bring my own with an empty box, and how many are left in words (4 left, None left). A tool with none left is disabled unless already borrowed. A line counts the borrowed tools. Controlled or uncontrolled, tools are props. */
const KilnToolRow = React.forwardRef<HTMLDivElement, KilnToolRowProps>(({ tools, borrowed, defaultBorrowed, onBorrowedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultBorrowed ?? []);
  const cur = borrowed ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (borrowed === undefined) setInner(next); onBorrowedChange?.(next); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {tools.map((t) => { const on = cur.includes(t.id); const none = t.left === 0 && !on; return (
          <li key={t.id}>
            <button type="button" aria-pressed={on} disabled={none} onClick={() => flip(t.id)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", none && "border-dashed")}>
              <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{t.name}</span><span className="block text-xs text-muted-foreground">{t.left === 0 ? "None left" : `${t.left} left`}</span></span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <span aria-hidden className="block h-3 w-3 rounded-md border-2 border-foreground" />}{on ? "Borrowing" : "Bring my own"}</span>
            </button>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur.length === 0 ? "Bringing all my own" : `${cur.length} of ${plural(tools.length, "tool")} borrowed`}</p>
    </div>
  );
});
KilnToolRow.displayName = "KilnToolRow";

export { KilnToolRow };
