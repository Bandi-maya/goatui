"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PodcastShowHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  author?: string;
  artworkSrc?: string;
  description?: string;
  categories?: readonly string[];
  episodeCount?: number;
  /** Buttons slot, e.g. PodcastSubscribeGroup. */
  actions?: React.ReactNode;
}

/** Show header: artwork, title, author, expandable description, categories and an actions slot. */
const PodcastShowHeader = React.forwardRef<HTMLElement, PodcastShowHeaderProps>(({ title, author, artworkSrc, description, categories = [], episodeCount, actions, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const long = (description?.length ?? 0) > 160;
  return (
    <header ref={ref} className={cn("flex flex-col gap-4 sm:flex-row", className)} {...props}>
      {artworkSrc ? <img src={artworkSrc} alt={`${title} artwork`} className="size-32 shrink-0 rounded-2xl object-cover" /> : <div aria-hidden className="size-32 shrink-0 rounded-2xl bg-muted" />}
      <div className="min-w-0 space-y-2">
        <h2 className="text-xl font-semibold leading-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{[author, episodeCount !== undefined && `${episodeCount} episode${episodeCount === 1 ? "" : "s"}`].filter(Boolean).join(" · ")}</p>
        {description && (
          <div>
            <p id={id} className={cn("text-sm", !open && long && "line-clamp-3")}>{description}</p>
            {long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="min-h-8 cursor-pointer text-xs font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "Show less" : "Show more"}</button>}
          </div>
        )}
        {categories.length > 0 && <ul aria-label="Categories" className="flex flex-wrap gap-1.5">{categories.map((c) => <li key={c} className="rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{c}</li>)}</ul>}
        {actions && <div className="pt-1">{actions}</div>}
      </div>
    </header>
  );
});
PodcastShowHeader.displayName = "PodcastShowHeader";

export { PodcastShowHeader };
