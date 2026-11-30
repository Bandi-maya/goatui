"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SheetHandleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible hint for what dragging does. */
  label?: string;
}

/** Pull sheet handle: the grabber at the top of a draggable sheet. */
export const SheetHandle = React.forwardRef<HTMLDivElement, SheetHandleProps>(function SheetHandle(
  { className, label = "Drag to resize", ...props }, ref
) {
  return (
    <div ref={ref} role="separator" aria-orientation="horizontal" aria-label={label} className={cn("flex w-full cursor-grab justify-center py-2", className)} {...props}>
      <span aria-hidden="true" className="h-1 w-9 rounded-full bg-muted-foreground/30" />
    </div>
  );
});
