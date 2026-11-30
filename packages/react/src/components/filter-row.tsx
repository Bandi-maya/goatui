"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface FilterColumn {
  id: string;
  label: string;
  type?: "text" | "select";
  options?: Array<{ value: string; label: string }>;
  placeholder?: string;
  /** No filter for this column. */
  none?: boolean;
}

export interface FilterRowProps extends Omit<React.HTMLAttributes<HTMLTableRowElement>, "onChange"> {
  columns: FilterColumn[];
  values?: Record<string, string>;
  defaultValues?: Record<string, string>;
  onValuesChange?: (values: Record<string, string>) => void;
  /** Wait this long in ms after typing before reporting. 0 reports on every key. */
  debounce?: number;
}

/** A table row of per-column filters. Place it inside a thead under the header row. Text filters can be debounced and every control is labelled by its column. */
const FilterRow = React.forwardRef<HTMLTableRowElement, FilterRowProps>(
  ({ columns, values, defaultValues = {}, onValuesChange, debounce = 0, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValues);
    const cur = values ?? inner;
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const [draft, setDraft] = React.useState<Record<string, string>>({});
    React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
    const emit = (next: Record<string, string>) => { const clean = Object.fromEntries(Object.entries(next).filter(([, v]) => v !== "")); setInner(clean); onValuesChange?.(clean); };
    const change = (id: string, v: string, text: boolean) => {
      const next = { ...cur, [id]: v };
      if (text && debounce > 0) {
        setDraft((d) => ({ ...d, [id]: v }));
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => { setDraft({}); emit(next); }, debounce);
      } else emit(next);
    };
    const field = "h-8 w-full rounded border border-border bg-background px-2 text-xs font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <tr ref={ref} className={cn("border-b border-border bg-card", className)} {...props}>
        {columns.map((c) => (
          <td key={c.id} className="px-2 py-1.5">
            {c.none ? null : c.type === "select" ? (
              <select aria-label={`Filter ${c.label}`} value={cur[c.id] ?? ""} onChange={(e) => change(c.id, e.target.value, false)} className={field}>
                <option value="">All</option>
                {c.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            ) : (
              <input type="search" aria-label={`Filter ${c.label}`} placeholder={c.placeholder ?? "Filter"} value={draft[c.id] ?? cur[c.id] ?? ""} onChange={(e) => change(c.id, e.target.value, true)} className={field} />
            )}
          </td>
        ))}
      </tr>
    );
  }
);
FilterRow.displayName = "FilterRow";
export { FilterRow };
