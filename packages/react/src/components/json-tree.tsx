"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";

export interface JsonTreeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Any JSON-compatible value. */
  data: unknown;
  /** Depth that starts open. */
  defaultDepth?: number;
}

function Node({ name, value, depth, open0 }: { name?: string; value: unknown; depth: number; open0: number }) {
  const [open, setOpen] = React.useState(depth < open0);
  const isObj = value !== null && typeof value === "object";
  const key = name !== undefined && <span className="text-foreground">{name}<span className="text-muted-foreground">: </span></span>;
  if (!isObj) {
    const cls = typeof value === "string" ? "text-emerald-500" : typeof value === "number" ? "text-amber-500" : "text-sky-500";
    return <div className="flex min-h-7 items-center pl-6 font-mono text-xs">{key}<span className={cn("break-all", cls)}>{typeof value === "string" ? JSON.stringify(value) : String(value)}</span></div>;
  }
  const entries = Array.isArray(value) ? value.map((v, i) => [String(i), v] as const) : Object.entries(value as object);
  const [a, b] = Array.isArray(value) ? ["[", "]"] : ["{", "}"];
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-7 w-full items-center gap-1 rounded-full pr-2 text-left font-mono text-xs active:scale-[0.99] [@media(hover:hover)]:hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ChevronRightIcon className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out", open && "rotate-90")} aria-hidden />{key}<span className="text-muted-foreground">{a}{!open && <> {entries.length} {entries.length === 1 ? "item" : "items"} </>}{!open && b}</span>
      </button>
      {open && <div className="ml-2 border-l border-border pl-2">{entries.map(([k, v]) => <Node key={k} name={k} value={v} depth={depth + 1} open0={open0} />)}<div className="pl-6 font-mono text-xs text-muted-foreground">{b}</div></div>}
    </div>
  );
}

/** A collapsible JSON viewer. Strings, numbers and literals are colored by type, containers show their size when closed. */
const JsonTree = React.forwardRef<HTMLDivElement, JsonTreeProps>(({ data, defaultDepth = 1, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-[28rem] max-w-full overflow-x-auto rounded-2xl border border-border bg-card p-3", className)} {...props}><Node value={data} depth={0} open0={defaultDepth} /></div>
));
JsonTree.displayName = "JsonTree";

export { JsonTree };
