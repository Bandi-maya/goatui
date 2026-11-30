"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface OutOfOfficeBannerPropsHx extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  /** Return date text, for example "Mon, Dec 16". */
  until: string;
  /** Auto-reply subject or first line. */
  message?: string;
  onEdit?: () => void;
  onEnd?: () => void;
}

/** Banner that says auto-reply is on, until when, with edit and end actions. */
export const OutOfOfficeBannerHx = React.forwardRef<HTMLDivElement, OutOfOfficeBannerPropsHx>(({ until, message, onEdit, onEnd, className, label, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-primary bg-primary/10 p-3", className)} {...props}>
    <div className="min-w-0 flex-1"><p className="m-0 text-sm font-semibold text-foreground">{label ?? "Out of office is on"}</p><p className="m-0 text-xs text-muted-foreground">Until {until}{message && ` \u00b7 ${message}`}</p></div>
    <div className="flex gap-2">{onEdit && <button type="button" onClick={onEdit} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Edit</button>}{onEnd && <button type="button" onClick={onEnd} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Turn off</button>}</div>
  </div>
));
OutOfOfficeBannerHx.displayName = "OutOfOfficeBannerHx";
