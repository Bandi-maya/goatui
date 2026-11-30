"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LivestreamLinkRowProps extends Base {
  /** Stream title. */
  stream: string;
  state: "scheduled" | "live" | "recorded";
  onOpen?: () => void;
}

/** Livestream link row. Says Scheduled, Live now or Recording available, with a Watch button. */
export const LivestreamLinkRow = React.forwardRef<HTMLDivElement, LivestreamLinkRowProps>(({ stream, state, onOpen, className, label, ...props }, ref) => {
  const names = { scheduled: "Scheduled", live: "Live now", recorded: "Recording available" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? stream}</p>
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground mt-1", state === "live" ? "bg-success/15" : "bg-muted")}>{names[state]}</span>
      </div>
      {onOpen && <button type="button" onClick={onOpen} aria-label={`Watch: ${stream}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Watch</button>}
    </div>
  );
});
LivestreamLinkRow.displayName = "LivestreamLinkRow";
