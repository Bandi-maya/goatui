"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, focusRing, useControllable } from "../lib/np-utils";

export interface TributeValue {
  type: "none" | "honor" | "memory";
  name: string;
  message: string;
}

export interface TributeDedicationFieldProps extends Omit<React.HTMLAttributes<HTMLFieldSetElement>, "children" | "onChange" | "defaultValue"> {
  value?: TributeValue;
  defaultValue?: TributeValue;
  onValueChange?: (value: TributeValue) => void;
}

const NONE: TributeValue = { type: "none", name: "", message: "" };
const TYPES: { id: TributeValue["type"]; label: string }[] = [{ id: "none", label: "No dedication" }, { id: "honor", label: "In honor of" }, { id: "memory", label: "In memory of" }];

/** A dedication choice. The name and message fields appear when a dedication is chosen. */
const TributeDedicationField = React.forwardRef<HTMLFieldSetElement, TributeDedicationFieldProps>(({ value, defaultValue = NONE, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const input = cn("mt-1 block min-h-11 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm font-normal text-secondary-foreground", focusRing);
  return (
    <fieldset ref={ref} className={cn(cardShell, "max-w-[380px]", className)} {...props}>
      <legend className="px-1 text-sm font-bold">Dedicate this gift</legend>
      <div className="mt-1 space-y-1">
        {TYPES.map((t) => (
          <label key={t.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="radio" name="tribute-type" checked={v.type === t.id} onChange={() => setV({ ...v, type: t.id })} className={cn("size-4 accent-primary", focusRing)} />{t.label}</label>
        ))}
      </div>
      {v.type !== "none" ? (
        <>
          <label className="mt-2 block text-sm font-bold">Name<input type="text" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} className={input} /></label>
          <label className="mt-2 block text-sm font-bold">Message (optional)<textarea rows={2} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} className={input} /></label>
        </>
      ) : null}
    </fieldset>
  );
});
TributeDedicationField.displayName = "TributeDedicationField";

export { TributeDedicationField };
