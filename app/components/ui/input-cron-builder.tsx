"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";

const FREQS = ["daily", "weekly", "monthly"] as const;
const WDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function InputCronBuilder() {
  const [freq, setFreq] = React.useState<(typeof FREQS)[number]>("weekly");
  const [days, setDays] = React.useState<number[]>([0, 4]);
  const [monthDay, setMonthDay] = React.useState(1);
  const [time, setTime] = React.useState("09:00");
  const [copied, setCopied] = React.useState(false);

  const [hh, mm] = time.split(":").map((x) => parseInt(x || "0", 10));
  const cron = React.useMemo(() => {
    if (freq === "daily") return `${mm} ${hh} * * *`;
    if (freq === "weekly") return `${mm} ${hh} * * ${days.map((d) => (d + 1) % 7).sort().join(",") || "*"}`;
    return `${mm} ${hh} ${monthDay} * *`;
  }, [freq, days, monthDay, hh, mm]);

  const timeLabel = new Date(2000, 0, 1, hh, mm).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const sentence =
    freq === "daily"
      ? `Every day at ${timeLabel}`
      : freq === "weekly"
        ? days.length
          ? `Every ${days.map((d) => WDAYS[d]).join(" and ")} at ${timeLabel}`
          : "Pick at least one weekday"
        : `On day ${monthDay} of every month at ${timeLabel}`;

  const toggleDay = (i: number) => setDays((p) => (p.includes(i) ? p.filter((d) => d !== i) : [...p, i].sort()));

  const copy = async () => {
    try { await navigator.clipboard.writeText(cron); } catch { /* clipboard unavailable */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <p className="text-sm font-medium break-words">Schedule a report</p>
          <div role="radiogroup" aria-label="Frequency" className="mt-3 flex overflow-hidden rounded-lg border border-border">
            {FREQS.map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={freq === f}
                onClick={() => setFreq(f)}
                className={`flex min-h-11 flex-1 items-center justify-center px-2 text-sm font-medium capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${freq === f ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary"}`}
              >
                {f}
              </button>
            ))}
          </div>
          {freq === "weekly" && (
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Weekdays">
              {WDAYS.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={days.includes(i)}
                  onClick={() => toggleDay(i)}
                  className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border text-xs font-semibold outline-none transition-all duration-150 focus-visible:ring-2 focus-visible:ring-ring active:scale-95 ${days.includes(i) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:bg-secondary"}`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {freq === "monthly" && (
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                Day
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={monthDay}
                  onChange={(e) => setMonthDay(Math.max(1, Math.min(31, parseInt(e.target.value || "1", 10))))}
                  className="min-h-11 w-20 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </label>
            )}
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              At
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value || "09:00")}
                className="min-h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          </div>
          <p className="mt-4 text-sm break-words" aria-live="polite">{sentence}</p>
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2">
            <code className="min-w-0 flex-1 truncate font-mono text-xs">{cron}</code>
            <button
              type="button"
              onClick={copy}
              aria-label={copied ? "Copied" : "Copy cron expression"}
              className="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg outline-none transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
            >
              <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={16} strokeWidth={2} aria-hidden className={copied ? "text-emerald-500" : "text-muted-foreground"} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
