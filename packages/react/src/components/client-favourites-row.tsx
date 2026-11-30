"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ClientFavouritesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Client name. */
  client: string;
  /** Favourites chosen so far. */
  chosen: number;
  /** Favourites the package includes. */
  allowed: number;
  /** Called when Send reminder is pressed, shown while the client has chosen fewer than allowed. */
  onRemind?: () => void;
}

/** A client selection favourites row. Client, chosen over allowed favourites as a row of square marks with the count in words, and a state: Selection complete (success), Choose 4 more (primary) or Over by 2, extras are charged (warning). Send reminder button while short. */
const ClientFavouritesRow = React.forwardRef<HTMLDivElement, ClientFavouritesRowProps>(({ client, chosen, allowed, onRemind, className, ...props }, ref) => {
  const over = chosen > allowed, done = chosen === allowed, left = allowed - chosen;
  const word = over ? `Over by ${chosen - allowed}, extras are charged` : done ? "Selection complete" : `Choose ${left} more`;
  const cells = Math.min(allowed, 20);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", over ? "border-warning" : done ? "border-success" : "border-primary", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{client}</p><p className="text-xs font-semibold tabular-nums text-foreground">{chosen} of {allowed} chosen</p></div>
      <div aria-hidden className="mt-2 flex flex-wrap gap-1">{Array.from({ length: cells }, (_, i) => <span key={i} className={cn("h-3 w-3 rounded-md border-2 border-foreground", i < chosen ? "bg-foreground" : "bg-card")} />)}</div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2"><p role="status" className="text-xs font-semibold text-foreground">{word}</p>{left > 0 && <button type="button" onClick={onRemind} className="min-h-10 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Send reminder</button>}</div>
    </div>
  );
});
ClientFavouritesRow.displayName = "ClientFavouritesRow";

export { ClientFavouritesRow };
