"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WatchedLotsAlertRowProps extends Base {
  lot: string;
  /** What changed, for example "Bidding opens in 1 hour". */
  alert: string;
  onRemove?: () => void;
}

/** Watched lots alert row with a Remove button. */
export const WatchedLotsAlertRow = React.forwardRef<HTMLDivElement, WatchedLotsAlertRowProps>(({ lot, alert, onRemove, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? lot}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{alert}</p>
      </div>
      {onRemove && <button type="button" onClick={onRemove} aria-label={`Remove ${lot} from watched lots`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Remove</button>}
    </div>
  );
});
WatchedLotsAlertRow.displayName = "WatchedLotsAlertRow";
