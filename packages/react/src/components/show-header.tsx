"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShowHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  title: string;
  host: string;
  category?: string;
  description?: string;
  /** Subscribers, shown as 12.4k. */
  subscribers?: number;
  subscribed?: boolean;
  defaultSubscribed?: boolean;
  onSubscribedChange?: (subscribed: boolean) => void;
  /** Initials on the cover tile. */
  initials?: string;
}

const short = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));

/** The top of a show page. Cover tile, title, host, category, subscriber count and a Subscribe toggle that becomes Subscribed with a tick. */
const ShowHeader = React.forwardRef<HTMLElement, ShowHeaderProps>(({ title, host, category, description, subscribers, subscribed, defaultSubscribed = false, onSubscribedChange, initials, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSubscribed), on = subscribed ?? inner;
  const ini = initials ?? title.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return (
    <header ref={ref} className={cn("flex w-full max-w-xl gap-4 rounded-md border border-border bg-card p-4", className)} {...props}>
      <div aria-hidden className="flex h-24 w-24 shrink-0 items-center justify-center rounded-md border-2 border-foreground bg-muted text-3xl font-semibold text-foreground">{ini}</div>
      <div className="min-w-0 flex-1">
        {category && <p className="text-xs font-medium uppercase text-muted-foreground">{category}</p>}
        <h2 className="text-lg font-semibold leading-tight text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">Hosted by {host}{subscribers !== undefined ? `, ${short(subscribers + (on && !defaultSubscribed && subscribed === undefined ? 1 : 0))} subscribers` : ""}</p>
        {description && <p className="mt-1 line-clamp-2 text-sm text-foreground">{description}</p>}
        <button type="button" aria-pressed={on} onClick={() => { setInner(!on); onSubscribedChange?.(!on); }} className={cn("mt-3 inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-foreground px-4 text-sm font-semibold active:scale-[0.96]", on ? "bg-card text-foreground" : "bg-foreground text-background", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
          {on && <svg viewBox="0 0 20 20" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Subscribed" : "Subscribe"}
        </button>
      </div>
    </header>
  );
});
ShowHeader.displayName = "ShowHeader";

export { ShowHeader };
