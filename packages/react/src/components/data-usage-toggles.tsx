"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DataUsageSetting {
  id: string;
  label: string;
  detail: string;
  sampleLabel?: string;
  essential?: boolean;
  on: boolean;
}

export interface DataUsageTogglesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  settings?: DataUsageSetting[];
  onChange?: (id: string, on: boolean) => void;
  onModeChange?: (mode: "all" | "essential") => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_SETTINGS: DataUsageSetting[] = [
  { id: "analytics", label: "Usage analytics", detail: "Feature clicks and page views", sampleLabel: "~2 KB per session", on: true },
  { id: "crash", label: "Crash reports", detail: "Stack traces when something breaks", sampleLabel: "~50 KB per report", on: true },
  { id: "personalization", label: "Personalization", detail: "Tailor suggestions to how you work", on: false },
];

const DataUsageToggles = React.forwardRef<HTMLDivElement, DataUsageTogglesProps>(
  ({ settings = DEFAULT_SETTINGS, onChange, onModeChange, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [state, setState] = React.useState<Record<string, boolean>>(() => Object.fromEntries(settings.map((s) => [s.id, s.on])));
    const allOn = settings.every((s) => state[s.id]);
    const mode: "all" | "essential" = allOn ? "all" : "essential";

    const setOne = (id: string, on: boolean) => {
      setState((prev) => ({ ...prev, [id]: on }));
      onChange?.(id, on);
    };

    const setMode = (next: "all" | "essential") => {
      const updated: Record<string, boolean> = {};
      for (const s of settings) {
        updated[s.id] = next === "all" ? true : Boolean(s.essential);
        onChange?.(s.id, updated[s.id]);
      }
      setState(updated);
      onModeChange?.(next);
    };

    return (
      <div ref={ref} className={cn("w-full max-w-md rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <p className="text-sm font-semibold tracking-tight">Data sharing</p>
          <div role="radiogroup" aria-label="Sharing mode" className="flex rounded-full bg-muted p-0.5">
            {(["all", "essential"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                onClick={() => setMode(m)}
                className={cn("relative rounded-full px-2.5 py-1 text-[11px] font-medium capitalize", mode === m ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {mode === m ? <motion.span layoutId={reduce ? undefined : "data-mode-pill"} className="absolute inset-0 rounded-full bg-primary" transition={reduce ? { duration: 0 } : SPRING} aria-hidden /> : null}
                <span className="relative">{m === "all" ? "Allow all" : "Essential only"}</span>
              </button>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-border">
          {settings.map((s) => {
            const on = Boolean(state[s.id]);
            return (
              <li key={s.id} className="flex items-start gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {s.label}
                    {s.essential ? <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Essential</span> : null}
                  </p>
                  <p className="text-xs text-muted-foreground">{s.detail}</p>
                  {s.sampleLabel ? <p className="mt-0.5 text-[11px] tabular-nums text-muted-foreground/80">{s.sampleLabel}</p> : null}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={s.label}
                  disabled={s.essential}
                  onClick={() => setOne(s.id, !on)}
                  className={cn("relative mt-0.5 h-5 w-9 shrink-0 rounded-full transition-colors disabled:opacity-50", on ? "bg-primary" : "bg-muted")}
                >
                  <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);
DataUsageToggles.displayName = "DataUsageToggles";

export { DataUsageToggles };
