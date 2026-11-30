"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useOutsidePress } from "../lib/use-dismiss";
import { menuSurfaceClass } from "../lib/menu-core";

export interface GridMenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
}

export interface GridMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: readonly GridMenuItem[];
  onSelect?: (id: string) => void;
  /** Element that toggles the panel. Pass a button. */
  trigger: React.ReactElement<{ onClick?: React.MouseEventHandler; "aria-expanded"?: boolean; "aria-haspopup"?: string }>;
  columns?: 2 | 3 | 4 | 5 | 6;
  /** Show labels under the icons. Turn off for emoji pickers. */
  showLabels?: boolean;
  /** Panel title for screen readers. */
  label?: string;
}

const cols = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5", 6: "grid-cols-6" } as const;

/** An app-launcher or emoji-style panel. Arrow keys move in two dimensions. */
const GridMenu = React.forwardRef<HTMLDivElement, GridMenuProps>(
  ({ items, onSelect, trigger, columns = 3, showLabels = true, label = "Menu", className, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [open, setOpen] = React.useState(false);
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    React.useEffect(() => {
      if (open) root.current?.querySelector<HTMLElement>('[role="menuitem"]:not(:disabled)')?.focus();
    }, [open]);
    const move = (e: React.KeyboardEvent) => {
      if (e.key === "Escape") return (close(), root.current?.querySelector<HTMLElement>("[data-trigger] > *")?.focus());
      const list = Array.from(root.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not(:disabled)') ?? []);
      const i = list.indexOf(document.activeElement as HTMLElement);
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? columns : e.key === "ArrowUp" ? -columns : 0;
      if (!step || i < 0) return;
      e.preventDefault();
      list[Math.min(Math.max(i + step, 0), list.length - 1)]?.focus();
    };
    return (
      <div ref={root} className={cn("relative inline-block", className)} {...props}>
        <span data-trigger className="contents">
          {React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), setOpen((o) => !o)), "aria-expanded": open, "aria-haspopup": "menu" })}
        </span>
        {open && (
          <div role="menu" aria-label={label} onKeyDown={move} className={cn(menuSurfaceClass, "absolute left-0 top-full z-50 mt-2 grid gap-1 p-2", cols[columns])}>
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                role="menuitem"
                disabled={it.disabled}
                aria-label={it.label}
                onClick={() => (onSelect?.(it.id), close())}
                className="flex min-h-14 min-w-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg p-2 text-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <span aria-hidden className="text-xl leading-none">{it.icon}</span>
                {showLabels && <span>{it.label}</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }
);
GridMenu.displayName = "GridMenu";

export { GridMenu };
