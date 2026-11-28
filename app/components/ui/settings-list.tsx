"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Download01Icon, Tick01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

export interface SettingItem {
  id: string | number;
  label: string;
  description?: string;
  icon?: typeof Clock01Icon;
  enabled?: boolean;
}

export interface SettingsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: SettingItem[];
  title?: string;
  onChange?: (items: SettingItem[]) => void;
}

// Kowalski motion rules: springy but calm, high damping, no bounce.
const KNOB_SPRING = { type: "spring", stiffness: 550, damping: 32, mass: 0.5 } as const;

function defaultItems(): SettingItem[] {
  return [
    { id: 1, label: "Auto-sync theme", description: "Match system", icon: Tick01Icon, enabled: true },
    { id: 2, label: "Reduce motion", description: "Calmer transitions", icon: Clock01Icon, enabled: false },
    { id: 3, label: "Weekly digest", description: "Every Monday", icon: Download01Icon, enabled: true },
    { id: 4, label: "Public profile", description: "Visible to all", icon: Cancel01Icon, enabled: false },
  ];
}

const SettingsList = React.forwardRef<HTMLDivElement, SettingsListProps>(
  ({ className, items, title = "Preferences", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [internal, setInternal] = React.useState<SettingItem[]>(items ?? defaultItems());
    const list = items ?? internal;

    const toggle = (id: SettingItem["id"]) => {
      const next = list.map((it) => (it.id === id ? { ...it, enabled: !it.enabled } : it));
      if (!items) setInternal(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2.5 sm:mb-3 text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
        <ul className="divide-y divide-border">
          {list.map((item) => {
            const on = !!item.enabled;
            return (
              <li key={item.id} className="flex items-center gap-2.5 sm:gap-3 py-2.5 first:pt-0 last:pb-0">
                {item.icon && (
                  <span className="hidden min-[420px]:flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    <HugeiconsIcon icon={item.icon} size={14} strokeWidth={2} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block text-xs sm:text-sm font-semibold text-foreground">{item.label}</span>
                  {item.description && (
                    <span className="block text-[11px] sm:text-xs text-muted-foreground">{item.description}</span>
                  )}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={item.label}
                  onClick={() => toggle(item.id)}
                  className={clsx(
                    "flex h-5 w-9 sm:h-6 sm:w-10 shrink-0 items-center rounded-full px-0.5 outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                    on ? "justify-end bg-primary" : "justify-start bg-muted-foreground/25"
                  )}
                >
                  <motion.span
                    layout
                    transition={reduceMotion ? { duration: 0 } : KNOB_SPRING}
                    className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-white shadow-sm"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
SettingsList.displayName = "SettingsList";

export default SettingsList;
