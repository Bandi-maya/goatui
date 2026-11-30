"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ViewerStripProps extends Omit<LoaderBaseProps, "children"> {
  /** Names of people viewing right now. */
  viewers: string[];
  /** Names shown before "and N others". */
  maxNames?: number;
  /** Your own name is skipped and replaced by "You". */
  self?: string;
}

/** One line that says who is viewing. */
export const ViewerStrip = React.forwardRef<HTMLDivElement, ViewerStripProps>(({ viewers, maxNames = 2, self, className, label, ...props }, ref) => {
  const others = viewers.filter((v) => v !== self);
  const shown = others.slice(0, maxNames);
  const more = others.length - shown.length;
  const parts = [...(self && viewers.includes(self) ? ["You"] : []), ...shown];
  let text = "No one else is viewing";
  if (parts.length) {
    const lead = parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0];
    text = more > 0 ? `${parts.join(", ")} and ${more} ${more === 1 ? "other" : "others"} viewing` : `${lead} ${parts.length === 1 && parts[0] !== "You" ? "is" : "are"} viewing`;
    if (parts.length === 1 && parts[0] === "You") text = "Only you are viewing";
  }
  return (
    <div ref={ref} role="status" aria-label={label} className={cn("box-border inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground", className)} {...props}>
      <span aria-hidden="true" className="size-2 rounded-full bg-success" />{text}
    </div>
  );
});
ViewerStrip.displayName = "ViewerStrip";
