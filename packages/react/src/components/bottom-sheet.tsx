"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BottomSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Sheet snap point: peek shows a stub, half and full grow. */
  detent?: "peek" | "half" | "full";
  title?: string;
  children?: React.ReactNode;
}

/** Bottom sheet with detents: a mobile sheet snapped to peek, half or full height. */
export const BottomSheet = React.forwardRef<HTMLDivElement, BottomSheetProps>(function BottomSheet(
  { className, detent = "half", title, children, ...props }, ref
) {
  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="false"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col rounded-t-2xl border border-b-0 border-border bg-card shadow-lg transition-[max-height] duration-300 ease-out motion-reduce:transition-none",
        detent === "peek" ? "max-h-16" : detent === "half" ? "max-h-72" : "max-h-[32rem]",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full bg-muted-foreground/30" />
      {title && <p className="px-4 pt-2 text-sm font-semibold text-foreground">{title}</p>}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">{children}</div>
    </div>
  );
});
