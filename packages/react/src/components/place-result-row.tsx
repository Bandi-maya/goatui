"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PinIcon, StarIcon } from "../lib/geo";

export interface PlaceResultRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  name: string;
  address?: string;
  category?: string;
  /** Preformatted, such as "850 m". Use formatDistance. */
  distance?: string;
  /** 0 to 5. Shown with one decimal. */
  rating?: number;
  /** Text such as "Open until 9 PM". Not color only: the tone adds a dot and the text stays. */
  status?: string;
  statusTone?: "open" | "closed" | "neutral";
  selected?: boolean;
  /** Makes the row a button. */
  onSelect?: () => void;
  icon?: React.ReactNode;
}

const dot = { open: "bg-emerald-600", closed: "bg-destructive", neutral: "bg-muted-foreground" } as const;

/** One search result: name, address, category, distance, rating and open status. Pass onSelect to make it a button (44px high at least). */
export function PlaceResultRow({ name, address, category, distance, rating, status, statusTone = "neutral", selected = false, onSelect, icon, className, ...props }: PlaceResultRowProps) {
  const body = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">{icon ?? <PinIcon />}</span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate font-medium">{name}</span>
        {(category || address) && <span className="block truncate text-xs text-muted-foreground">{[category, address].filter(Boolean).join(" · ")}</span>}
        <span className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
          {rating !== undefined && <span className="inline-flex items-center gap-1"><StarIcon width={12} height={12} /><span className="sr-only">Rated </span>{rating.toFixed(1)}</span>}
          {status && <span className="inline-flex items-center gap-1"><span aria-hidden className={cn("size-1.5 rounded-full", dot[statusTone])} />{status}</span>}
        </span>
      </span>
      {distance && <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{distance}</span>}
    </>
  );
  const cls = cn("flex min-h-11 w-full items-center gap-3 rounded-xl border bg-card p-3 text-card-foreground", selected ? "border-primary" : "border-border", className);
  if (onSelect) {
    return <button type="button" aria-pressed={selected} onClick={onSelect} className={cn(cls, "transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>;
  }
  return <div className={cls} {...(props as React.HTMLAttributes<HTMLDivElement>)}>{body}</div>;
}
