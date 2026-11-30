"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface BottomTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Badge count; hidden when 0 or undefined. */
  badge?: number;
}

export interface BottomTabBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  tabs?: BottomTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** Bottom tab bar: mobile app tabs with optional badge counts. */
export const BottomTabBar = React.forwardRef<HTMLElement, BottomTabBarProps>(function BottomTabBar(
  { className, tabs = [], value, defaultValue, onValueChange, ...props }, ref
) {
  const [active, setActive] = useControllable<string | undefined>(value, defaultValue, (v) => { if (v != null) onValueChange?.(v); });
  return (
    <nav ref={ref} aria-label="Primary" className={cn("flex w-full max-w-md border-t border-border bg-card px-2 pb-4 pt-1.5", className)} {...props}>
      {tabs.map((t) => {
        const selected = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-current={selected ? "page" : undefined}
            onClick={() => setActive(t.id)}
            className={cn("relative flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1.5 transition-colors duration-150 ease-out motion-reduce:transition-none", selected ? "text-primary" : "text-muted-foreground", FOCUS_RING)}
          >
            <span aria-hidden="true" className="relative">
              {t.icon ?? <span className="block size-5 rounded-md bg-current opacity-60" />}
              {t.badge != null && t.badge > 0 && (
                <span className="absolute -right-2 -top-1 flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[9px] font-bold tabular-nums text-destructive-foreground">
                  {t.badge > 99 ? "99+" : t.badge}
                </span>
              )}
            </span>
            <span className={cn("text-[10px]", selected && "font-semibold")}>{t.label}</span>
            <span className="sr-only">{t.badge != null && t.badge > 0 ? `, ${t.badge} notifications` : ""}</span>
          </button>
        );
      })}
    </nav>
  );
});
