"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface TravellerDetails {
  fullName: string;
  dob: string;
  passportNumber: string;
  passportExpiry: string;
}

export interface TravellerDetailsRowProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "title" | "onChange"> {
  /** 1-based traveller number, e.g. 1 for "Traveller 1". */
  index: number;
  /** e.g. "Adult". */
  kindLabel?: string;
  value?: TravellerDetails;
  onChange?: (value: TravellerDetails) => void;
  showPassport?: boolean;
}

const inputCls = cn(
  "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground",
  FOCUS_RING
);

/** One traveller's details row: name, date of birth and optional passport fields. */
export const TravellerDetailsRow = React.forwardRef<HTMLFieldSetElement, TravellerDetailsRowProps>(function TravellerDetailsRow(
  { className, index, kindLabel = "Adult", value, onChange, showPassport = true, ...props }, ref
) {
  const [inner, setInner] = React.useState<TravellerDetails>({ fullName: "", dob: "", passportNumber: "", passportExpiry: "" });
  const v = value ?? inner;
  const set = (patch: Partial<TravellerDetails>) => {
    const next = { ...v, ...patch };
    if (!value) setInner(next);
    onChange?.(next);
  };
  const idp = `traveller-${index}`;

  return (
    <fieldset ref={ref} className={cn("w-full max-w-2xl rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <legend className="flex items-center gap-2 px-1 text-sm font-semibold text-foreground">
        <InitialsAvatar name={v.fullName || `${index}`} size={24} />
        Traveller {index}
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{kindLabel}</span>
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${idp}-name`} className="block text-xs font-medium text-foreground">Full name (as on passport)</label>
          <input id={`${idp}-name`} value={v.fullName} onChange={(e) => set({ fullName: e.target.value })} className={inputCls} autoComplete="name" />
        </div>
        <div>
          <label htmlFor={`${idp}-dob`} className="block text-xs font-medium text-foreground">Date of birth</label>
          <input id={`${idp}-dob`} type="date" value={v.dob} onChange={(e) => set({ dob: e.target.value })} className={cn(inputCls, "tabular-nums")} />
        </div>
        {showPassport && (
          <>
            <div>
              <label htmlFor={`${idp}-passport`} className="block text-xs font-medium text-foreground">Passport number</label>
              <input id={`${idp}-passport`} value={v.passportNumber} onChange={(e) => set({ passportNumber: e.target.value })} className={cn(inputCls, "tabular-nums")} />
            </div>
            <div>
              <label htmlFor={`${idp}-expiry`} className="block text-xs font-medium text-foreground">Passport expiry</label>
              <input id={`${idp}-expiry`} type="date" value={v.passportExpiry} onChange={(e) => set({ passportExpiry: e.target.value })} className={cn(inputCls, "tabular-nums")} />
            </div>
          </>
        )}
      </div>
    </fieldset>
  );
});
