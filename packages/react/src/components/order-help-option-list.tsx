"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface OrderHelpOption { id: string; title: string; description?: string; disabled?: boolean; /** Why it is disabled. */ disabledReason?: string }
export interface OrderHelpOptionListProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSelect" | "title"> {
  options: OrderHelpOption[];
  onOptionSelect: (id: string) => void;
}

/** List of help actions for an order. Disabled options say why. */
export const OrderHelpOptionList = React.forwardRef<HTMLUListElement, OrderHelpOptionListProps>(({ options, onOptionSelect, className, label, ...props }, ref) => (
  <ul ref={ref as React.Ref<HTMLUListElement>} aria-label={label ?? "Order help"} className={cn("m-0 box-border grid w-full max-w-md list-none gap-1.5 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {options.map((o) => (
      <li key={o.id}>
        <button type="button" disabled={o.disabled} onClick={() => onOptionSelect(o.id)} className="box-border flex w-full appearance-none items-center justify-between gap-3 rounded-xl border border-border bg-card p-3 text-left transition-transform hover:bg-muted active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">
          <span className="grid min-w-0"><span className="text-sm font-semibold text-foreground">{o.title}</span>{(o.disabled && o.disabledReason) || o.description ? <span className="text-xs text-muted-foreground">{o.disabled && o.disabledReason ? o.disabledReason : o.description}</span> : null}</span>
          <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </li>
    ))}
  </ul>
));
OrderHelpOptionList.displayName = "OrderHelpOptionList";
