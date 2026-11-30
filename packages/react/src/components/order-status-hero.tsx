"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type OrderStage = "placed" | "packed" | "shipped" | "out-for-delivery" | "delivered";
const STAGES: { id: OrderStage; label: string }[] = [{ id: "placed", label: "Placed" }, { id: "packed", label: "Packed" }, { id: "shipped", label: "Shipped" }, { id: "out-for-delivery", label: "Out for delivery" }, { id: "delivered", label: "Delivered" }];
export interface OrderStatusHeroProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  stage: OrderStage;
  /** Headline, for example "Arriving Tuesday". */
  headline: string;
  /** ETA detail, for example "Between 2 and 6 PM". */
  eta?: string;
  orderNumber?: string;
}

/** Order status hero with a headline, ETA and a five stage rail. */
export const OrderStatusHero = React.forwardRef<HTMLDivElement, OrderStatusHeroProps>(({ stage, headline, eta, orderNumber, className, label, ...props }, ref) => {
  const cur = STAGES.findIndex((s) => s.id === stage);
  return (
    <section ref={ref} aria-label={label ?? "Order status"} className={cn("box-border grid w-full max-w-lg gap-3 rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <div className="grid gap-0.5">{orderNumber && <span className="text-xs tabular-nums text-muted-foreground">Order {orderNumber}</span>}<h2 className="m-0 text-xl font-bold text-foreground">{headline}</h2>{eta && <p className="m-0 text-sm text-muted-foreground">{eta}</p>}</div>
      <ol className="m-0 grid list-none grid-cols-5 gap-1 p-0">
        {STAGES.map((s, i) => (
          <li key={s.id} aria-current={i === cur ? "step" : undefined} className="grid gap-1.5">
            <span className={cn("h-1.5 rounded-full", i <= cur ? (stage === "delivered" ? "bg-success" : "bg-primary") : "bg-muted")} />
            <span className={cn("text-[10px] leading-tight sm:text-[11px]", i === cur ? "font-semibold text-foreground" : "text-muted-foreground")}>{s.label}<span className="sr-only">{i < cur ? ", done" : i === cur ? ", current" : ", upcoming"}</span></span>
          </li>
        ))}
      </ol>
    </section>
  );
});
OrderStatusHero.displayName = "OrderStatusHero";
