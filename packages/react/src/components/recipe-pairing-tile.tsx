"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecipePairingTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The produce this recipe uses. */
  produce: string;
  recipe: string;
  /** Minutes to cook. */
  minutes: number;
  /** Other stall items the recipe needs. */
  extras: readonly string[];
  /** Called when Add all is pressed. */
  onAdd?: () => void;
}

/** A recipe pairing tile. The recipe, its time, what else it needs from the market as a list, and one Add all button that names how many items it adds. */
const RecipePairingTile = React.forwardRef<HTMLDivElement, RecipePairingTileProps>(({ produce, recipe, minutes, extras, onAdd, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Goes with {produce}</p>
    <p className="mt-1 text-sm font-semibold text-foreground">{recipe}</p>
    <p className="text-xs tabular-nums text-muted-foreground">{minutes} minutes</p>
    <p className="mt-3 text-xs font-semibold text-foreground">Also from the market</p>
    <ul className="mt-1 flex flex-col gap-0.5">{extras.map((e) => <li key={e} className="flex items-center gap-1.5 text-sm text-foreground"><span aria-hidden className="h-1.5 w-1.5 rounded-full bg-foreground" />{e}</li>)}</ul>
    <button type="button" onClick={onAdd} className="mt-3 min-h-10 w-full rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background transition-opacity duration-150 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Add all {extras.length + 1} to basket</button>
  </div>
));
RecipePairingTile.displayName = "RecipePairingTile";

export { RecipePairingTile };
