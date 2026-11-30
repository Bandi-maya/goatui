"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SupervisorContactRowProps extends Base {
  name: string;
  /** Role text, for example "Shift lead". */
  role?: string;
  /** Phone number text. Adds a call link. */
  phone?: string;
}

/** Supervisor contact row with a call link. */
export const SupervisorContactRow = React.forwardRef<HTMLDivElement, SupervisorContactRowProps>(({ name, role, phone, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        {role && <p className="m-0 break-words text-xs text-muted-foreground">{role}</p>}
      </div>
      {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} aria-label={`Call ${name}`} className="inline-flex h-8 shrink-0 items-center rounded-full border border-border bg-card px-3 text-xs font-semibold tabular-nums text-foreground no-underline hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{phone}</a>}
    </div>
  );
});
SupervisorContactRow.displayName = "SupervisorContactRow";
