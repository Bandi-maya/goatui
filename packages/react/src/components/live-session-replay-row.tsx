"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LiveSessionReplayRowProps extends Base {
  session: string;
  /** Session date text. */
  date?: string;
  /** Length text, for example "58 min". */
  length?: string;
  /** False while the recording is still processing. */
  ready: boolean;
  onWatch?: () => void;
}

/** Live session replay row. Says Processing until the recording is ready, then shows a Watch button. */
export const LiveSessionReplayRow = React.forwardRef<HTMLDivElement, LiveSessionReplayRowProps>(({ session, date, length, ready, onWatch, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? session}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[date, length].filter(Boolean).join(" · ")}</p>
      </div>
      {ready ? <button type="button" onClick={onWatch} aria-label={`Watch ${session}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Watch</button> : <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted">Processing</span>}
    </div>
  );
});
LiveSessionReplayRow.displayName = "LiveSessionReplayRow";
