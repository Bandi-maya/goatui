"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ResponseStatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: number;
  statusText?: string;
  duration?: string;
}

const STATUS_TEXT: Record<number, string> = {
  200: "OK",
  201: "Created",
  204: "No Content",
  301: "Moved",
  400: "Bad Request",
  401: "Unauthorized",
  404: "Not Found",
  500: "Server Error",
};

function toneFor(status: number): string {
  if (status >= 500) return "bg-destructive/10 text-destructive";
  if (status >= 400) return "bg-warning/10 text-warning";
  if (status >= 300) return "bg-primary/10 text-primary";
  return "bg-success/10 text-success";
}

/** Response status chip: status code, text and response time. */
export const ResponseStatusChip = React.forwardRef<HTMLSpanElement, ResponseStatusChipProps>(function ResponseStatusChip(
  { className, status = 200, statusText, duration = "12ms", ...props }, ref
) {
  return (
    <span
      ref={ref}
      className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", toneFor(status), className)}
      {...props}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      <span className="tabular-nums">{status} {statusText ?? STATUS_TEXT[status] ?? "Status"}</span>
      <span className="tabular-nums opacity-75">· {duration}</span>
    </span>
  );
});
