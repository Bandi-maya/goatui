"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KiteshopKindsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Kite types with the kites in stock. */
  kinds: KiteshopKind[];
}

export interface KiteshopKind {
  id: string;
  /** Type as written, such as Delta. */
  label: string;
  /** Kites in stock. */
  kites: number;
}

/** A kites by type row. A diamond for each type with its count in it and the largest solid, and a line in words (Kinds 3, 24 kites, most Delta). Counts are props from the counter, display only, nothing is advised. */
const KiteshopKindsRow = React.forwardRef<HTMLDivElement, KiteshopKindsRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.kites, 0);
  const top = Math.max(0, ...kinds.map((k) => k.kites));
  const most = kinds.find((k) => k.kites === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap justify-around gap-2 text-xs font-bold tabular-nums">{kinds.map((k) => (<li key={k.id} className="flex flex-col items-center gap-1"><span className={cn("flex h-12 w-12 rotate-45 items-center justify-center rounded-md border-2 border-foreground", k === most ? "bg-foreground text-background" : "bg-card text-foreground")}><span className="-rotate-45">{k.kites}</span></span><span className="mt-1 text-foreground">{k.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{kinds.length === 0 || !most || total === 0 ? "Kinds none in stock" : `Kinds ${kinds.length}, ${total} ${total === 1 ? "kite" : "kites"}, most ${most.label}`}</p>
    </div>
  );
});
KiteshopKindsRow.displayName = "KiteshopKindsRow";

export { KiteshopKindsRow };
