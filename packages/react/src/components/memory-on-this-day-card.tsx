"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MemoryOnThisDayCardProps extends Base {
  /** How long ago, passed in, for example "3 years ago". */
  ago: string;
  title: string;
  place?: string;
  src?: string;
  onOpen?: () => void;
  onShare?: () => void;
}

/** "On this day" memory card with a photo, how long ago and optional open and share. */
export const MemoryOnThisDayCard = React.forwardRef<HTMLDivElement, MemoryOnThisDayCardProps>(({ ago, title, place, src, onOpen, onShare, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">{src && <img src={src} alt="" className="h-full w-full object-cover" />}</div>
    <div className="min-w-[8rem] flex-1 overflow-hidden"><p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "On this day"} {"\u00b7"} {ago}</p><p className="m-0 truncate text-sm font-semibold text-foreground">{title}</p>{place && <p className="m-0 truncate text-xs text-muted-foreground">{place}</p>}</div>
    {onOpen && <button type="button" onClick={onOpen} aria-label={`Open memory: ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Open</button>}
    {onShare && <button type="button" onClick={onShare} aria-label={`Share memory: ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Share</button>}
  </div>
));
MemoryOnThisDayCard.displayName = "MemoryOnThisDayCard";
