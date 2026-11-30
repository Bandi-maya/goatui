import * as React from "react";
import { cn } from "../lib/utils";

export interface StickyColumn<T> {
  id: string;
  header: React.ReactNode;
  /** Cell content. Defaults to row[id]. */
  cell?: (row: T) => React.ReactNode;
  /** Width in px. Required for sticky columns so offsets add up. */
  width?: number;
  /** Pins the column to the left edge while scrolling. Sticky columns should come first. */
  sticky?: boolean;
  align?: "start" | "end";
}

export interface StickyColumnTableProps<T> extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  columns: StickyColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string;
  /** Max height in px. Adds vertical scroll and a sticky header. */
  height?: number;
  caption?: string;
}

function StickyColumnTableInner<T>({ columns, rows, rowKey, height, caption, className, ...props }: StickyColumnTableProps<T>, ref: React.ForwardedRef<HTMLDivElement>) {
  let left = 0;
  const offsets = columns.map((c) => { const o = left; if (c.sticky) left += c.width ?? 120; return o; });
  const lastSticky = columns.map((c) => c.sticky).lastIndexOf(true);
  const pin = (c: StickyColumn<T>, i: number, head: boolean): React.CSSProperties | undefined =>
    c.sticky ? { position: "sticky", left: offsets[i], zIndex: head ? 3 : 1, minWidth: c.width, width: c.width } : c.width ? { minWidth: c.width } : undefined;
  const scroller = React.useRef<HTMLDivElement | null>(null);
  const [more, setMore] = React.useState(false);
  const measure = React.useCallback(() => {
    const el = scroller.current;
    if (el) setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);
  React.useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, columns, rows]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
    <div ref={scroller} onScroll={measure} tabIndex={0} role="region" aria-label={caption ?? "Table"} className="relative overflow-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" style={height ? { maxHeight: height } : undefined}>
      <table className="w-full border-separate border-spacing-0 text-sm">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={c.id} scope="col" data-sticky={c.sticky || undefined} style={pin(c, i, true)} className={cn("sticky top-0 border-b border-border bg-muted px-3 py-2 text-xs font-medium text-muted-foreground", c.align === "end" ? "text-right" : "text-left", c.sticky && i === lastSticky && "border-r")}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={rowKey(row, r)} className="hover:bg-muted/40">
              {columns.map((c, i) => {
                const content = c.cell ? c.cell(row) : (row as Record<string, React.ReactNode>)[c.id];
                const cls = cn("border-b border-border px-3 py-2", c.align === "end" ? "text-right" : "text-left", c.sticky && "bg-card", c.sticky && i === lastSticky && "border-r");
                return i === 0 && c.sticky
                  ? <th key={c.id} scope="row" data-sticky style={pin(c, i, false)} className={cn(cls, "font-medium")}>{content}</th>
                  : <td key={c.id} data-sticky={c.sticky || undefined} style={pin(c, i, false)} className={cls}>{content}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div aria-hidden data-fade data-visible={more} className={cn("pointer-events-none absolute inset-y-0 right-0 w-10 transition-opacity motion-reduce:transition-none bg-card", more ? "opacity-100" : "opacity-0")} />
    </div>
  );
}

/** Table that scrolls sideways while its first columns stay pinned. Optional vertical scroll keeps the header in view. */
const StickyColumnTable = React.forwardRef(StickyColumnTableInner) as <T>(p: StickyColumnTableProps<T> & React.RefAttributes<HTMLDivElement>) => React.ReactElement | null;
(StickyColumnTable as unknown as { displayName: string }).displayName = "StickyColumnTable";
export { StickyColumnTable };
