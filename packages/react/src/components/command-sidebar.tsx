"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import type { NavItem } from "./nav-types";

export interface CommandNavItem extends NavItem {
  /** Shortcut hint shown as a key cap, for example "G H". */
  shortcut?: string;
}

export interface CommandSidebarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: readonly CommandNavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  placeholder?: string;
}

/** Sidebar with a filter field. Type to narrow, arrows to move, Enter to go. Rows show shortcut key caps. */
const CommandSidebar = React.forwardRef<HTMLElement, CommandSidebarProps>(({ items, value, defaultValue, onValueChange, placeholder = "Filter", className, ...props }, ref) => {
  const uid = React.useId();
  const [cur, setCur] = useControllable(value, defaultValue ?? items[0]?.id ?? "", onValueChange);
  const [q, setQ] = React.useState("");
  const [hot, setHot] = React.useState(0);
  const list = items.filter((i) => i.label.toLowerCase().includes(q.trim().toLowerCase()));
  const hotIdx = Math.min(hot, Math.max(list.length - 1, 0));
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setHot(Math.min(hotIdx + 1, list.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setHot(Math.max(hotIdx - 1, 0)); }
    else if (e.key === "Enter" && list[hotIdx]) { e.preventDefault(); setCur(list[hotIdx].id); }
    else if (e.key === "Escape") setQ("");
  };
  return (
    <nav ref={ref} aria-label="Sidebar" className={cn("flex w-60 flex-col gap-2 rounded-md border border-border bg-card p-2", className)} {...props}>
      <input
        role="combobox"
        aria-expanded
        aria-controls={`${uid}-list`}
        aria-activedescendant={list[hotIdx] ? `${uid}-${list[hotIdx].id}` : undefined}
        aria-label="Filter navigation"
        value={q}
        placeholder={placeholder}
        onChange={(e) => { setQ(e.target.value); setHot(0); }}
        onKeyDown={onKey}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <ul id={`${uid}-list`} role="listbox" aria-label="Pages" className="m-0 list-none p-0 flex flex-col gap-0.5">
        {list.map((it, i) => (
          <li key={it.id} id={`${uid}-${it.id}`} role="option" aria-selected={it.id === cur} onMouseEnter={() => setHot(i)} onClick={() => setCur(it.id)} className={cn("flex h-11 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm", it.id === cur ? "font-medium text-foreground" : "text-muted-foreground", i === hotIdx && "bg-muted text-foreground")}>
            {it.icon && <span className="shrink-0 [&>svg]:h-4 [&>svg]:w-4">{it.icon}</span>}
            <span className="flex-1 truncate">{it.label}</span>
            {it.shortcut && <kbd className="rounded-sm border border-border bg-background px-1.5 font-mono text-[11px] text-muted-foreground">{it.shortcut}</kbd>}
          </li>
        ))}
        {list.length === 0 && <li className="px-2.5 py-3 text-sm text-muted-foreground">No pages match</li>}
      </ul>
    </nav>
  );
});
CommandSidebar.displayName = "CommandSidebar";

export { CommandSidebar };
