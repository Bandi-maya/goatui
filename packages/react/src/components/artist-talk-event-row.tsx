"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ArtistTalkEventRowProps extends Base {
  /** Talk title. */
  talk: string;
  /** Date and time text. */
  when: string;
  reserved: boolean;
  onReserve?: () => void;
}

/** Artist talk row. Says Seat reserved, or shows a Reserve a seat button. */
export const ArtistTalkEventRow = React.forwardRef<HTMLDivElement, ArtistTalkEventRowProps>(({ talk, when, reserved, onReserve, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? talk}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{when}</p>
      </div>
      {reserved ? <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground  bg-success/15">Seat reserved</span> : <button type="button" onClick={onReserve} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reserve a seat</button>}
    </div>
  );
});
ArtistTalkEventRow.displayName = "ArtistTalkEventRow";
