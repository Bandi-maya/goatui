"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { BackspaceIcon } from "../lib/icons";

export interface TransferAmountKeypadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onSubmit" | "onDrag" | "onDragStart" | "onDragEnd" | "onDragOver" | "onAnimationStart" | "onAnimationEnd"> {
  currency?: string;
  maxAmount?: number;
  balanceLabel?: string;
  onChange?: (amount: string) => void;
  onSubmit?: (amount: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "back"] as const;

const TransferAmountKeypad = React.forwardRef<HTMLDivElement, TransferAmountKeypadProps>(
  ({ currency = "₹", maxAmount = 100000, balanceLabel = "Balance ₹1,24,500", onChange, onSubmit, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [amount, setAmount] = React.useState("");

    const press = (key: (typeof KEYS)[number]) => {
      let next = amount;
      if (key === "back") {
        next = amount.slice(0, -1);
      } else if (key === ".") {
        if (amount.includes(".")) return;
        next = amount === "" ? "0." : amount + ".";
      } else {
        const decimals = amount.split(".")[1];
        if (decimals !== undefined && decimals.length >= 2) return;
        if (amount === "0") next = key;
        else next = amount + key;
        if (Number(next) > maxAmount) return;
      }
      setAmount(next);
      onChange?.(next);
    };

    const display = amount === "" ? "0" : amount;

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-[300px] rounded-2xl border border-border bg-card p-4 shadow-sm", className)}
        {...props}
      >
        <div className="py-4 text-center">
          <motion.span
            key={display}
            initial={reduce ? false : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={SPRING}
            className="block text-4xl font-bold tabular-nums"
          >
            <span className="text-2xl text-muted-foreground">{currency}</span>
            {display}
          </motion.span>
          <span className="mt-1 block text-[11px] text-muted-foreground">{balanceLabel}</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Amount keypad">
          {KEYS.map((key) => (
            <motion.button
              key={key}
              type="button"
              whileTap={reduce ? undefined : { scale: 0.92 }}
              onClick={() => press(key)}
              aria-label={key === "back" ? "Delete digit" : key === "." ? "Decimal point" : `Digit ${key}`}
              className="flex h-12 items-center justify-center rounded-xl text-lg font-semibold transition-colors hover:bg-muted active:bg-muted"
            >
              {key === "back" ? <BackspaceIcon className="h-5 w-5 text-muted-foreground" /> : key}
            </motion.button>
          ))}
        </div>
        <Button className="mt-3 w-full" disabled={amount === "" || Number(amount) === 0} onClick={() => onSubmit?.(amount)}>
          Continue
        </Button>
      </div>
    );
  }
);
TransferAmountKeypad.displayName = "TransferAmountKeypad";

export { TransferAmountKeypad };
