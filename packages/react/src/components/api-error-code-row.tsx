"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/dev-utils";

export interface ApiErrorCodeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children" | "onChange"> {
  code: string;
  httpStatus: number;
  title: string;
  /** How to fix it. Shown when expanded. */
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** An error code reference row that expands to show the fix. */
const ApiErrorCodeRow = React.forwardRef<HTMLDivElement, ApiErrorCodeRowProps>(({ code, httpStatus, title, description, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-[560px] rounded-2xl border border-border bg-card text-card-foreground", className)} {...props}>
      <button type="button" aria-expanded={isOpen} aria-controls={id} disabled={!description} onClick={() => setOpen(!isOpen)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-2xl p-3 text-left", focusRing)}>
        <code className="shrink-0 font-mono text-xs font-bold">{code}</code>
        <span className="min-w-0 flex-1 truncate text-sm">{title}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">HTTP {httpStatus}</span>
      </button>
      {description ? <div id={id} hidden={!isOpen} className="border-t border-border p-3 text-sm text-muted-foreground">{description}</div> : null}
    </div>
  );
});
ApiErrorCodeRow.displayName = "ApiErrorCodeRow";

export { ApiErrorCodeRow };
