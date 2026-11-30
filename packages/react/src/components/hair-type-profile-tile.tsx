"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairTypeProfileTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  client?: string;
  hairType?: string;
  density?: string;
  porosity?: string;
  scalpNote?: string;
}

/** Hair type profile tile: a client's hair type, density, porosity and scalp notes. */
export const HairTypeProfileTile = React.forwardRef<HTMLDivElement, HairTypeProfileTileProps>(function HairTypeProfileTile(
  { className, client = "Aditya Rao", hairType = "Wavy, 2B", density = "High", porosity = "Medium", scalpNote = "Dry scalp, avoid strong menthol products", ...props }, ref
) {
  const facts: [string, string][] = [["Type", hairType], ["Density", density], ["Porosity", porosity]];
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{client}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {facts.map(([k, v]) => (
          <div key={k} className="rounded-md bg-muted px-2 py-1.5">
            <p className="text-[10px] text-muted-foreground">{k}</p>
            <p className="break-words text-xs font-medium text-foreground">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 break-words text-xs text-muted-foreground">{scalpNote}</p>
    </div>
  );
});
