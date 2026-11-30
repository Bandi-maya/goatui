"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GuideRatioChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Guides on the tour. */
  guides: number;
  /** Guests on the tour. */
  guests: number;
  /** Most guests per guide in your plan. Supplied by the parent. */
  maxPerGuide: number;
}

/** A guide to guest ratio chip. The ratio in words (1 guide to 6 guests) and the state against the plan: Within plan (success) or Over plan by 2 guests (warning). The limit comes from the parent. */
const GuideRatioChip = React.forwardRef<HTMLSpanElement, GuideRatioChipProps>(({ guides, guests, maxPerGuide, className, ...props }, ref) => {
  const cap = guides * maxPerGuide, over = guests - cap;
  const word = guides <= 0 ? "No guide assigned" : over > 0 ? `Over plan by ${over} ${over === 1 ? "guest" : "guests"}` : "Within plan";
  return (
    <span ref={ref} role="status" className={cn("inline-flex max-w-full flex-wrap items-center gap-x-2 rounded-md border-2 bg-card px-1.5 py-0.5 text-xs font-semibold text-foreground", guides <= 0 || over > 0 ? "border-warning" : "border-success", className)} {...props}>
      <span>{guides} {guides === 1 ? "guide" : "guides"} to {guests} {guests === 1 ? "guest" : "guests"}</span><span>{word}</span>
    </span>
  );
});
GuideRatioChip.displayName = "GuideRatioChip";

export { GuideRatioChip };
