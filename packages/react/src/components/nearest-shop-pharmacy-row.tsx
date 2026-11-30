"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface NearestShopPharmacyRowProps extends Base {
  shop: { name: string; distance: string };
  pharmacy: { name: string; distance: string };
}

/** Nearest shop and pharmacy row, with distances. */
export const NearestShopPharmacyRow = React.forwardRef<HTMLDivElement, NearestShopPharmacyRowProps>(({ shop, pharmacy, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Nearby"}</p>
      <dl className="m-0 mt-1 grid grid-cols-[auto_1fr_auto] gap-x-3 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Shop</dt><dd className="m-0 break-words text-foreground">{shop.name}</dd><dd className="m-0 text-xs tabular-nums text-muted-foreground">{shop.distance}</dd>
        <dt className="text-muted-foreground">Pharmacy</dt><dd className="m-0 break-words text-foreground">{pharmacy.name}</dd><dd className="m-0 text-xs tabular-nums text-muted-foreground">{pharmacy.distance}</dd>
      </dl>
    </div>
  );
});
NearestShopPharmacyRow.displayName = "NearestShopPharmacyRow";
