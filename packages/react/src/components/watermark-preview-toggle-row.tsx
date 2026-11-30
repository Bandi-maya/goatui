"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface WatermarkPreviewToggleRowProps extends Base {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** Switch row for the watermark on proof previews. The helper line says what the client sees. */
export const WatermarkPreviewToggleRow = React.forwardRef<HTMLDivElement, WatermarkPreviewToggleRowProps>(({ checked, onCheckedChange, className, label, ...props }, ref) => {
  const id = React.useId();
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="grid w-0 min-w-0 flex-1"><span id={id} className="text-sm font-semibold text-foreground">{label ?? "Watermark on previews"}</span><span role="status" className="text-xs text-muted-foreground">{checked ? "Previews show the watermark" : "Previews are clean"}</span></div>
      <button type="button" role="switch" aria-checked={checked} aria-labelledby={id} onClick={() => onCheckedChange(!checked)} className={cn("relative h-6 w-11 shrink-0 appearance-none rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", checked ? "bg-primary" : "bg-muted-foreground/40")}><span className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-primary-foreground shadow transition-transform motion-reduce:transition-none", checked ? "translate-x-5" : "translate-x-0")} /></button>
    </div>
  );
});
WatermarkPreviewToggleRow.displayName = "WatermarkPreviewToggleRow";
