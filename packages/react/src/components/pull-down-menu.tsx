"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface PullDownItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface PullDownMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Text or node of the trigger button. */
  label: React.ReactNode;
  items: PullDownItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "end";
}

/** Compact menu opened from a button, like the iOS pull-down. Arrow keys move, Escape and outside clicks close, and focus returns to the button. */
const PullDownMenu = React.forwardRef<HTMLDivElement, PullDownMenuProps>(
  ({ label, items, open, defaultOpen = false, onOpenChange, align = "start", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const trigger = React.useRef<HTMLButtonElement | null>(null);
    const set = React.useCallback((v: boolean) => { setInner(v); onOpenChange?.(v); }, [onOpenChange]);
    React.useEffect(() => {
      if (!isOpen) return;
      const off = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) set(false); };
      document.addEventListener("pointerdown", off);
      return () => document.removeEventListener("pointerdown", off);
    }, [isOpen, set]);
    const enabled = items.filter((i) => !i.disabled);
    const move = (el: HTMLElement, dir: number) => {
      const btns = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)') ?? []);
      const at = btns.indexOf(el as HTMLButtonElement);
      btns[(at + dir + btns.length) % btns.length]?.focus();
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} {...props}>
        <button ref={trigger} type="button" aria-haspopup="menu" aria-expanded={isOpen} onClick={() => set(!isOpen)} onKeyDown={(e) => { if (e.key === "ArrowDown" && !isOpen) { e.preventDefault(); set(true); } }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {label}<span aria-hidden className="text-xs text-muted-foreground">▾</span>
        </button>
        {isOpen ? (
          <div role="menu" onKeyDown={(e) => {
            if (e.key === "Escape") { e.preventDefault(); set(false); trigger.current?.focus(); }
            if (e.key === "ArrowDown") { e.preventDefault(); move(e.target as HTMLElement, 1); }
            if (e.key === "ArrowUp") { e.preventDefault(); move(e.target as HTMLElement, -1); }
          }} className={cn("absolute top-full z-30 mt-2 min-w-48 overflow-hidden rounded-xl border border-border bg-card py-1 text-card-foreground shadow-lg", align === "end" ? "right-0" : "left-0")}>
            {items.map((it, k) => (
              <button key={it.id} role="menuitem" type="button" disabled={it.disabled} data-destructive={it.destructive ? "true" : undefined} autoFocus={k === items.indexOf(enabled[0])}
                onClick={() => { it.onSelect?.(); set(false); trigger.current?.focus(); }}
                className={cn("flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none disabled:opacity-50", it.destructive && "text-destructive", k > 0 && "border-t border-border")}>
                {it.label}
                {it.icon ? <span aria-hidden>{it.icon}</span> : null}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    );
  }
);
PullDownMenu.displayName = "PullDownMenu";
export { PullDownMenu };
