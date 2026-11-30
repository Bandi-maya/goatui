"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon } from "../lib/icons";

export interface AccountNumberCopyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  label?: string;
  accountNumber?: string;
  detailLabel?: string;
  onCopy?: (accountNumber: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

function mask(account: string): string {
  const tail = account.replace(/\s/g, "").slice(-4);
  return `•••• •••• ${tail}`;
}

const AccountNumberCopyRow = React.forwardRef<HTMLDivElement, AccountNumberCopyRowProps>(
  ({ label = "Savings account", accountNumber = "5010 0248 4821", detailLabel = "IFSC HDFC0001234", onCopy, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [revealed, setRevealed] = React.useState(false);
    const [copied, setCopied] = React.useState(false);

    const copy = () => {
      setCopied(true);
      onCopy?.(accountNumber);
    };

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] text-muted-foreground">{label}</span>
          <motion.span
            key={revealed ? "full" : "masked"}
            initial={reduce ? false : { opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="block font-mono text-sm font-semibold tracking-wide tabular-nums"
          >
            {revealed ? accountNumber : mask(accountNumber)}
          </motion.span>
          <span className="block text-[10px] text-muted-foreground/80">{detailLabel}</span>
        </span>
        <button
          type="button"
          aria-label={revealed ? "Hide account number" : "Show account number"}
          onClick={() => setRevealed((r) => !r)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          {revealed ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
        </button>
        <motion.button
          type="button"
          aria-label="Copy account number"
          whileTap={reduce ? undefined : { scale: 0.9 }}
          onClick={copy}
          className={cn(
            "flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors",
            copied ? "bg-success/15 text-success" : "bg-primary/10 text-primary hover:bg-primary/15"
          )}
        >
          {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </motion.button>
      </div>
    );
  }
);
AccountNumberCopyRow.displayName = "AccountNumberCopyRow";

export { AccountNumberCopyRow };
