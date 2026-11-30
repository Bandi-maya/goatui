import * as React from "react";
import { cn } from "../lib/utils";

export interface TableStateCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  kind: "empty" | "error" | "filtered";
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Primary action, for example Add row or Clear filters. */
  action?: React.ReactNode;
  /** Shows a Retry button for the error kind. */
  onRetry?: () => void;
  retryLabel?: string;
  icon?: React.ReactNode;
}

const COPY = {
  empty: { title: "Nothing here yet", description: "Rows you add will show up in this table." },
  filtered: { title: "No matching rows", description: "Try changing or clearing the filters." },
  error: { title: "Could not load rows", description: "Something went wrong while loading. Check your connection and try again." },
} as const;

/** Empty, no-results and error states for a table body. Errors use role alert, the others role status. */
const TableStateCard = React.forwardRef<HTMLDivElement, TableStateCardProps>(
  ({ kind, title, description, action, onRetry, retryLabel = "Retry", icon, className, ...props }, ref) => (
    <div ref={ref} role={kind === "error" ? "alert" : "status"} data-kind={kind} className={cn("grid justify-items-center gap-2 rounded-lg border border-dashed border-border px-6 py-10 text-center", kind === "error" && "border-destructive/40", className)} {...props}>
      <span aria-hidden className={cn("grid size-10 place-items-center rounded-full text-lg", kind === "error" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>{icon ?? (kind === "error" ? "!" : kind === "filtered" ? "?" : "∅")}</span>
      <h3 className="text-sm font-semibold text-foreground">{title ?? COPY[kind].title}</h3>
      <p className="max-w-xs text-sm text-muted-foreground">{description ?? COPY[kind].description}</p>
      {kind === "error" && onRetry ? <button type="button" onClick={onRetry} className="mt-1 rounded-md border border-border px-3 py-1.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{retryLabel}</button> : null}
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  )
);
TableStateCard.displayName = "TableStateCard";
export { TableStateCard };
