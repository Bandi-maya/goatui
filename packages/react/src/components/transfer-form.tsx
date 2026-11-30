"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { RefreshIcon, SendIcon } from "../lib/icons";
import { Button } from "./button";
import { Field } from "./field";
import { Input } from "./input";

export interface TransferAccount {
  id: string;
  label: string;
  detail: string;
}

export interface TransferFormProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  accounts?: TransferAccount[];
  currency?: string;
  /** Available balance for the from-account validation. */
  availableBalance?: number;
  onTransfer?: (values: { fromId: string; toId: string; amount: number; note: string }) => void | Promise<void>;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_ACCOUNTS: TransferAccount[] = [
  { id: "checking", label: "Checking", detail: "HDFC •••• 6789" },
  { id: "savings", label: "Savings", detail: "HDFC •••• 4321" },
];

/** Between-accounts transfer with swap, amount validation and note. */
const TransferForm = React.forwardRef<HTMLDivElement, TransferFormProps>(
  ({ accounts = DEFAULT_ACCOUNTS, currency = "$", availableBalance = 2450.75, onTransfer, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [fromId, setFromId] = React.useState(accounts[0]?.id ?? "");
    const [toId, setToId] = React.useState(accounts[1]?.id ?? "");
    const [amount, setAmount] = React.useState("");
    const [note, setNote] = React.useState("");
    const [phase, setPhase] = React.useState<"idle" | "busy" | "done">("idle");
    const uid = React.useId();
    const value = parseFloat(amount);
    const amountOk = !isNaN(value) && value > 0 && value <= availableBalance;
    const same = fromId === toId;

    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-2xl border border-border bg-card p-5 shadow-sm", className)} {...props}>
        <h3 className="text-base font-bold">Move money</h3>
        <form
          noValidate
          className="mt-4 grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!amountOk || same) return;
            setPhase("busy");
            void Promise.resolve(onTransfer?.({ fromId, toId, amount: value, note })).finally(() => setPhase("done"));
          }}
        >
          <div className="relative grid gap-2">
            {(
              [
                ["From", fromId, setFromId, `${uid}-from`],
                ["To", toId, setToId, `${uid}-to`],
              ] as const
            ).map(([label, val, setter, id]) => (
              <div key={id}>
                <label htmlFor={id} className="mb-1 block text-xs font-semibold text-muted-foreground">
                  {label}
                </label>
                <select
                  id={id}
                  value={val}
                  onChange={(e) => setter(e.target.value)}
                  className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label} · {a.detail}
                    </option>
                  ))}
                </select>
              </div>
            ))}
            <button
              type="button"
              aria-label="Swap accounts"
              onClick={() => {
                setFromId(toId);
                setToId(fromId);
              }}
              className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <motion.span whileTap={reduce ? undefined : { rotate: 180 }} transition={SPRING} className="flex">
                <RefreshIcon className="h-3.5 w-3.5" />
              </motion.span>
            </button>
          </div>
          {same ? (
            <p role="alert" className="text-xs font-medium text-destructive">
              Pick two different accounts
            </p>
          ) : null}
          <Field label="Amount" htmlFor={`${uid}-amt`} error={amount && !amountOk ? `Up to ${currency}${availableBalance.toFixed(2)}` : undefined} description={`${currency}${availableBalance.toFixed(2)} available`}>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted-foreground">{currency}</span>
              <Input id={`${uid}-amt`} value={amount} inputMode="decimal" placeholder="0.00" hasError={!!amount && !amountOk} className="pl-7 tabular-nums" onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))} />
            </div>
          </Field>
          <Field label="Note (optional)" htmlFor={`${uid}-note`}>
            <Input id={`${uid}-note`} value={note} maxLength={60} placeholder="Rent, groceries…" onChange={(e) => setNote(e.target.value)} />
          </Field>
          <Button type="submit" className="w-full justify-center" disabled={!amountOk || same || phase !== "idle"} loading={phase === "busy"}>
            {phase === "done" ? "Sent" : (
              <>
                <SendIcon className="mr-2 h-4 w-4" /> Send {amountOk ? `${currency}${value.toFixed(2)}` : "transfer"}
              </>
            )}
          </Button>
        </form>
      </div>
    );
  }
);
TransferForm.displayName = "TransferForm";

export { TransferForm };
