"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlobeIcon } from "../lib/icons";

export interface LocaleSettings {
  language: string;
  timezone: string;
  dateFormat: string;
  currency: string;
}

export interface LanguageRegionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  settings?: LocaleSettings;
  options?: Record<keyof LocaleSettings, string[]>;
  onChange?: (settings: LocaleSettings) => void;
}

const DEFAULT_SETTINGS: LocaleSettings = {
  language: "English (India)",
  timezone: "Asia/Kolkata (GMT+5:30)",
  dateFormat: "DD MMM YYYY",
  currency: "INR (Rs)",
};

const DEFAULT_OPTIONS: Record<keyof LocaleSettings, string[]> = {
  language: ["English (India)", "English (US)", "Hindi"],
  timezone: ["Asia/Kolkata (GMT+5:30)", "Asia/Dubai (GMT+4)", "Europe/London (GMT+0)", "America/New_York (GMT-5)"],
  dateFormat: ["DD MMM YYYY", "MMM DD, YYYY", "YYYY-MM-DD"],
  currency: ["INR (Rs)", "USD ($)", "EUR (EUR)", "GBP (GBP)"],
};

const LABELS: Record<keyof LocaleSettings, string> = {
  language: "Language",
  timezone: "Time zone",
  dateFormat: "Date format",
  currency: "Display currency",
};

const KEYS: (keyof LocaleSettings)[] = ["language", "timezone", "dateFormat", "currency"];

const LanguageRegionCard = React.forwardRef<HTMLDivElement, LanguageRegionCardProps>(
  ({ className, settings = DEFAULT_SETTINGS, options = DEFAULT_OPTIONS, onChange, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <GlobeIcon className="h-4 w-4 text-muted-foreground" aria-hidden />
        <h3 className="font-serif text-lg text-foreground">Language and region</h3>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        Used across the dashboard, emails and invoice formatting.
      </p>
      <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-dashed border-border pt-3 sm:grid-cols-2">
        {KEYS.map((key) => (
          <label key={key} className="block">
            <span className="block text-[11px] font-medium text-muted-foreground">{LABELS[key]}</span>
            <select
              aria-label={LABELS[key]}
              value={settings[key]}
              onChange={(e) => onChange?.({ ...settings, [key]: e.target.value })}
              className="mt-1 w-full rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground"
            >
              {options[key].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Preview: <span className="tabular-nums text-foreground">29 Nov 2026 · 8:05 PM · Rs 4,999.00</span>
      </p>
    </div>
  )
);
LanguageRegionCard.displayName = "LanguageRegionCard";

export { LanguageRegionCard };
