"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ItemCategory = "bag" | "phone" | "keys" | "clothing" | "wallet" | "other";

export interface ItemDescriptionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Category of the item. */
  category: ItemCategory;
  /** Colour or brand text. */
  detail?: string;
  /** Marks that tell it apart, for example A red keyring on the zip. */
  marks?: string;
}

const CAT: Record<ItemCategory, string> = { bag: "Bag", phone: "Phone", keys: "Keys", clothing: "Clothing", wallet: "Wallet", other: "Other" };

/** An item description and category row. The item, a bordered category word and the colour or brand, with the marks that tell it apart or No marks given. A plain frame. Values are props. */
const ItemDescriptionRow = React.forwardRef<HTMLDivElement, ItemDescriptionRowProps>(({ item, category, detail, marks, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div className="flex flex-wrap items-center gap-2"><p className="break-words text-sm font-semibold text-foreground">{item}</p><span className="rounded-md border-2 border-border px-1.5 text-xs font-semibold text-foreground">{CAT[category]}</span></div>
    {detail && <p className="break-words text-xs text-muted-foreground">{detail}</p>}
    <p className="break-words text-xs text-foreground">{marks ?? "No marks given"}</p>
  </div>
));
ItemDescriptionRow.displayName = "ItemDescriptionRow";

export { ItemDescriptionRow };
