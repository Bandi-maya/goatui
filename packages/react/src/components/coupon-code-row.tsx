"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Input } from "./input";
import { FxCheck, FxX } from "./forms-extras-shared";

export interface CouponCodeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onApply"> {
  label?: string;
  validCodes?: string[];
  onApply?: (code: string | null) => void;
}

const CouponCodeRow = React.forwardRef<HTMLDivElement, CouponCodeRowProps>(
  ({ className, label = "Coupon code", validCodes = ["GOAT10", "FIRST50"], onApply, ...props }, ref) => {
    const [code, setCode] = React.useState("");
    const [applied, setApplied] = React.useState<string | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const id = React.useId();

    const apply = () => {
      const trimmed = code.trim().toUpperCase();
      if (!trimmed) return;
      if (validCodes.includes(trimmed)) {
        setApplied(trimmed);
        setError(null);
        onApply?.(trimmed);
      } else {
        setError("That code is not valid");
      }
    };
    const remove = () => {
      setApplied(null);
      setCode("");
      setError(null);
      onApply?.(null);
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 shadow-sm sm:p-4", className)}
        {...props}
      >
        <label htmlFor={id} className="text-sm font-bold tracking-tight text-foreground">
          {label}
        </label>
        {applied ? (
          <div className="mt-2 flex min-h-11 items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3">
            <FxCheck size={13} className="shrink-0 text-primary" />
            <span className="flex-1 text-xs font-semibold text-foreground">
              <span className="font-mono font-bold text-primary">{applied}</span> applied
            </span>
            <button
              type="button"
              onClick={remove}
              aria-label={`Remove coupon ${applied}`}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <FxX size={12} />
            </button>
          </div>
        ) : (
          <div className="mt-2 flex gap-2">
            <Input
              id={id}
              value={code}
              onChange={(e) => { setCode(e.target.value.toUpperCase()); setError(null); }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); apply(); } }}
              placeholder="GOAT10"
              autoComplete="off"
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              className="font-mono uppercase"
            />
            <Button type="button" variant="outline" onClick={apply} disabled={!code.trim()}>
              Apply
            </Button>
          </div>
        )}
        <p id={`${id}-error`} className={cn("mt-1.5 text-[11px]", error ? "text-destructive" : "text-muted-foreground")} aria-live="polite">
          {error ?? "Try GOAT10 or FIRST50"}
        </p>
      </div>
    );
  }
);
CouponCodeRow.displayName = "CouponCodeRow";

export { CouponCodeRow };
