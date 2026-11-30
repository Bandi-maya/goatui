"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BrewhouseMashTunRowProps extends Base {
  /** Mash tun text, as given. */
  tun: string;
  /** Whether cleaned. */
  cleaned: boolean;
}

/** Mash tun row. Says Cleaned or Not cleaned. */
export const BrewhouseMashTunRow = React.forwardRef<HTMLDivElement, BrewhouseMashTunRowProps>(({ tun, cleaned, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Mash tun"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{tun}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", cleaned ? "bg-success/15" : "bg-muted")}>{cleaned ? "Cleaned" : "Not cleaned"}</span>
    </div>
  );
});
BrewhouseMashTunRow.displayName = "BrewhouseMashTunRow";
