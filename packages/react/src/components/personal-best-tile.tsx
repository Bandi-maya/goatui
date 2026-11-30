"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PersonalBestTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Species name. */
  species: string;
  /** Length in cm. */
  lengthCm: number;
  /** Weight in kg. */
  weightKg?: number;
  /** Date text. */
  date: string;
  /** Where it was caught. */
  spot: string;
  /** Previous best length in cm. */
  previousCm?: number;
}

/** A personal best tile. Species, the length in large type, weight, date and spot, and a comparison in words (Up 4 cm on your previous best) when the previous best is given. */
const PersonalBestTile = React.forwardRef<HTMLDivElement, PersonalBestTileProps>(({ species, lengthCm, weightKg, date, spot, previousCm, className, ...props }, ref) => {
  const diff = previousCm === undefined ? null : Math.round((lengthCm - previousCm) * 10) / 10;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border-2 border-success bg-card p-3", className)} {...props}>
      <p className="text-xs text-muted-foreground">Personal best, {species}</p>
      <p className="mt-0.5 text-3xl font-semibold leading-none text-foreground">{lengthCm}<span className="ml-1 text-sm font-semibold">cm</span></p>
      <p className="mt-1 text-xs text-foreground">{weightKg !== undefined ? `${weightKg} kg, ` : ""}{spot}, {date}</p>
      {diff !== null && <p className="mt-1 text-xs font-semibold text-foreground">{diff > 0 ? `Up ${diff} cm on your previous best` : diff < 0 ? `Down ${-diff} cm on your previous best` : "Level with your previous best"}</p>}
    </div>
  );
});
PersonalBestTile.displayName = "PersonalBestTile";

export { PersonalBestTile };
