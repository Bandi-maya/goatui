"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface AppTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  /** Number or dot shown on the icon. 0 hides it. */
  badge?: number;
}

export interface AppTabBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  items: AppTabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Bottom tab bar for app navigation. The current tab has aria-current="page". Pads for the home indicator. */
const AppTabBar = React.forwardRef<HTMLElement, AppTabBarProps>(({ items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
  const current = value ?? inner;
  return (
    <nav ref={ref} aria-label="Primary" className={cn("border-t border-border bg-background pb-[env(safe-area-inset-bottom)]", className)} {...props}>
      <ul className="mx-auto flex max-w-md">
        {items.map((it) => {
          const on = it.id === current;
          return (
            <li key={it.id} className="flex-1">
              <button
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => { setInner(it.id); onValueChange?.(it.id); }}
                className={cn("relative flex w-full flex-col items-center gap-0.5 px-2 py-2 text-[11px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring", on ? "text-primary" : "text-muted-foreground")}
              >
                <span aria-hidden className="relative grid size-6 place-items-center">
                  {it.icon}
                  {it.badge ? <span data-badge className="absolute -right-2 -top-1 min-w-4 rounded-full bg-destructive px-1 text-center text-[10px] leading-4 text-destructive-foreground">{it.badge > 99 ? "99+" : it.badge}</span> : null}
                </span>
                <span>{it.label}</span>
                {it.badge ? <span className="sr-only">{it.badge} new</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
});
AppTabBar.displayName = "AppTabBar";
export { AppTabBar };
