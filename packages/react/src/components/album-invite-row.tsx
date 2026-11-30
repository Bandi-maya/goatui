"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AlbumInviteRowProps extends Base {
  album: string;
  /** Who invited. */
  from: string;
  /** Photo count. */
  photos?: number;
  onAccept?: () => void;
  onDecline?: () => void;
}

/** Shared album invite with accept and decline. */
export const AlbumInviteRow = React.forwardRef<HTMLDivElement, AlbumInviteRowProps>(({ album, from, photos, onAccept, onDecline, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="min-w-[10rem] flex-1 overflow-hidden"><p className="m-0 truncate text-sm font-semibold text-foreground">{label ?? album}</p><p className="m-0 truncate text-xs text-muted-foreground">{from} invited you{photos !== undefined ? ` \u00b7 ${photos} photos` : ""}</p></div>
    {onDecline && <button type="button" onClick={onDecline} aria-label={`Decline ${album}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Decline</button>}
    {onAccept && <button type="button" onClick={onAccept} aria-label={`Join ${album}`} className="h-8 shrink-0 appearance-none rounded-full border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Join</button>}
  </div>
));
AlbumInviteRow.displayName = "AlbumInviteRow";
