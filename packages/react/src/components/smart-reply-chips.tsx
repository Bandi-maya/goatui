"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SmartReplyChipsProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  replies: string[];
  onPick: (reply: string) => void;
}

/** Short reply suggestions as buttons. */
export const SmartReplyChips = React.forwardRef<HTMLDivElement, SmartReplyChipsProps>(({ replies, onPick, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Suggested replies"} className={cn("flex flex-wrap gap-2", className)} {...props}>
    {replies.map((r) => <button key={r} type="button" onClick={() => onPick(r)} className="box-border h-9 max-w-full appearance-none truncate rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{r}</button>)}
  </div>
));
SmartReplyChips.displayName = "SmartReplyChips";
