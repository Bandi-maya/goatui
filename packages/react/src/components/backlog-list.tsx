"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronUpIcon, PlusIcon } from "../lib/nav-icons";

export interface BacklogItem { id: string; key: string; title: string; points?: number }

export interface BacklogListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: BacklogItem[];
  /** Called with the new order of ids after a row moves. */
  onReorder?: (ids: string[]) => void;
  /** Called when a row's "Add to sprint" is pressed. */
  onAddToSprint?: (id: string) => void;
}

/** A ranked backlog. Move rows with the up and down chevrons (keyboard friendly, no drag needed), see total points, and send a row to the sprint. */
const BacklogList = React.forwardRef<HTMLDivElement, BacklogListProps>(({ items, onReorder, onAddToSprint, className, ...props }, ref) => {
  const [order, setOrder] = React.useState(items.map((i) => i.id));
  React.useEffect(() => { setOrder((o) => [...o.filter((id) => items.some((i) => i.id === id)), ...items.map((i) => i.id).filter((id) => !o.includes(id))]); }, [items]);
  const byId = new Map(items.map((i) => [i.id, i]));
  const list = order.map((id) => byId.get(id)!).filter(Boolean);
  const move = (i: number, d: number) => { const n = [...order]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; setOrder(n); onReorder?.(n); };
  const pts = list.reduce((a, b) => a + (b.points ?? 0), 0);
  const btn = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <div ref={ref} className={cn("w-[34rem] max-w-full rounded-2xl border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs text-muted-foreground"><span>Backlog, {list.length} issues</span><span className="tabular-nums">{pts} pts</span></div>
      <ol className="m-0 list-none p-1">
        {list.map((it, i) => (
          <li key={it.id} className="flex items-center gap-x-1 rounded-full pl-3 pr-1 [@media(hover:hover)]:hover:bg-muted/50">
            <span className="w-6 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="hidden font-mono text-xs text-muted-foreground sm:inline">{it.key}</span>
            <span className="min-w-0 flex-1 truncate py-2 text-sm text-foreground">{it.title}</span>
            {it.points !== undefined && <span className="rounded-full bg-muted px-2 text-xs tabular-nums">{it.points}</span>}
            <button type="button" aria-label={"Move " + it.title + " up"} disabled={i === 0} onClick={() => move(i, -1)} className={btn}><ChevronUpIcon className="h-4 w-4" /></button>
            <button type="button" aria-label={"Move " + it.title + " down"} disabled={i === list.length - 1} onClick={() => move(i, 1)} className={btn}><ChevronUpIcon className="h-4 w-4 rotate-180" /></button>
            {onAddToSprint && <button type="button" aria-label={"Add " + it.title + " to sprint"} onClick={() => onAddToSprint(it.id)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-1 rounded-full text-xs font-medium active:scale-[0.97] [@media(hover:hover)]:hover:bg-muted sm:w-auto sm:px-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><PlusIcon className="h-4 w-4 sm:hidden" /><span className="hidden sm:inline">Add to sprint</span></button>}
          </li>
        ))}
      </ol>
    </div>
  );
});
BacklogList.displayName = "BacklogList";

export { BacklogList };
