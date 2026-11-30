"use client";

import * as React from "react";
import { CopyButton } from "../lib/dev-kit";
import { cn } from "../lib/utils";

export interface JsonViewerProps {
  data: unknown;
  /** Levels open at first. Default 1. */
  defaultDepth?: number;
  className?: string;
}

function Leaf({ v }: { v: unknown }) {
  if (typeof v === "string") return <span className="text-success">&quot;{v}&quot;</span>;
  if (typeof v === "number") return <span className="text-primary">{String(v)}</span>;
  if (typeof v === "boolean") return <span className="text-warning">{String(v)}</span>;
  return <span className="text-muted-foreground">null</span>;
}

function Node({ k, v, depth, open0 }: { k?: string; v: unknown; depth: number; open0: number }) {
  const isObj = v !== null && typeof v === "object";
  const [open, setOpen] = React.useState(depth < open0);
  const entries = isObj ? (Array.isArray(v) ? v.map((x, i) => [String(i), x] as const) : Object.entries(v as object)) : [];
  const label = k !== undefined ? <span className="text-foreground">&quot;{k}&quot;: </span> : null;
  if (!isObj) return <div role="treeitem" aria-level={depth + 1} className="min-h-6 pl-5 font-mono text-xs">{label}<Leaf v={v} /></div>;
  const arr = Array.isArray(v);
  const [o, c] = arr ? ["[", "]"] : ["{", "}"];
  return (
    <div role="treeitem" aria-level={depth + 1} aria-expanded={open}>
      <button type="button" onClick={() => setOpen(!open)} aria-label={`${open ? "Collapse" : "Expand"} ${k ?? "root"}`} className="flex min-h-6 items-center gap-1 rounded font-mono text-xs hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <svg viewBox="0 0 10 10" width="10" height="10" fill="currentColor" className={cn("transition-transform motion-reduce:transition-none", open && "rotate-90")} aria-hidden="true"><path d="M3 1.5 7.5 5 3 8.5z" /></svg>
        {label}{o}{!open && <span className="text-muted-foreground"> {entries.length} {entries.length === 1 ? "item" : "items"} </span>}{!open && c}
      </button>
      {open && (
        <div role="group" className="ml-3 border-l border-border pl-2">
          {entries.map(([ek, ev]) => <Node key={ek} k={arr ? undefined : ek} v={ev} depth={depth + 1} open0={open0} />)}
        </div>
      )}
      {open && <div className="pl-5 font-mono text-xs">{c}</div>}
    </div>
  );
}

/** Collapsible JSON tree with a Copy button for the formatted JSON. */
function JsonViewer({ data, defaultDepth = 1, className }: JsonViewerProps) {
  const text = React.useMemo(() => JSON.stringify(data, null, 2) ?? "null", [data]);
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="flex justify-end"><CopyButton text={text} label="Copy JSON" /></div>
      <div role="tree" aria-label="JSON"><Node v={data} depth={0} open0={defaultDepth} /></div>
    </div>
  );
}

export { JsonViewer };
