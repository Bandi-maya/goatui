"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlaceKind = "home" | "work" | "food" | "star" | "pin";

export interface SavedPlaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  name: string;
  address: string;
  kind?: PlaceKind;
  /** Travel time text from here, for example 12 min. */
  away?: string;
  onGo?: () => void;
  onRemove?: () => void;
}

const ICON: Record<PlaceKind, string> = { home: "M3 10l7-6 7 6M5 9v8h10V9", work: "M3 7h14v10H3zM7 7V4h6v3", food: "M6 3v6a2 2 0 004 0V3M8 9v8M14 3c-2 2-2 6 0 7v7", star: "M10 3l2.2 4.6 5 .6-3.7 3.5.9 5L10 14.2 5.6 16.7l.9-5L2.8 8.2l5-.6z", pin: "M10 3a5 5 0 015 5c0 4-5 9-5 9S5 12 5 8a5 5 0 015-5z" };
const LABEL: Record<PlaceKind, string> = { home: "Home", work: "Work", food: "Food", star: "Favourite", pin: "Place" };
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A saved place. A stroke icon in a square, name, address, how far away in time, and Go. The kind is also spoken as a hidden label so the icon is not the only cue. Remove is optional. */
const SavedPlaceRow = React.forwardRef<HTMLDivElement, SavedPlaceRowProps>(({ name, address, kind = "pin", away, onGo, onRemove, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[kind]} /></svg><span className="sr-only">{LABEL[kind]}</span></span>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{name}</p><p className="truncate text-xs text-muted-foreground">{address}{away ? `, ${away} away` : ""}</p></div>
    {onRemove && <button type="button" aria-label={`Remove ${name}`} onClick={onRemove} className={cn("min-h-10 rounded-md px-1 text-xs text-muted-foreground underline underline-offset-2", focus)}>Remove</button>}
    <button type="button" aria-label={`Go to ${name}`} onClick={onGo} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Go</button>
  </div>
));
SavedPlaceRow.displayName = "SavedPlaceRow";

export { SavedPlaceRow };
