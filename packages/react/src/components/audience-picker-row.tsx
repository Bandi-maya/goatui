"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlobeIcon, CheckIcon } from "../lib/icons";

export interface AudienceOption {
  id: string;
  label: string;
  detail: string;
}

export interface AudiencePickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options?: AudienceOption[];
  value?: string;
  onChange?: (id: string) => void;
}

const DEFAULT_OPTIONS: AudienceOption[] = [
  { id: "au-1", label: "Public", detail: "Anyone on or off the app" },
  { id: "au-2", label: "Followers", detail: "People who follow you" },
  { id: "au-3", label: "Close friends", detail: "Your 24-person list" },
];

const AudiencePickerRow = React.forwardRef<HTMLDivElement, AudiencePickerRowProps>(
  (
    { className, options = DEFAULT_OPTIONS, value = DEFAULT_OPTIONS[0].id, onChange, ...props },
    ref
  ) => {
    const [picked, setPicked] = React.useState(value);
    const active = options.find((o) => o.id === picked);
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <GlobeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            Visible to <span className="font-medium text-foreground">{active?.label}</span>
            {active ? <span className="hidden sm:inline"> - {active.detail}</span> : null}
          </span>
        </div>
        <div role="radiogroup" aria-label="Audience" className="mt-2 grid grid-cols-3 gap-1.5">
          {options.map((o) => {
            const on = picked === o.id;
            return (
              <label
                key={o.id}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-xs transition-colors",
                  on ? "border-primary bg-primary/5 font-medium text-foreground" : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                <input
                  type="radio"
                  name="audience-picker"
                  checked={on}
                  onChange={() => {
                    setPicked(o.id);
                    onChange?.(o.id);
                  }}
                  className="sr-only"
                />
                {on ? <CheckIcon className="h-3 w-3" aria-hidden /> : null}
                {o.label}
              </label>
            );
          })}
        </div>
      </div>
    );
  }
);
AudiencePickerRow.displayName = "AudiencePickerRow";

export { AudiencePickerRow };
