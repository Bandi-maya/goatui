"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Backdrop, focusRing, useControllable, useDialogBehavior } from "../lib/overlay-utils";

export interface SpotlightItem {
  id: string;
  label: string;
  hint?: string;
  group?: string;
}

export interface SpotlightSearchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  items: readonly SpotlightItem[];
  onSelect?: (item: SpotlightItem) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
  /** Open with Cmd or Ctrl plus this key. Set to an empty string to turn the shortcut off. */
  hotkey?: string;
  emptyLabel?: string;
}

/** A keyboard-first search overlay. Arrow keys move, Enter selects, Escape closes. */
const SpotlightSearch = React.forwardRef<HTMLDivElement, SpotlightSearchProps>(
  ({ items, onSelect, open, defaultOpen = false, onOpenChange, placeholder = "Search", hotkey = "k", emptyLabel = "No results", className, ...props }, ref) => {
    const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
    const [q, setQ] = React.useState("");
    const [active, setActive] = React.useState(0);
    const listId = React.useId();
    const close = () => { setOpen(false); setQ(""); setActive(0); };
    const dlg = useDialogBehavior(isOpen, close);
    React.useEffect(() => {
      if (!hotkey) return;
      const h = (e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === hotkey.toLowerCase()) {
          e.preventDefault();
          setOpen(!isOpen);
        }
      };
      document.addEventListener("keydown", h);
      return () => document.removeEventListener("keydown", h);
    }, [hotkey, isOpen, setOpen]);
    const results = React.useMemo(() => {
      const s = q.trim().toLowerCase();
      return s ? items.filter((i) => i.label.toLowerCase().includes(s) || i.group?.toLowerCase().includes(s)) : items;
    }, [items, q]);
    const pick = (it: SpotlightItem) => { onSelect?.(it); close(); };
    const onKey = (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
      if (e.key === "Enter" && results[active]) { e.preventDefault(); pick(results[active]); }
    };
    return (
      <div ref={ref} className={className} {...props}>
        {isOpen ? (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
            <Backdrop onClick={close} className="fixed" />
            <div ref={dlg} role="dialog" aria-modal="true" aria-label="Search" tabIndex={-1} onKeyDown={onKey} className="relative z-30 w-[min(92vw,520px)] overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl animate-in fade-in zoom-in-95 duration-150 motion-reduce:animate-none">
              <input
                data-autofocus
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
                aria-label="Search"
                value={q}
                onChange={(e) => { setQ(e.target.value); setActive(0); }}
                placeholder={placeholder}
                className="h-12 w-full border-b border-border bg-transparent px-4 text-sm outline-none placeholder:text-muted-foreground"
              />
              <ul id={listId} role="listbox" className="max-h-72 overflow-auto p-1.5">
                {results.length === 0 ? <li className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyLabel}</li> : null}
                {results.map((it, i) => (
                  <li key={it.id} id={`${listId}-${it.id}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onClick={() => pick(it)} className={cn("flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 text-sm", i === active && "bg-muted")}>
                    <span>{it.label}</span>
                    <span className="text-xs text-muted-foreground">{it.hint ?? it.group}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setOpen(true)} className={cn("min-h-11 rounded-full border border-border px-4 text-sm text-muted-foreground", focusRing)}>
            {placeholder}
          </button>
        )}
      </div>
    );
  }
);
SpotlightSearch.displayName = "SpotlightSearch";

export { SpotlightSearch };
