"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EmojiEntry { symbol: string; name: string; keywords?: readonly string[] }
export interface EmojiSearchPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  emojis: readonly EmojiEntry[];
  /** Recently used symbols, shown above the grid when the search is empty. */
  recent?: readonly string[];
  onSelect?: (symbol: string) => void;
}

/** A search box over a grid of emoji. Typing filters by name and keywords, the count is announced, and a recent row shows when the box is empty. */
const EmojiSearchPanel = React.forwardRef<HTMLDivElement, EmojiSearchPanelProps>(({ emojis, recent = [], onSelect, className, ...props }, ref) => {
  const [q, setQ] = React.useState(""), id = React.useId();
  const t = q.trim().toLowerCase();
  const list = t ? emojis.filter((e) => e.name.toLowerCase().includes(t) || e.keywords?.some((k) => k.toLowerCase().includes(t))) : emojis;
  const rec = emojis.filter((e) => recent.includes(e.symbol));
  const Btn = ({ e }: { e: EmojiEntry }) => <button type="button" aria-label={e.name} title={e.name} onClick={() => onSelect?.(e.symbol)} className={cn("flex h-11 w-11 items-center justify-center rounded-md text-2xl hover:bg-muted active:scale-[0.9]", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}><span aria-hidden>{e.symbol}</span></button>;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-2", className)} {...props}>
      <label htmlFor={id} className="sr-only">Search emoji</label>
      <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search emoji" className={cn("mb-2 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")} />
      {!t && rec.length > 0 && <><p className="px-1 text-xs font-medium text-muted-foreground">Recent</p><div className="mb-2 flex flex-wrap">{rec.map((e) => <Btn key={`r-${e.symbol}`} e={e} />)}</div></>}
      {!t && <p className="px-1 text-xs font-medium text-muted-foreground">All emoji</p>}
      <div className="flex max-h-48 flex-wrap overflow-y-auto">{list.map((e) => <Btn key={e.symbol} e={e} />)}</div>
      <p role="status" className="px-1 pt-1 text-xs text-muted-foreground">{list.length === 0 ? "No emoji match" : t ? `${list.length} found` : ""}</p>
    </div>
  );
});
EmojiSearchPanel.displayName = "EmojiSearchPanel";

export { EmojiSearchPanel };
