"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GameNightRsvpTileProps extends Base {
  going: number;
  maybe: number;
  declined: number;
  /** Seats at the table, optional. */
  seats?: number;
}

/** RSVP counts for game night. Each count has its word. */
export const GameNightRsvpTile = React.forwardRef<HTMLDivElement, GameNightRsvpTileProps>(({ going, maybe, declined, seats, className, label, ...props }, ref) => {
  const cell = (n: number, w: string) => <div className="min-w-0 flex-1"><p className="m-0 text-xl font-bold tabular-nums text-foreground">{n}</p><p className="m-0 text-xs text-muted-foreground">{w}</p></div>;
  return (
    <div ref={ref} role="group" aria-label={label ?? "RSVPs"} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex gap-3">{cell(going, "Going")}{cell(maybe, "Maybe")}{cell(declined, "Can't make it")}</div>
      {seats !== undefined && <p className={cn("m-0 mt-2 text-xs tabular-nums", going > seats ? "font-semibold text-destructive" : "text-muted-foreground")}>{going > seats ? `Over by ${going - seats}: ${going} going, ${seats} seats` : `${seats - going} of ${seats} seats open`}</p>}
    </div>
  );
});
GameNightRsvpTile.displayName = "GameNightRsvpTile";
