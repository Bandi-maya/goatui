"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface UpdateContactPreferenceRowProps extends Base {
  value: "text" | "call" | "email";
  onValueChange?: (value: "text" | "call" | "email") => void;
}

/** Update contact preference row. Radio buttons for Text, Call or Email. */
export const UpdateContactPreferenceRow = React.forwardRef<HTMLDivElement, UpdateContactPreferenceRowProps>(({ value, onValueChange, className, label, ...props }, ref) => {
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Send updates by"} className={cn("box-border flex w-full max-w-md flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="w-full text-sm font-semibold text-foreground">{label ?? "Send updates by"}</span>
      {(["text", "call", "email"] as const).map((o) => <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onValueChange?.(o)} className={cn("h-8 appearance-none rounded-full border px-3 text-xs font-semibold text-foreground active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", value === o ? "border-primary bg-primary/10" : "border-border bg-card hover:bg-muted")}>{o === "text" ? "Text" : o === "call" ? "Call" : "Email"}</button>)}
    </div>
  );
});
UpdateContactPreferenceRow.displayName = "UpdateContactPreferenceRow";
