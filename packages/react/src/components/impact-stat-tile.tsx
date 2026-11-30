"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/np-utils";

export interface ImpactStatTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

/** A big number with what it means, for example "1,200 meals served". */
const ImpactStatTile = React.forwardRef<HTMLDivElement, ImpactStatTileProps>(({ value, label, description, icon, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "w-48", className)} {...props}>
    {icon ? <span aria-hidden="true" className="text-xl">{icon}</span> : null}
    <div className="text-3xl font-bold tabular-nums">{value}</div>
    <strong className="block text-sm">{label}</strong>
    {description ? <p className="mt-1 text-xs text-muted-foreground">{description}</p> : null}
  </div>
));
ImpactStatTile.displayName = "ImpactStatTile";

export { ImpactStatTile };
