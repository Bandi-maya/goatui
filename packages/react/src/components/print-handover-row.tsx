"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PrintHandoverMode = "delivery" | "collect";

export interface PrintHandoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Delivery details. */
  delivery: { address: string; fee: string; estimate: string };
  /** Collection details. */
  collect: { store: string; hours: string; ready: string };
  /** Controlled mode. */
  mode?: PrintHandoverMode;
  /** Initial mode when uncontrolled. Defaults to delivery. */
  defaultMode?: PrintHandoverMode;
  /** Called with the mode when it changes. */
  onModeChange?: (mode: PrintHandoverMode) => void;
}

/** A delivery or collect row. Two tabs, Delivery and Collect in store, with arrow keys moving between them. The panel shows the address, fee and estimate for delivery, or the store, hours and ready text for collection. The chosen way is written out. All text is the shop's. */
const PrintHandoverRow = React.forwardRef<HTMLDivElement, PrintHandoverRowProps>(({ delivery, collect, mode, defaultMode = "delivery", onModeChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<PrintHandoverMode>(defaultMode);
  const cur = mode ?? inner;
  const set = (m: PrintHandoverMode) => { if (mode === undefined) setInner(m); onModeChange?.(m); };
  const id = React.useId();
  const tabs: { m: PrintHandoverMode; label: string }[] = [{ m: "delivery", label: "Delivery" }, { m: "collect", label: "Collect in store" }];
  const key = (e: React.KeyboardEvent, i: number) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length].m; set(n); document.getElementById(`${id}-${n}`)?.focus(); } };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="tablist" aria-label="Delivery or collect" className="flex gap-1">{tabs.map((t, i) => <button key={t.m} id={`${id}-${t.m}`} type="button" role="tab" aria-selected={cur === t.m} aria-controls={`${id}-panel`} tabIndex={cur === t.m ? 0 : -1} onClick={() => set(t.m)} onKeyDown={(e) => key(e, i)} className={cn("min-h-10 flex-1 rounded-md border-2 px-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", cur === t.m ? "border-primary" : "border-border")}>{t.label}</button>)}</div>
      <div id={`${id}-panel`} role="tabpanel" className="mt-2 text-xs">{cur === "delivery" ? <dl className="flex flex-col gap-0.5"><div className="flex justify-between gap-3"><dt className="text-muted-foreground">To</dt><dd className="break-words text-right font-semibold text-foreground">{delivery.address}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Fee</dt><dd className="font-semibold text-foreground">{delivery.fee}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Arrives</dt><dd className="text-right font-semibold text-foreground">{delivery.estimate}</dd></div></dl> : <dl className="flex flex-col gap-0.5"><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Store</dt><dd className="break-words text-right font-semibold text-foreground">{collect.store}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Hours</dt><dd className="text-right font-semibold text-foreground">{collect.hours}</dd></div><div className="flex justify-between gap-3"><dt className="text-muted-foreground">Ready</dt><dd className="text-right font-semibold text-foreground">{collect.ready}</dd></div></dl>}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cur === "delivery" ? `Delivery to ${delivery.address}, ${delivery.fee}` : `Collect at ${collect.store}`}</p>
    </div>
  );
});
PrintHandoverRow.displayName = "PrintHandoverRow";

export { PrintHandoverRow };
