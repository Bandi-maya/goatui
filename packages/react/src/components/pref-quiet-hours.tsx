import * as React from "react";
import { cn } from "../lib/utils";
import { prefIsQuietNow, prefQuietLabel } from "./pref-utils";

export interface PrefQuietHoursValue { enabled: boolean; start: string; end: string }
export interface PrefQuietHoursProps extends Omit<React.HTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  value: PrefQuietHoursValue;
  onChange: (value: PrefQuietHoursValue) => void;
  /** Clock for the "quiet now" note. Defaults to the current time. */
  now?: Date;
}

/** Quiet hours: a switch and two time inputs. Times are 24-hour HH:MM. Ranges may cross midnight. */
const PrefQuietHours = React.forwardRef<HTMLFieldSetElement, PrefQuietHoursProps>(({ value, onChange, now, className, ...props }, ref) => {
  const uid = React.useId();
  const t = "min-h-9 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
  const same = value.start === value.end;
  return (
    <fieldset ref={ref} className={cn("m-0 grid min-w-0 gap-3 border-0 p-0", className)} {...props}>
      <legend className="sr-only">Quiet hours</legend>
      <label className="flex cursor-pointer items-center justify-between gap-3 text-sm font-medium">
        Pause notifications on a schedule
        <input type="checkbox" role="switch" checked={value.enabled} onChange={(e) => onChange({ ...value, enabled: e.target.checked })} className="size-5 cursor-pointer" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <label htmlFor={`${uid}-s`} className="text-sm">From</label>
        <input id={`${uid}-s`} type="time" disabled={!value.enabled} value={value.start} onChange={(e) => onChange({ ...value, start: e.target.value })} className={t} />
        <label htmlFor={`${uid}-e`} className="text-sm">To</label>
        <input id={`${uid}-e`} type="time" disabled={!value.enabled} value={value.end} onChange={(e) => onChange({ ...value, end: e.target.value })} className={t} />
      </div>
      {value.enabled && (
        <p role="status" className="text-xs text-muted-foreground">
          {same ? "Start and end are the same, so nothing is paused." : `Quiet ${prefQuietLabel(value.start, value.end)}.${prefIsQuietNow(value.start, value.end, now) ? " Quiet now." : ""}`}
        </p>
      )}
    </fieldset>
  );
});
PrefQuietHours.displayName = "PrefQuietHours";
export { PrefQuietHours };
