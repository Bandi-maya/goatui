"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PhotoSpecCheckRowProps extends Base {
  checks: { name: string; met: boolean }[];
}

/** Photo spec check list. Each check says Met or Not met. */
export const PhotoSpecCheckRow = React.forwardRef<HTMLDivElement, PhotoSpecCheckRowProps>(({ checks, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? "Photo checks"} · {checks.filter((c) => c.met).length} of {checks.length} met</p>
      <ul className="m-0 mt-1 list-none p-0">
        {checks.map((it, i) => <li key={i} className="flex items-start gap-3 py-1"><span className="w-0 min-w-0 flex-1 break-words text-sm text-foreground">{it.name}</span><span className="shrink-0 text-xs font-semibold text-foreground">{it.met ? "Met" : "Not met"}</span></li>)}
      </ul>
    </div>
  );
});
PhotoSpecCheckRow.displayName = "PhotoSpecCheckRow";
