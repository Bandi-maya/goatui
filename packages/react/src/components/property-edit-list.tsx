"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IssueProperty { id: string; label: string; value: string; /** Allowed values. Without it the value is read only. */ options?: string[] }
export interface PropertyEditListProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "onChange"> {
  properties: IssueProperty[];
  /** Called with the property id and the new value. */
  onPropertyChange?: (id: string, value: string) => void;
}

/** A label and value list for an issue. Rows with options turn into a select when pressed and save on pick or Escape, so editing needs no separate form. */
const PropertyEditList = React.forwardRef<HTMLDListElement, PropertyEditListProps>(({ properties, onPropertyChange, className, ...props }, ref) => {
  const [editing, setEditing] = React.useState<string | null>(null);
  const [values, setValues] = React.useState<Record<string, string>>({});
  return (
    <dl ref={ref} className={cn("m-0 w-80 max-w-full rounded-2xl border border-border bg-card p-2", className)} {...props}>
      {properties.map((p) => {
        const v = values[p.id] ?? p.value;
        return (
          <div key={p.id} className="flex min-h-11 items-center justify-between gap-3 px-2">
            <dt className="shrink-0 text-xs text-muted-foreground">{p.label}</dt>
            <dd className="m-0 min-w-0">
              {editing === p.id && p.options ? (
                <select autoFocus aria-label={p.label} value={v} onChange={(e) => { setValues({ ...values, [p.id]: e.target.value }); onPropertyChange?.(p.id, e.target.value); setEditing(null); }} onBlur={() => setEditing(null)} onKeyDown={(e) => { if (e.key === "Escape") setEditing(null); }} className="h-9 max-w-full rounded-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{p.options.map((o) => <option key={o}>{o}</option>)}</select>
              ) : p.options ? (
                <button type="button" aria-label={"Edit " + p.label + ", now " + v} onClick={() => setEditing(p.id)} className="inline-flex h-11 max-w-full items-center rounded-full px-3 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted"><span className="truncate">{v}</span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="ml-1 shrink-0 text-muted-foreground"><path d="M4 6l4 4 4-4" /></svg></button>
              ) : <span className="block truncate px-3 text-sm text-foreground">{v}</span>}
            </dd>
          </div>
        );
      })}
    </dl>
  );
});
PropertyEditList.displayName = "PropertyEditList";
export { PropertyEditList };
