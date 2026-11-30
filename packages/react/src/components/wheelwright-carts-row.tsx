"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WheelwrightCartsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cart types with the carts in the yard. */
  types: WheelwrightCart[];
}

export interface WheelwrightCart {
  id: string;
  /** Type as written, such as Hay. */
  label: string;
  /** Carts in the yard. */
  carts: number;
}

/** A carts in the yard row. A small cart with a body and two wheels for each type and its count, the largest solid, and a line in words (Carts 3 types, 9 carts, most Hay). Counts are props from the yard, display only, nothing is advised. */
const WheelwrightCartsRow = React.forwardRef<HTMLDivElement, WheelwrightCartsRowProps>(({ types, className, ...props }, ref) => {
  const total = types.reduce((a, t) => a + t.carts, 0);
  const top = Math.max(0, ...types.map((t) => t.carts));
  const most = types.find((t) => t.carts === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex justify-around gap-2 text-xs font-bold tabular-nums text-foreground">{types.map((t) => (<li key={t.id} className="flex flex-col items-center gap-1"><svg aria-hidden viewBox="0 0 40 28" className="h-8 w-12" fill={t === most ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M3 6h28v12H3zM31 10h6" /><circle cx="11" cy="21" r="4.5" className="fill-card" /><circle cx="26" cy="21" r="4.5" className="fill-card" /></svg><span>{t.carts}</span><span>{t.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{types.length === 0 || !most || total === 0 ? "Carts none in the yard" : `Carts ${types.length} ${types.length === 1 ? "type" : "types"}, ${total} ${total === 1 ? "cart" : "carts"}, most ${most.label}`}</p>
    </div>
  );
});
WheelwrightCartsRow.displayName = "WheelwrightCartsRow";

export { WheelwrightCartsRow };
