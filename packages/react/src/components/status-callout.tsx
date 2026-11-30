"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";
import { ALERT_TONES, type AlertTone } from "./alert-tones";

export interface StatusCalloutProps extends Omit<LoaderBaseProps, "children" | "title"> {
  tone?: AlertTone;
  title: string;
  /** Supporting text. */
  description?: string;
  /** Optional action rendered below the text. */
  action?: { label: string; onClick: () => void };
}

/** Static callout with a tone bar, title and optional action. Announced with role="status" (role="alert" for danger). */
export const StatusCallout = React.forwardRef<HTMLDivElement, StatusCalloutProps>(
  ({ tone = "info", title, description, action, className, label, ...props }, ref) => {
    const t = ALERT_TONES[tone];
    return (
      <div
        ref={ref}
        role={tone === "danger" ? "alert" : "status"}
        aria-label={label}
        className={cn("box-border flex w-full max-w-md gap-3 rounded-xl border p-3", t.box, className)}
        {...props}
      >
        <span aria-hidden="true" className={cn("w-1 shrink-0 rounded-full", t.dot)} />
        <div className="grid min-w-0 flex-1 gap-1">
          <h3 className={cn("m-0 text-sm font-semibold", t.text)}>{title}</h3>
          {description && <p className="m-0 text-sm text-foreground/80">{description}</p>}
          {action && (
            <button
              type="button"
              onClick={action.onClick}
              className={cn("mt-1 w-fit appearance-none border-0 bg-transparent p-0 text-xs font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", t.text)}
            >
              {action.label}
            </button>
          )}
        </div>
      </div>
    );
  },
);
StatusCallout.displayName = "StatusCallout";
