"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FungifarmKitpackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grow kit packs with sales and stock. */
  packs: FungifarmKit[];
}

export interface FungifarmKit {
  id: string;
  /** Pack as written. */
  label: string;
  /** Kits sold today. */
  sold: number;
  /** Kits in stock. */
  stock: number;
}

/** A grow kit packs row. One line for each pack with the name, sold and in stock as two small counts, and a line in words (Kitpack 9 sold, 14 in stock). Counts are props from the desk, nothing is advised. */
const FungifarmKitpackRow = React.forwardRef<HTMLDivElement, FungifarmKitpackRowProps>(({ packs, className, ...props }, ref) => {
  const sold = packs.reduce((a, p) => a + p.sold, 0);
  const stock = packs.reduce((a, p) => a + p.stock, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{packs.map((p) => (<li key={p.id} className="flex items-center gap-2 rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold text-foreground"><span className="flex-1">{p.label}</span><span className="rounded-md bg-foreground px-1.5 font-bold tabular-nums text-card">{`${p.sold} sold`}</span><span className="rounded-md border-2 border-dashed border-border px-1.5 tabular-nums">{`${p.stock} in`}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Kitpack ${sold} sold, ${stock} in stock`}</p>
    </div>
  );
});
FungifarmKitpackRow.displayName = "FungifarmKitpackRow";

export { FungifarmKitpackRow };
