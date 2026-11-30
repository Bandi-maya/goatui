"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DispositionStatus = "held" | "returned" | "donated" | "disposed";

export interface ItemDispositionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Status, set by the office in the parent. */
  status: DispositionStatus;
  /** Date text for the status. */
  date?: string;
  /** Note from the office. */
  note?: string;
}

const DW: Record<DispositionStatus, string> = { held: "Still held", returned: "Returned to owner", donated: "Donated", disposed: "Disposed of" };
const DB: Record<DispositionStatus, string> = { held: "border-border", returned: "border-success", donated: "border-primary", disposed: "border-dashed border-border" };

/** A donated or disposed status row. The item, the status in words (Still held, Returned to owner, Donated, Disposed of), the date and the office note. Frames use success, primary, plain and dashed lines. The status is a prop. */
const ItemDispositionRow = React.forwardRef<HTMLDivElement, ItemDispositionRowProps>(({ item, status, date, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", DB[status], className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p role="status" className="text-xs font-semibold text-foreground">{DW[status]}{date ? `, ${date}` : ""}</p></div>
    {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
ItemDispositionRow.displayName = "ItemDispositionRow";

export { ItemDispositionRow };
