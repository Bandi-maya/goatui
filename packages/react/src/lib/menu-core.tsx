"use client";

import * as React from "react";
import { cn } from "./utils";
import { CheckIcon } from "./icons";

export interface MenuEntry {
  /** Unique id, passed to onSelect. Not needed for separators. */
  id?: string;
  type?: "item" | "separator" | "label";
  label?: React.ReactNode;
  icon?: React.ReactNode;
  /** Keyboard hint shown on the right, e.g. "Ctrl K". Display only. */
  shortcut?: string;
  disabled?: boolean;
  /** Destructive styling for delete-like actions. */
  danger?: boolean;
  /** When defined the item is a checkable item and shows a tick. */
  checked?: boolean;
  /** Nested entries. Supported by ActionMenu. */
  children?: readonly MenuEntry[];
}

export const menuItemClass = (o: { danger?: boolean; active?: boolean; disabled?: boolean }) =>
  cn(
    "relative flex min-h-9 w-full cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none transition-colors",
    o.disabled && "pointer-events-none opacity-50",
    o.danger ? "text-destructive" : "text-foreground",
    o.active && (o.danger ? "bg-destructive/10" : "bg-muted")
  );

export const menuSurfaceClass = "rounded-xl border border-border bg-card p-1 text-card-foreground shadow-lg";

export function Shortcut({ children }: { children: string }) {
  return <kbd className="ml-auto pl-4 font-sans text-xs text-muted-foreground">{children}</kbd>;
}

export function EntryBody({ e }: { e: MenuEntry }) {
  return (
    <>
      <span className="grid size-4 shrink-0 place-items-center" aria-hidden>
        {e.checked ? <CheckIcon className="size-4" /> : e.icon}
      </span>
      <span className="flex-1">{e.label}</span>
      {e.shortcut && <Shortcut>{e.shortcut}</Shortcut>}
    </>
  );
}

export interface MenuPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  entries: readonly MenuEntry[];
  onSelect?: (id: string, entry: MenuEntry) => void;
  /** Focus the first enabled item on mount. */
  autoFocus?: boolean;
  label?: string;
}

/** A role="menu" list with roving focus. Used by ContextMenuArea and MenuList. */
export const MenuPanel = React.forwardRef<HTMLDivElement, MenuPanelProps>(
  ({ entries, onSelect, autoFocus, label = "Menu", className, onKeyDown, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const items = () => Array.from(root.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ?? []);
    React.useEffect(() => {
      if (autoFocus) items()[0]?.focus();
    }, [autoFocus]);
    const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      const list = items();
      const i = list.indexOf(document.activeElement as HTMLElement);
      let to: HTMLElement | undefined;
      if (e.key === "ArrowDown") to = list[(i + 1) % list.length];
      else if (e.key === "ArrowUp") to = list[(i - 1 + list.length) % list.length];
      else if (e.key === "Home") to = list[0];
      else if (e.key === "End") to = list[list.length - 1];
      if (to) {
        e.preventDefault();
        to.focus();
      }
    };
    return (
      <div ref={root} role="menu" aria-label={label} onKeyDown={handleKey} className={cn(menuSurfaceClass, className)} {...props}>
        {entries.map((e, n) => {
          if (e.type === "separator") return <div key={`sep-${n}`} role="separator" className="-mx-1 my-1 h-px bg-border" />;
          if (e.type === "label")
            return (
              <div key={`lab-${n}`} role="presentation" className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {e.label}
              </div>
            );
          const checkable = e.checked !== undefined;
          return (
            <button
              key={e.id ?? n}
              type="button"
              role={checkable ? "menuitemcheckbox" : "menuitem"}
              aria-checked={checkable ? e.checked : undefined}
              aria-disabled={e.disabled || undefined}
              tabIndex={-1}
              onClick={() => !e.disabled && e.id !== undefined && onSelect?.(e.id, e)}
              className={cn(menuItemClass({ danger: e.danger, disabled: e.disabled }), "focus-visible:bg-muted focus-visible:ring-2 focus-visible:ring-ring hover:bg-muted")}
            >
              <EntryBody e={e} />
            </button>
          );
        })}
      </div>
    );
  }
);
MenuPanel.displayName = "MenuPanel";
