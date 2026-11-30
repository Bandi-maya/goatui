"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookTakeItem {
  id: string;
  /** What you take home, for example Tagliatelle for two. */
  name: string;
  /** Container text, for example Reusable tub. */
  container?: string;
  /** Whether it is boxed at the start. */
  boxed?: boolean;
}

export interface CookTakeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Things the class makes to take home. */
  items: CookTakeItem[];
  /** Collection text, for example Ready at 13:15 at the front desk. */
  collect?: string;
  /** Called with the item id and whether it is boxed. */
  onBoxedChange?: (id: string, boxed: boolean) => void;
}

/** A take home row. Each thing the class makes as a checkbox button with the container, Boxed to take or Eat in class in words, and a count (2 of 3 boxed to take home). The collect text is the school's. Items are props. */
const CookTakeRow = React.forwardRef<HTMLDivElement, CookTakeRowProps>(({ items, collect, onBoxedChange, className, ...props }, ref) => {
  const [st, setSt] = React.useState<Record<string, boolean>>(() => Object.fromEntries(items.map((i) => [i.id, !!i.boxed])));
  const flip = (id: string) => { const n = !st[id]; setSt((s) => ({ ...s, [id]: n })); onBoxedChange?.(id, n); };
  const n = items.filter((i) => st[i.id]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", n > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{items.map((i) => { const c = !!st[i.id]; return (
        <li key={i.id}><button type="button" role="checkbox" aria-checked={c} onClick={() => flip(i.id)} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", c ? "border-primary text-foreground" : "border-border")}>{c && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span><span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{i.name}</span><span className="text-muted-foreground">{c ? "Boxed to take" : "Eat in class"}{i.container ? `, ${i.container}` : ""}</span></span></button></li>); })}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n} of {items.length} boxed to take home</p>
      {collect && <p className="break-words text-xs text-muted-foreground">{collect}</p>}
    </div>
  );
});
CookTakeRow.displayName = "CookTakeRow";

export { CookTakeRow };
