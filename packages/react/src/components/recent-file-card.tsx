"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecentFileCardProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  name: string;
  /** Type tag, three letters, for example PDF. */
  tag: string;
  /** When it was opened, for example 2 h ago. */
  opened: string;
  /** Where it lives, for example Downloads. */
  location?: string;
}

/** A card for a rail of recent files. A tall page shaped preview with the type tag, the name over two lines, when it was opened and where it lives. Sized for a sideways list, it does not shrink. */
const RecentFileCard = React.forwardRef<HTMLButtonElement, RecentFileCardProps>(({ name, tag, opened, location, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} className={cn("flex w-28 shrink-0 flex-col rounded-md border border-border bg-card p-2 text-left hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
    <span aria-hidden className="relative flex h-20 w-full items-end justify-start rounded-sm border-2 border-foreground bg-muted p-1 text-xs font-semibold text-foreground"><span className="absolute right-0 top-0 h-3 w-3 border-b-2 border-l-2 border-foreground bg-card" />{tag}</span>
    <span className="mt-1.5 line-clamp-2 break-words text-sm font-semibold leading-tight text-foreground">{name}</span>
    <span className="mt-0.5 text-xs text-muted-foreground">{opened}</span>
    {location && <span className="truncate text-xs text-muted-foreground">{location}</span>}
  </button>
));
RecentFileCard.displayName = "RecentFileCard";

export { RecentFileCard };
