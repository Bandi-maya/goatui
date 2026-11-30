"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LotSummaryCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  lotNumber: string;
  title: string;
  /** Short line under the title. */
  detail?: string;
  currentBid: number;
  bids: number;
  /** Other people watching, not counting you. */
  watchers: number;
  /** Closing text, for example Closes Sat 14:00. */
  closes: string;
  currency?: string;
  watching?: boolean;
  defaultWatching?: boolean;
  onWatchChange?: (watching: boolean) => void;
  /** Image URL. A neutral block with the lot number shows when missing. */
  image?: string;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A lot in a catalogue. Photo, lot number, title, current bid, bid count, closing time, and a Watch toggle that moves the watchers count by one. Watching reads Watching with a filled mark. */
const LotSummaryCard = React.forwardRef<HTMLElement, LotSummaryCardProps>(({ lotNumber, title, detail, currentBid, bids, watchers, closes, currency = "$", watching, defaultWatching = false, onWatchChange, image, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultWatching), on = watching ?? inner, count = watchers + (on ? 1 : 0);
  return (
    <article ref={ref} className={cn("w-full max-w-xs overflow-hidden rounded-md border border-border bg-card", className)} {...props}>
      <div className="relative flex h-32 items-center justify-center border-b border-border bg-muted">{image ? <img src={image} alt="" className="h-full w-full object-cover" /> : <span aria-hidden className="text-2xl font-semibold text-muted-foreground">{lotNumber}</span>}<span className="absolute left-2 top-2 rounded-md bg-foreground px-1.5 text-xs font-semibold text-background">Lot {lotNumber}</span></div>
      <div className="p-3">
        <h3 className="break-words text-sm font-semibold text-foreground">{title}</h3>
        {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
        <div className="mt-2 flex items-baseline justify-between"><p className="text-xl font-semibold tabular-nums text-foreground">{currency}{currentBid.toLocaleString("en-US")}</p><p className="text-xs text-muted-foreground">{bids} bid{bids === 1 ? "" : "s"}</p></div>
        <p className="text-xs text-muted-foreground">{closes}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">{count} watching</p>
          <button type="button" aria-pressed={on} onClick={() => { setInner(!on); onWatchChange?.(!on); }} className={cn("flex min-h-10 items-center gap-1.5 rounded-md border-2 border-foreground px-3 text-sm font-semibold", on ? "bg-foreground text-background" : "text-foreground", focus)}><span aria-hidden className={cn("h-2.5 w-2.5 rounded-sm border-2 border-current", on && "bg-current")} />{on ? "Watching" : "Watch"}</button>
        </div>
      </div>
    </article>
  );
});
LotSummaryCard.displayName = "LotSummaryCard";

export { LotSummaryCard };
