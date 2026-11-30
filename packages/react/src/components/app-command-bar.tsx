"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface CommandBarItem {
  id: string;
  label: string;
  hint?: string;
  /** Shortcut text, for example "Ctrl K". */
  shortcut?: string;
  keywords?: string[];
  disabled?: boolean;
  onSelect?: () => void;
}

export interface AppCommandBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: CommandBarItem[];
  placeholder?: string;
  emptyLabel?: string;
  /** Called after an item runs. */
  onRun?: (item: CommandBarItem) => void;
  autoFocus?: boolean;
}

/** Inline command bar: a combobox that filters commands as you type. Up and Down move, Enter runs, Escape clears. */
const AppCommandBar = React.forwardRef<HTMLDivElement, AppCommandBarProps>(
  ({ items, placeholder = "Type a command", emptyLabel = "No matching commands", onRun, autoFocus, className, ...props }, ref) => {
    const id = React.useId();
    const [q, setQ] = React.useState("");
    const [at, setAt] = React.useState(0);
    const list = React.useMemo(() => {
      const t = q.trim().toLowerCase();
      return t ? items.filter((i) => [i.label, i.hint ?? "", ...(i.keywords ?? [])].join(" ").toLowerCase().includes(t)) : items;
    }, [items, q]);
    const idx = Math.min(at, Math.max(0, list.length - 1));
    const run = (it?: CommandBarItem) => { if (!it || it.disabled) return; it.onSelect?.(); onRun?.(it); setQ(""); setAt(0); };
    return (
      <div ref={ref} className={cn("overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center gap-2 border-b border-border px-3">
          <span aria-hidden className="text-muted-foreground">&gt;</span>
          <input
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-activedescendant={list[idx] ? `${id}-${list[idx].id}` : undefined}
            aria-autocomplete="list"
            autoFocus={autoFocus}
            value={q}
            placeholder={placeholder}
            aria-label={placeholder}
            onChange={(e) => { setQ(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setAt(Math.min(list.length - 1, idx + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setAt(Math.max(0, idx - 1)); }
              if (e.key === "Enter") { e.preventDefault(); run(list[idx]); }
              if (e.key === "Escape") { setQ(""); }
            }}
            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <ul id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-60 overflow-y-auto p-1">
          {list.length === 0 ? <li role="presentation" className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</li> : null}
          {list.map((it, k) => (
            <li key={it.id} id={`${id}-${it.id}`} role="option" aria-selected={k === idx} aria-disabled={it.disabled || undefined} onMouseEnter={() => setAt(k)} onClick={() => run(it)}
              className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-sm", k === idx && "bg-muted", it.disabled && "cursor-not-allowed opacity-50")}>
              <span className="min-w-0 truncate">{it.label}{it.hint ? <span className="ml-2 text-xs text-muted-foreground">{it.hint}</span> : null}</span>
              {it.shortcut ? <kbd className="rounded border border-border px-1.5 text-[10px] text-muted-foreground">{it.shortcut}</kbd> : null}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
AppCommandBar.displayName = "AppCommandBar";
export { AppCommandBar };
