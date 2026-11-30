"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type NodeState = "done" | "current" | "locked";
export interface JourneyNode { id: string; label: string; state: NodeState; /** Stars won, 0 to 3. */ stars?: number }
export interface JourneyNodesProps extends React.HTMLAttributes<HTMLOListElement> {
  nodes: readonly JourneyNode[];
  onNodeSelect?: (id: string) => void;
}

/** Round level nodes joined by a line, for a kids course map. Done nodes show up to three stars, the current node is larger, locked nodes are dashed and say Locked. Wraps in rows of four. */
const JourneyNodes = React.forwardRef<HTMLOListElement, JourneyNodesProps>(({ nodes, onNodeSelect, className, ...props }, ref) => (
  <ol ref={ref} className={cn("grid grid-cols-4 gap-y-5", className)} {...props}>
    {nodes.map((n, i) => (
      <li key={n.id} className="relative flex flex-col items-center">
        {i % 4 !== 0 && <span aria-hidden className="absolute right-1/2 top-7 h-0.5 w-full bg-border" />}
        <button type="button" disabled={n.state === "locked"} aria-current={n.state === "current" ? "step" : undefined} aria-label={`${n.label}, ${n.state === "locked" ? "locked" : n.state === "done" ? `done, ${n.stars ?? 0} stars` : "current"}`} onClick={() => onNodeSelect?.(n.id)}
          className={cn("relative z-10 flex items-center justify-center rounded-full border-4 text-lg font-semibold tabular-nums transition-transform active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n.state === "current" ? "h-16 w-16 border-foreground bg-primary text-primary-foreground" : "h-14 w-14", n.state === "done" && "border-primary bg-card text-foreground", n.state === "locked" && "border-dashed border-border bg-muted text-muted-foreground")}>{n.state === "locked" ? <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="9" width="12" height="8" rx="2" /><path d="M7 9V6.5a3 3 0 0 1 6 0V9" /></svg> : i + 1}</button>
        <span aria-hidden className="mt-1 h-3 text-[11px] tracking-tight text-foreground">{n.state === "done" ? "★".repeat(n.stars ?? 0) + "☆".repeat(3 - (n.stars ?? 0)) : ""}</span>
        <span aria-hidden className="max-w-16 truncate text-xs text-muted-foreground">{n.label}</span>
      </li>))}
  </ol>
));
JourneyNodes.displayName = "JourneyNodes";

export { JourneyNodes };
