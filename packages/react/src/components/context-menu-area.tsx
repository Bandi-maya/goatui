"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { MenuPanel, type MenuEntry } from "../lib/menu-core";

export interface ContextMenuAreaProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  entries: readonly MenuEntry[];
  onSelect?: (id: string, entry: MenuEntry) => void;
  /** Turn the menu off without removing the wrapper. */
  disabled?: boolean;
  menuLabel?: string;
}

/** Right-click (or the Menu key, or Shift+F10) inside the area opens a menu at the pointer. Escape closes it. */
const ContextMenuArea = React.forwardRef<HTMLDivElement, ContextMenuAreaProps>(
  ({ entries, onSelect, disabled, menuLabel = "Context menu", className, children, onContextMenu, onKeyDown, ...props }, ref) => {
    const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
    const panel = React.useRef<HTMLDivElement>(null);
    const close = React.useCallback(() => setPos(null), []);
    useOutsidePress(panel, pos !== null, close);
    React.useEffect(() => {
      if (!pos) return;
      const h = (e: KeyboardEvent) => e.key === "Escape" && close();
      document.addEventListener("keydown", h);
      return () => document.removeEventListener("keydown", h);
    }, [pos, close]);
    // Keep the panel inside the viewport.
    const place = pos && {
      left: Math.min(pos.x, Math.max(0, window.innerWidth - 220)),
      top: Math.min(pos.y, Math.max(0, window.innerHeight - 40 * entries.length - 16)),
    };
    return (
      <div
        ref={ref}
        className={cn("relative", className)}
        onContextMenu={(e) => {
          onContextMenu?.(e);
          if (disabled || e.defaultPrevented) return;
          e.preventDefault();
          setPos({ x: e.clientX, y: e.clientY });
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (disabled) return;
          if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
            e.preventDefault();
            const r = e.currentTarget.getBoundingClientRect();
            setPos({ x: r.left + 16, y: r.top + 16 });
          }
        }}
        {...props}
      >
        {children}
        {pos && place && (
          <MenuPanel
            ref={panel}
            entries={entries}
            label={menuLabel}
            autoFocus
            onSelect={(id, e) => {
              onSelect?.(id, e);
              close();
            }}
            className="fixed z-50 min-w-52"
            style={place}
          />
        )}
      </div>
    );
  }
);
ContextMenuArea.displayName = "ContextMenuArea";

export { ContextMenuArea };
