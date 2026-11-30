"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FarmerStoryCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  farm: string;
  farmer: string;
  /** Years the farm has run. */
  years: number;
  /** Distance to the market text, for example 12 km away. */
  distance: string;
  /** The story. Long text folds behind a Read more button. */
  story: string;
  /** Short practice notes shown as tags. */
  practices?: readonly string[];
}

/** A farmer story card. A drawn initials mark instead of a photo, the farm, the farmer, years and distance, a short story that folds behind Read more, and practice tags. */
const FarmerStoryCard = React.forwardRef<HTMLDivElement, FarmerStoryCardProps>(({ farm, farmer, years, distance, story, practices = [], className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const long = story.length > 110;
  const initials = farmer.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center gap-3">
        <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-sm font-semibold text-foreground">{initials}</span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{farm}</p>
          <p className="text-xs text-muted-foreground">{farmer}, {years} {years === 1 ? "year" : "years"} farming, {distance}</p>
        </div>
      </div>
      <p id={id} className={cn("mt-3 text-sm text-foreground", long && !open && "line-clamp-2")}>{story}</p>
      {long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="mt-1 inline-flex min-h-8 items-center gap-1 rounded-md px-1 text-xs font-semibold text-foreground underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{open ? "Read less" : "Read more"}</button>}
      {practices.length > 0 && <ul className="mt-2 flex flex-wrap gap-1.5">{practices.map((p) => <li key={p} className="rounded-md border border-border bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">{p}</li>)}</ul>}
    </div>
  );
});
FarmerStoryCard.displayName = "FarmerStoryCard";

export { FarmerStoryCard };
