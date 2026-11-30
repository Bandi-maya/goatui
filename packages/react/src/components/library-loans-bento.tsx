"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { BENTO_TILE, BentoBookIcon } from "./bento-shared";

export interface Loan {
  title: string;
  author: string;
  days: number;
  renewals: number;
}

export interface LibraryLoansBentoProps extends React.ComponentPropsWithoutRef<"section"> {
  headerIcon?: React.ReactNode;
  libraryLabel?: string;
  /** Controlled loans list. */
  loans?: Loan[];
  defaultLoans?: Loan[];
  onLoansChange?: (loans: Loan[]) => void;
  /** Days added per renewal. Default 14. */
  renewalDays?: number;
  /** "Due soon" threshold in days. Default 3. */
  dueSoonDays?: number;
  listTitle?: string;
  renewLabel?: string;
  finesTitle?: string;
  finesAmount?: string;
  finesText?: string;
  holdTitle?: string;
  holdBook?: string;
  holdDetail?: string;
}

/** Library loans bento: borrowed books with due dates and per-book renew. */
const LibraryLoansBento = React.forwardRef<HTMLElement, LibraryLoansBentoProps>(
  (
    {
      headerIcon = <BentoBookIcon size={18} />,
      libraryLabel = "City Central Library · card 88412",
      loans,
      defaultLoans = [
        { title: "The Name of the Rose", author: "Umberto Eco", days: 2, renewals: 0 },
        { title: "Annihilation", author: "Jeff Vandermeer", days: 6, renewals: 1 },
        { title: "The Rings of Saturn", author: "W.G. Sebald", days: 13, renewals: 0 },
      ],
      onLoansChange,
      renewalDays = 14,
      dueSoonDays = 3,
      listTitle = "Current loans",
      renewLabel = "Renew",
      finesTitle = "Fines",
      finesAmount = "₹0",
      finesText = "Nothing owed. Keep it that way.",
      holdTitle = "On hold",
      holdBook = "Pilgrim at Tinker Creek",
      holdDetail = "2nd in queue · usually a week",
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = loans !== undefined;
    const [internal, setInternal] = React.useState(defaultLoans);
    const current = isControlled ? (loans as Loan[]) : internal;
    const set = (v: Loan[]) => {
      if (!isControlled) setInternal(v);
      onLoansChange?.(v);
    };
    const renew = (idx: number) =>
      set(current.map((l, i) => (i === idx ? { ...l, days: l.days + renewalDays, renewals: l.renewals + 1 } : l)));
    const dueSoon = current.filter((l) => l.days <= dueSoonDays).length;
    return (
      <section ref={ref} className={cn("grid w-full max-w-2xl select-none grid-cols-1 gap-3 sm:grid-cols-2", className)} aria-label="Library loans" {...props}>
        <div className={cn(BENTO_TILE, "flex min-w-0 items-center justify-between gap-3 p-4 sm:col-span-2")}>
          <div className="flex min-w-0 items-center gap-3">
            {headerIcon && <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{headerIcon}</span>}
            <span className="min-w-0">
              <span className="block text-sm font-bold text-foreground">{current.length} books out</span>
              <span className="block truncate text-[11px] text-muted-foreground">{libraryLabel}</span>
            </span>
          </div>
          {dueSoon > 0 && (
            <span className="shrink-0 rounded-full bg-destructive/10 px-2.5 py-1 text-[10px] font-bold text-destructive">{dueSoon} due soon</span>
          )}
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4 sm:col-span-2")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{listTitle}</span>
          <ol className="mt-2 flex flex-col divide-y divide-border">
            {current.map((l, i) => (
              <li key={l.title} className="flex items-center gap-3 py-2.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-foreground">{l.title}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">
                    {l.author}
                    {l.renewals > 0 ? ` · renewed ${l.renewals}x` : ""}
                  </span>
                </span>
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums", l.days <= dueSoonDays ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>
                  {l.days}d left
                </span>
                <button
                  type="button"
                  onClick={() => renew(i)}
                  className="shrink-0 rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  {renewLabel}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{finesTitle}</span>
          <p className="mt-1.5 text-lg font-bold tabular-nums text-foreground">{finesAmount}</p>
          <p className="text-[11px] text-muted-foreground">{finesText}</p>
        </div>
        <div className={cn(BENTO_TILE, "min-w-0 p-4")}>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{holdTitle}</span>
          <p className="mt-1.5 text-xs font-semibold text-foreground">{holdBook}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{holdDetail}</p>
        </div>
      </section>
    );
  }
);
LibraryLoansBento.displayName = "LibraryLoansBento";

export { LibraryLoansBento };
