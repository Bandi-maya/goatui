"use client";

import * as React from "react";
import { GlassPanel } from "./glass-panel";
import type { GlassMenuItem } from "./glass-popover-menu";
import { cn } from "../lib/utils";

export interface GlassContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  items: readonly GlassMenuItem[];
  /** Content that opens the menu on right click, long press or the context menu key. */
  children: React.ReactNode;
}

/** Wraps an area; right click, the context menu key or Shift+F10 opens a glass menu at that spot. */
const GlassContextMenu = React.forwardRef<HTMLDivElement, GlassContextMenuProps>(({ items, children, className, onContextMenu, onKeyDown, ...props }, ref) => {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const close = React.useCallback(() => setPos(null), []);
  React.useEffect(() => {
    if (!pos) return;
    menuRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus();
    const down = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [pos, close]);
  const move = (e: React.KeyboardEvent) => {
    const els = Array.from(menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? []);
    const i = els.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") els[(i + 1) % els.length]?.focus();
    else if (e.key === "ArrowUp") els[(i - 1 + els.length) % els.length]?.focus();
    else if (e.key === "Home") els[0]?.focus();
    else if (e.key === "End") els[els.length - 1]?.focus();
    else if (e.key === "Escape" || e.key === "Tab") close();
    else return;
    e.preventDefault();
  };
  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onContextMenu={(e) => {
        onContextMenu?.(e);
        if (e.defaultPrevented) return;
        e.preventDefault();
        setPos({ x: e.clientX, y: e.clientY });
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
          e.preventDefault();
          const r = e.currentTarget.getBoundingClientRect();
          setPos({ x: r.left + 16, y: r.top + 16 });
        }
      }}
      {...props}
    >
      {children}
      {pos && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Context menu"
          onKeyDown={move}
          style={{ position: "fixed", left: Math.min(pos.x, (typeof window === "undefined" ? pos.x : window.innerWidth - 232)), top: pos.y }}
          className="z-50 w-56"
        >
          <GlassPanel height={items.length * 44 + 40} radius={16} inset={4}>
            <div className="w-full text-left text-white">
              {items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  onClick={() => {
                    m.onSelect?.();
                    close();
                  }}
                  className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm outline-none transition-colors hover:bg-white/15 focus:bg-white/15"
                >
                  {m.label}
                  {m.hint && <kbd className="text-xs text-white/70">{m.hint}</kbd>}
                </button>
              ))}
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  );
});
GlassContextMenu.displayName = "GlassContextMenu";

export { GlassContextMenu };
