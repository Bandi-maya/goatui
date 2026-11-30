"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";

export interface FeatureFlag {
  id: string;
  name: string;
  key: string;
  enabled: boolean;
  rollout: number;
  env: string;
}

export interface FeatureFlagListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  flags?: FeatureFlag[];
  title?: string;
  onChange?: (flags: FeatureFlag[]) => void;
}

const DEFAULT_FLAGS: FeatureFlag[] = [
  { id: "f1", name: "New dashboard", key: "dashboard_v2", enabled: true, rollout: 100, env: "Production" },
  { id: "f2", name: "AI summaries", key: "ai_summaries", enabled: true, rollout: 25, env: "Production" },
  { id: "f3", name: "Dark sidebar", key: "dark_sidebar", enabled: false, rollout: 0, env: "Staging" },
];

const FeatureFlagList = React.forwardRef<HTMLDivElement, FeatureFlagListProps>(
  ({ className, flags: flagsProp, title = "Feature flags", onChange, ...props }, ref) => {
    const [inner, setInner] = React.useState<FeatureFlag[]>(DEFAULT_FLAGS);
    const flags = flagsProp ?? inner;

    const toggle = (id: string, on: boolean) => {
      const next = flags.map((f) => (f.id === id ? { ...f, enabled: on } : f));
      if (flagsProp === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
        <ul className="divide-y divide-dashed divide-border">
          {flags.map((f) => (
            <li key={f.id} className="flex items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{f.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  <span className="font-mono">{f.key}</span> · {f.env}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1 w-20 overflow-hidden rounded bg-border">
                    <div
                      className={cn("h-full rounded", f.enabled ? "bg-success" : "bg-border")}
                      style={{ width: `${f.rollout}%` }}
                    />
                  </div>
                  <span className="text-[11px] tabular-nums text-muted-foreground">{f.rollout}%</span>
                </div>
              </div>
              <Switch
                checked={f.enabled}
                onCheckedChange={(on) => toggle(f.id, on === true)}
                aria-label={`Toggle ${f.name}`}
              />
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
FeatureFlagList.displayName = "FeatureFlagList";

export { FeatureFlagList };
