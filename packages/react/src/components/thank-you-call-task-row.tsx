"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ThankYouCallTaskRowProps extends Base {
  donor: string;
  /** Phone text. */
  phone?: string;
  /** True once the call is made. */
  done: boolean;
  onDone?: () => void;
}

/** Thank-you call task. Says To call or Called. */
export const ThankYouCallTaskRow = React.forwardRef<HTMLDivElement, ThankYouCallTaskRowProps>(({ donor, phone, done, onDone, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? donor}</p>
        {phone && <p className="m-0 text-xs tabular-nums text-muted-foreground">{phone}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", done ? "bg-success/15" : "bg-warning/20")}>{done ? "Called" : "To call"}</span>
      {onDone && !done && <button type="button" onClick={onDone} aria-label={`Mark call to ${donor} done`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Done</button>}
    </div>
  );
});
ThankYouCallTaskRow.displayName = "ThankYouCallTaskRow";
