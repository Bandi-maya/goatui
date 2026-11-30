"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronRightIcon } from "../lib/nav-icons";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export interface EndpointCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  method: HttpMethod;
  /** Path such as "/v1/users/{id}". Path parameters in braces are emphasized. */
  path: string;
  summary: string;
  /** Marks the endpoint deprecated. */
  deprecated?: boolean;
  /** Controlled open state. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Shown when open. */
  children?: React.ReactNode;
}

const tone: Record<HttpMethod, string> = { GET: "bg-sky-500/15 text-sky-500", POST: "bg-emerald-500/15 text-emerald-500", PUT: "bg-amber-500/15 text-amber-500", PATCH: "bg-amber-500/15 text-amber-500", DELETE: "bg-destructive/15 text-destructive" };

/** A collapsible endpoint row: colored method badge, path with highlighted {params}, summary, and a body that opens below. */
const EndpointCard = React.forwardRef<HTMLDivElement, EndpointCardProps>(({ method, path, summary, deprecated, open, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const id = React.useId();
  const toggle = () => { const n = !isOpen; if (open === undefined) setInner(n); onOpenChange?.(n); };
  return (
    <div ref={ref} className={cn("w-[38rem] max-w-full overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={toggle} className="flex min-h-14 w-full flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2 text-left transition-[background-color,transform] duration-100 active:scale-[0.99] [@media(hover:hover)]:hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span className={cn("rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold", tone[method])}>{method}</span>
        <code className={cn("min-w-0 break-all font-mono text-sm text-foreground", deprecated && "line-through opacity-60")}>{path.split(/(\{[^}]+\})/).map((p, i) => (p.startsWith("{") ? <span key={i} className="rounded bg-muted px-1">{p}</span> : p))}</code>
        {deprecated && <span className="rounded-full border border-border px-2 text-[11px] text-muted-foreground">Deprecated</span>}
        <span className="min-w-0 flex-1 basis-40 text-sm text-muted-foreground">{summary}</span>
        <ChevronRightIcon aria-hidden className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out", isOpen && "rotate-90")} />
      </button>
      <div id={id} hidden={!isOpen} className="border-t border-border p-4">{children}</div>
    </div>
  );
});
EndpointCard.displayName = "EndpointCard";

export { EndpointCard };
