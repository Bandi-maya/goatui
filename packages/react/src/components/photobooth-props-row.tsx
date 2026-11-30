"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothPropsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Prop boxes with their item counts and whether each is packed. */
  boxes: PhotoboothBox[];
}

export interface PhotoboothBox {
  id: string;
  /** Box as written. */
  label: string;
  /** Items in the box. */
  items: number;
  /** True when the box is packed. */
  packed: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A prop boxes row. A ruled line for each box with its name, the items in it and a tick or the word open, and a line in words (Props 3 boxes, 2 packed, 41 items). Counts are props from the desk, nothing is advised. */
const PhotoboothPropsRow = React.forwardRef<HTMLDivElement, PhotoboothPropsRowProps>(({ boxes, className, ...props }, ref) => {
  const n = boxes.filter((b) => b.packed).length;
  const items = boxes.reduce((a, b) => a + b.items, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="border-t-2 border-foreground">{boxes.map((b) => (<li key={b.id} className="flex items-center gap-2 border-b-2 border-foreground py-1 text-xs font-bold tabular-nums text-foreground"><span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", b.packed ? "bg-foreground text-background" : "bg-card")}>{b.packed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span><span className="flex-1">{b.label}</span><span>{plural(b.items, "item")}</span><span className="w-12 text-right font-semibold">{b.packed ? "packed" : "open"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{boxes.length === 0 ? "Props none listed" : `Props ${plural(boxes.length, "box").replace("boxs", "boxes")}, ${n} packed, ${plural(items, "item")}`}</p>
    </div>
  );
});
PhotoboothPropsRow.displayName = "PhotoboothPropsRow";

export { PhotoboothPropsRow };
