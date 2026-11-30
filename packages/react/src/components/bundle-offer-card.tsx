"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BundleItem { id: string; name: string; src: string }
export interface BundleOfferCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  title: string;
  items: BundleItem[];
  bundlePrice: number;
  /** Sum of the items bought separately. */
  separatePrice: number;
  currency?: string;
  locale?: string;
  onAdd?: () => void;
  addLabel?: string;
}

/** Offer card that pairs items with a bundle price and the saving against buying them apart. */
export const BundleOfferCard = React.forwardRef<HTMLDivElement, BundleOfferCardProps>(({ title, items, bundlePrice, separatePrice, currency = "USD", locale = "en-US", onAdd, addLabel = "Add bundle", className, label, ...props }, ref) => {
  const fmt = (n: number) => new Intl.NumberFormat(locale, { style: "currency", currency }).format(n);
  const save = Math.max(0, separatePrice - bundlePrice);
  return (
    <article ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <div className="flex items-center justify-between gap-2"><h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>{save > 0 && <span className="rounded-md bg-success/15 px-1.5 py-0.5 text-xs font-semibold text-success">Save {fmt(save)}</span>}</div>
      <ul className="m-0 flex list-none items-center gap-1.5 p-0">
        {items.map((it, i) => <li key={it.id} className="flex items-center gap-1.5">{i > 0 && <span aria-hidden className="text-sm text-muted-foreground">+</span>}<img src={it.src} alt={it.name} title={it.name} className="block h-12 w-12 rounded-lg border border-border bg-muted object-cover" /></li>)}
      </ul>
      <div className="flex items-end justify-between gap-2">
        <div className="grid"><span className="text-lg font-bold tabular-nums text-foreground">{fmt(bundlePrice)}</span>{save > 0 && <s className="text-xs tabular-nums text-muted-foreground"><span className="sr-only">Bought separately </span>{fmt(separatePrice)}</s>}</div>
        {onAdd && <button type="button" onClick={onAdd} className="h-9 appearance-none rounded-md border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">{addLabel}</button>}
      </div>
    </article>
  );
});
BundleOfferCard.displayName = "BundleOfferCard";
