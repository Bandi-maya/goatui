"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PrioritySenderStarProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "title"> {
  sender: string;
  starred: boolean;
  onStarredChange: (starred: boolean) => void;
  /** Shows the words next to the star. */
  showText?: boolean;
}

/** Star toggle that marks a sender as priority. */
export const PrioritySenderStar = React.forwardRef<HTMLButtonElement, PrioritySenderStarProps>(({ sender, starred, onStarredChange, showText, className, ...props }, ref) => (
  <button ref={ref} type="button" aria-pressed={starred} aria-label={starred ? `Remove ${sender} from priority senders` : `Mark ${sender} as priority sender`} onClick={() => onStarredChange(!starred)} className={cn("box-border inline-flex h-9 min-w-9 appearance-none items-center justify-center gap-1.5 rounded-full border bg-transparent px-2 text-sm font-semibold transition-transform active:scale-90 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", starred ? "border-warning text-warning" : "border-border text-muted-foreground hover:bg-muted", className)} {...props}>
    <span aria-hidden className="text-lg leading-none">{starred ? "\u2605" : "\u2606"}</span>{showText && <span className="text-xs">{starred ? "Priority" : "Mark priority"}</span>}
  </button>
));
PrioritySenderStar.displayName = "PrioritySenderStar";
