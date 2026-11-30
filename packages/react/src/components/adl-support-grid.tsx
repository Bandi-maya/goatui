"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SupportLevel = 0 | 1 | 2;

export interface AdlActivity {
  name: string;
  level: SupportLevel;
}

const LEVEL_LABELS = ["Independent", "Needs some help", "Full support"] as const;
const LEVEL_TONES = ["success", "warning", "destructive"] as const;

const DEFAULT_ACTIVITIES: AdlActivity[] = [
  { name: "Bathing", level: 1 },
  { name: "Dressing", level: 1 },
  { name: "Eating", level: 0 },
  { name: "Toileting", level: 1 },
  { name: "Walking", level: 2 },
  { name: "Grooming", level: 0 },
];

/** Activities-of-daily-living grid: one tile per activity, dots mark how much help is needed. */
export interface AdlSupportGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  activities?: AdlActivity[];
  onChange?: (name: string, level: SupportLevel) => void;
}

export const AdlSupportGrid = React.forwardRef<HTMLDivElement, AdlSupportGridProps>(
  function AdlSupportGrid(
    { className, activities = DEFAULT_ACTIVITIES, onChange, ...props },
    ref
  ) {
    const [levels, setLevels] = React.useState<Record<string, SupportLevel>>({});

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Daily living support</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Tap a tile when the care plan changes.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {activities.map((activity) => {
            const level = levels[activity.name] ?? activity.level;
            const tone = LEVEL_TONES[level];
            return (
              <button
                key={activity.name}
                type="button"
                aria-label={`${activity.name}: ${LEVEL_LABELS[level]}. Activate to change support level.`}
                onClick={() => {
                  const next = ((level + 1) % 3) as SupportLevel;
                  setLevels((m) => ({ ...m, [activity.name]: next }));
                  onChange?.(activity.name, next);
                }}
                className="rounded-md border border-border bg-background p-2.5 text-left transition-colors hover:border-primary/50"
              >
                <p className="truncate text-xs font-medium text-foreground">{activity.name}</p>
                <span className="mt-1.5 flex items-center gap-1" aria-hidden="true">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className={cn(
                        "h-1.5 w-4 rounded-full",
                        dot <= level
                          ? tone === "success"
                            ? "bg-success"
                            : tone === "warning"
                              ? "bg-warning"
                              : "bg-destructive"
                          : "bg-border"
                      )}
                    />
                  ))}
                </span>
                <p
                  className={cn(
                    "mt-1 text-[10px] font-medium",
                    tone === "success"
                      ? "text-success"
                      : tone === "warning"
                        ? "text-warning"
                        : "text-destructive"
                  )}
                >
                  {LEVEL_LABELS[level]}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

export default AdlSupportGrid;
