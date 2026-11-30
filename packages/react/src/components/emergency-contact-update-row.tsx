"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EmergencyContact {
  name: string;
  relation: string;
  phoneLabel: string;
}

/** The once-a-year check that the school can still reach you. */
export interface EmergencyContactUpdateRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onVerify"> {
  contacts?: EmergencyContact[];
  onVerify?: (name: string) => void;
}

const DEFAULT_CONTACTS: EmergencyContact[] = [
  { name: "Sample Parent", relation: "Mum", phoneLabel: "+91 98000 11223" },
  { name: "Sample Grandparent", relation: "Grandpa", phoneLabel: "+91 98000 44556" },
];

export const EmergencyContactUpdateRow = React.forwardRef<
  HTMLDivElement,
  EmergencyContactUpdateRowProps
>(function EmergencyContactUpdateRow(
  { className, contacts = DEFAULT_CONTACTS, onVerify, ...props },
  ref
) {
  const [verified, setVerified] = React.useState<string[]>([]);
  const allDone = verified.length === contacts.length;

  const verify = (name: string) => {
    if (verified.includes(name)) return;
    setVerified((cur) => [...cur, name]);
    onVerify?.(name);
  };

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <p className="text-sm font-medium text-foreground">Emergency contacts</p>
      <p className="mt-0.5 text-xs text-muted-foreground">Annual check: are these still right?</p>
      <ul className="mt-2 space-y-1.5">
        {contacts.map((c) => {
          const done = verified.includes(c.name);
          return (
            <li
              key={c.name}
              className="flex items-center justify-between gap-2 rounded-md bg-muted px-2 py-1.5"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-foreground">
                  {c.name}, {c.relation}
                </p>
                <p className="text-xs tabular-nums text-muted-foreground">{c.phoneLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => verify(c.name)}
                disabled={done}
                className={cn(
                  "shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  done
                    ? "bg-success/10 text-success"
                    : "border border-border bg-transparent text-foreground hover:bg-muted"
                )}
              >
                {done ? "Verified" : "Still right"}
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
        {allDone
          ? "All contacts verified for this school year."
          : `${verified.length} of ${contacts.length} verified.`}
      </p>
    </div>
  );
});

export default EmergencyContactUpdateRow;
