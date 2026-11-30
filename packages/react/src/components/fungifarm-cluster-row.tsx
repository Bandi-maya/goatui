"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmClusterRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Clusters picked by species. */
  picks: FungifarmPick[];
}

export interface FungifarmPick {
  id: string;
  /** Species as written. */
  label: string;
  /** Clusters picked. */
  clusters: number;
}

/** A clusters picked row. One line for each species with a dot for each cluster up to ten and the count at the right, and a line in words (Cluster Oyster 8, Shiitake 5, 13 picked). Counts are props from the desk, nothing is advised. */
const FungifarmClusterRow = React.forwardRef<HTMLDivElement, FungifarmClusterRowProps>(({ picks, className, ...props }, ref) => {
  const total = picks.reduce((a, p) => a + p.clusters, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{picks.map((p) => (<li key={p.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="w-16 shrink-0">{p.label}</span><span className="flex flex-1 gap-1">{Array.from({ length: Math.min(p.clusters, 10) }, (_, i) => (<span key={i} className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />))}</span><span className="w-6 text-right tabular-nums">{p.clusters}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Cluster ${picks.map((p) => `${p.label} ${p.clusters}`).join(", ")}, ${total} picked`}</p>
    </div>
  );
});
FungifarmClusterRow.displayName = "FungifarmClusterRow";

export { FungifarmClusterRow };
