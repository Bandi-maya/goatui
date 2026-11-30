"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface YogastudioLightDimmerRowProps extends Base {
  /** Light dimmer text, as given. */
  lights: string;
  /** Whether dimmed. */
  dimmed: boolean;
}

/** Light dimmer row. Says Dimmed or Bright. */
export const YogastudioLightDimmerRow = React.forwardRef<HTMLDivElement, YogastudioLightDimmerRowProps>(({ lights, dimmed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Light dimmer"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{lights}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", dimmed ? "bg-success/15" : "bg-muted")}>{dimmed ? "Dimmed" : "Bright"}</span>
    </div>
  );
});
YogastudioLightDimmerRow.displayName = "YogastudioLightDimmerRow";
