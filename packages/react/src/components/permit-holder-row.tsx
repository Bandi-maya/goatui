"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { InitialsAvatar } from "../lib/select-shared";

export interface PermitHolderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  name?: string;
  plate?: string;
  permitZone?: string;
  validThrough?: string;
  expired?: boolean;
}

/** Permit holder row: monthly permit, assigned zone and validity. */
export const PermitHolderRow = React.forwardRef<HTMLDivElement, PermitHolderRowProps>(function PermitHolderRow(
  {
    className,
    name = "Nikhil Anand",
    plate = "KA 01 AB 9921",
    permitZone = "Zone R2, reserved",
    validThrough = "31 Dec 2026",
    expired = false,
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <InitialsAvatar name={name} size={32} className="grid shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground" />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">
          {name} <span className="font-normal tabular-nums text-muted-foreground">· {plate}</span>
        </p>
        <p className="break-words text-xs text-muted-foreground">{permitZone} · valid through {validThrough}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", expired ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>
        {expired ? "Expired" : "Active"}
      </span>
    </div>
  );
});
