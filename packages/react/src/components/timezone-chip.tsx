import * as React from "react";
import { cn } from "../lib/utils";

export interface TimezoneChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** IANA name, for example Asia/Kolkata. */
  timeZone: string;
  /** Moment used for the offset and local time. Not read from the clock, so pass one. */
  at: Date | number;
  /** Also show the local time. */
  showTime?: boolean;
  locale?: string;
}

function parts(tz: string, at: Date | number, locale: string) {
  try {
    const abbr = new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: "short" }).formatToParts(at).find((p) => p.type === "timeZoneName")?.value;
    const off = new Intl.DateTimeFormat(locale, { timeZone: tz, timeZoneName: "longOffset" }).formatToParts(at).find((p) => p.type === "timeZoneName")?.value ?? "";
    const time = new Intl.DateTimeFormat(locale, { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(at);
    return { abbr: tz.includes("/") ? tz.split("/").pop()!.replace(/_/g, " ") : abbr ?? tz, off: off.replace("GMT", "UTC").replace(/^UTC$/, "UTC+0"), time };
  } catch {
    return null;
  }
}

/** Small chip with the city from the zone name, its UTC offset and optionally the local time. An unknown zone shows its name as given. */
const TimezoneChip = React.forwardRef<HTMLSpanElement, TimezoneChipProps>(
  ({ timeZone, at, showTime = false, locale = "en-US", className, ...props }, ref) => {
    const p = parts(timeZone, at, locale);
    return (
      <span ref={ref} title={timeZone} className={cn("inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs text-foreground", className)} {...props}>
        <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        {p ? (<><span className="font-medium">{p.abbr}</span><span className="text-muted-foreground">{p.off}</span>{showTime ? <span>{p.time}</span> : null}</>) : <span>{timeZone}</span>}
      </span>
    );
  }
);
TimezoneChip.displayName = "TimezoneChip";
export { TimezoneChip };
