"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus, selectionLens, useActiveRect } from "./glass-surface";

export interface GlassMenuItem { id: string; label: string; onSelect?: () => void; danger?: boolean; disabled?: boolean; shortcut?: string }

export interface GlassDropdownMenuProps {
  /** Trigger label. */
  label: React.ReactNode;
  items: readonly GlassMenuItem[];
  /** Accessible name of the menu. Defaults to the label when it is text. */
  menuLabel?: string;
  align?: "start" | "end";
  className?: string;
}

/** Dropdown menu on glass. Trigger is a button with aria-haspopup. Arrow keys, Home, End, Enter and Escape work; focus returns to the trigger. */
export function GlassDropdownMenu({ label, items, menuLabel, align = "start", className }: GlassDropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const ind = useActiveRect(menu, "[data-active='true']", open ? active : -1);
  const extra = React.useMemo(() => selectionLens(ind), [ind]);
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);

  const close = (refocus = true) => { setOpen(false); if (refocus) trigger.current?.focus(); };
  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);
  React.useEffect(() => {
    if (open) menu.current?.querySelector<HTMLElement>("[data-active='true']")?.focus();
  }, [open, active]);
  const openAt = (i: number) => { setActive(enabled.includes(i) ? i : enabled[0] ?? 0); setOpen(true); };
  const onMenuKey = (e: React.KeyboardEvent) => {
    const pos = enabled.indexOf(active);
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(enabled[(pos + 1) % enabled.length]); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(enabled[(pos - 1 + enabled.length) % enabled.length]); }
    else if (e.key === "Home") { e.preventDefault(); setActive(enabled[0]); }
    else if (e.key === "End") { e.preventDefault(); setActive(enabled[enabled.length - 1]); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") setOpen(false);
  };
  return (
    <div ref={root} className={cn("relative inline-block", className)}>
      <GlassSurface radius={999} className="inline-block">
        <button
          ref={trigger}
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? id : undefined}
          onClick={() => (open ? close(false) : openAt(0))}
          onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); openAt(0); } else if (e.key === "ArrowUp") { e.preventDefault(); openAt(enabled[enabled.length - 1]); } }}
          className={cn("flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium", glassFocus)}
        >
          {label}
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={cn("size-3 transition-transform motion-reduce:transition-none", open && "rotate-180")}><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
        </button>
      </GlassSurface>
      {open && (
        <div className={cn("absolute z-30 mt-2 min-w-48", align === "end" ? "right-0" : "left-0")}>
          <GlassSurface radius={14} extraDraw={extra}>
            <div ref={menu} id={id} role="menu" aria-label={menuLabel ?? (typeof label === "string" ? label : "Menu")} onKeyDown={onMenuKey} className="p-1">
              {items.map((it, i) => (
                <button
                  key={it.id}
                  type="button"
                  role="menuitem"
                  disabled={it.disabled}
                  data-active={i === active}
                  tabIndex={i === active ? 0 : -1}
                  onMouseEnter={() => !it.disabled && setActive(i)}
                  onClick={() => { it.onSelect?.(); close(); }}
                  className={cn("flex min-h-11 w-full items-center justify-between gap-6 rounded-xl px-3 text-left text-sm disabled:opacity-40", glassFocus, it.danger && "text-destructive")}
                >
                  {it.label}
                  {it.shortcut && <kbd className="text-xs text-white/50">{it.shortcut}</kbd>}
                </button>
              ))}
            </div>
          </GlassSurface>
        </div>
      )}
    </div>
  );
}
