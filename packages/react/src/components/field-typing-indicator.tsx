"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FieldTypingIndicatorProps extends Omit<LoaderBaseProps, "children"> {
  /** Names of people typing in this field. */
  names: string[];
}

/** "Sam is typing" line with three dots. Dots stop under reduced motion. */
export const FieldTypingIndicator = React.forwardRef<HTMLDivElement, FieldTypingIndicatorProps>(({ names, className, label, ...props }, ref) => {
  const text = names.length === 0 ? "" : names.length === 1 ? `${names[0]} is typing` : names.length === 2 ? `${names[0]} and ${names[1]} are typing` : `${names[0]} and ${names.length - 1} others are typing`;
  return (
    <div ref={ref} role="status" aria-live="polite" aria-label={label} className={cn("inline-flex min-h-4 items-center gap-1.5 text-[11px] text-muted-foreground", className)} {...props}>
      {names.length > 0 && (<><span aria-hidden="true" className="inline-flex gap-0.5">{[0, 1, 2].map((i) => <span key={i} className="size-1 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${i * 120}ms` }} />)}</span>{text}</>)}
    </div>
  );
});
FieldTypingIndicator.displayName = "FieldTypingIndicator";
