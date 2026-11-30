"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type WalletProvider = "apple" | "google";
export interface AddToWalletRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  providers?: WalletProvider[];
  /** Providers already added. */
  added?: WalletProvider[];
  onAdd: (provider: WalletProvider) => void;
}

const NAME: Record<WalletProvider, string> = { apple: "Apple Wallet", google: "Google Wallet" };

/** Add to wallet buttons. Plain text buttons, no vendor badge artwork is shipped. */
export const AddToWalletRow = React.forwardRef<HTMLDivElement, AddToWalletRowProps>(({ providers = ["apple", "google"], added = [], onAdd, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Add ticket to wallet"} className={cn("box-border flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
    {providers.map((p) => {
      const done = added.includes(p);
      return <button key={p} type="button" disabled={done} onClick={() => onAdd(p)} className={cn("box-border inline-flex h-10 min-w-44 flex-1 appearance-none items-center justify-center gap-1.5 rounded-xl border-0 bg-foreground px-4 text-sm font-semibold text-background transition-transform active:scale-95 disabled:opacity-60 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>{done ? <><span aria-hidden>{"\u2713"}</span>Added to {NAME[p]}</> : `Add to ${NAME[p]}`}</button>;
    })}
  </div>
));
AddToWalletRow.displayName = "AddToWalletRow";
