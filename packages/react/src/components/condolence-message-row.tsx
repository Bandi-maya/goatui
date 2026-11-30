"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CondolenceMessageRowProps extends Base {
  from: string;
  /** Date text. */
  date?: string;
  /** Message text, cut to three lines. */
  message: string;
}

/** Condolence message row. The message is cut to three lines. */
export const CondolenceMessageRow = React.forwardRef<HTMLDivElement, CondolenceMessageRowProps>(({ from, date, message, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? from}{date ? ` · ${date}` : ""}</p>
      <p className="m-0 mt-1 line-clamp-3 break-words text-sm text-foreground">{message}</p>
    </div>
  );
});
CondolenceMessageRow.displayName = "CondolenceMessageRow";
