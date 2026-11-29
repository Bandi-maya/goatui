"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar03Icon } from "@hugeicons/core-free-icons";

const DAY_WORDS: [RegExp, number][] = [
  [/\b(sunday|sun)\b/, 0], [/\b(monday|mon)\b/, 1], [/\b(tuesday|tues|tue)\b/, 2],
  [/\b(wednesday|wed)\b/, 3], [/\b(thursday|thurs|thur|thu)\b/, 4], [/\b(friday|fri)\b/, 5], [/\b(saturday|sat)\b/, 6],
];

type Parsed = { date: Date; hasTime: boolean };

function parse(input: string, now: Date): Parsed | null {
  const s = input.toLowerCase().trim();
  if (!s) return null;
  const d = new Date(now);
  d.setSeconds(0, 0);
  let hasTime = false;
  let touched = false;

  const inMatch = s.match(/\bin\s+(\d+)\s*(day|days|week|weeks)\b/);
  if (inMatch) { d.setDate(d.getDate() + parseInt(inMatch[1], 10) * (inMatch[2].startsWith("week") ? 7 : 1)); touched = true; }
  if (/\btoday\b/.test(s)) touched = true;
  if (/\btonight\b/.test(s)) { touched = true; d.setHours(20, 0, 0, 0); hasTime = true; }
  if (/\btomorrow\b/.test(s)) { d.setDate(d.getDate() + 1); touched = true; }
  if (/\bnext week\b/.test(s)) { d.setDate(d.getDate() + 7); touched = true; }

  for (const [re, day] of DAY_WORDS) {
    if (re.test(s)) {
      let delta = (day - d.getDay() + 7) % 7;
      if (delta === 0) delta = 7;
      if (/\bnext\b/.test(s)) delta += 7;
      d.setDate(d.getDate() + delta);
      touched = true;
      break;
    }
  }

  const t = s.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/) || s.match(/\b(\d{1,2}):(\d{2})\b/);
  if (t) {
    let h = parseInt(t[1], 10);
    const minutes = t[2] ? parseInt(t[2], 10) : 0;
    const mer = t[3];
    if (mer === "pm" && h < 12) h += 12;
    if (mer === "am" && h === 12) h = 0;
    if (h <= 23 && minutes <= 59) { d.setHours(h, minutes, 0, 0); hasTime = true; }
  } else {
    const named: [RegExp, number][] = [[/\bnoon\b/, 12], [/\bmidnight\b/, 0], [/\bmorning\b/, 9], [/\bafternoon\b/, 15], [/\bevening\b/, 18]];
    for (const [re, h] of named) if (re.test(s)) { d.setHours(h, 0, 0, 0); hasTime = true; break; }
  }

  if (!touched && !hasTime) return null;
  if (!hasTime) d.setHours(9, 0, 0, 0);
  return { date: d, hasTime };
}

function rel(from: Date, to: Date) {
  const days = Math.round((to.getTime() - from.getTime()) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  if (days < 7) return `in ${days} days`;
  const w = Math.round(days / 7);
  return w === 1 ? "in 1 week" : `in ${w} weeks`;
}

export default function InputNaturalDate() {
  const [q, setQ] = React.useState("next friday 5pm");
  const [now] = React.useState(() => new Date());
  const parsed = React.useMemo(() => parse(q, now), [q, now]);

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-[10px] border border-border bg-card p-4 @xl:p-6">
          <label htmlFor="nld-q" className="text-sm font-medium break-words">When should we meet?</label>
          <div className="relative mt-2">
            <HugeiconsIcon icon={Calendar03Icon} size={18} strokeWidth={2} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              id="nld-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try: tomorrow 4pm, in 3 days, next monday…"
              autoComplete="off"
              className="min-h-11 w-full rounded-lg border border-input bg-background pr-3 pl-10 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div aria-live="polite" className="mt-3">
            {parsed ? (
              <div key={parsed.date.toISOString()} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-secondary px-3 py-2.5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-200">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {parsed.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    {parsed.hasTime && <> · {parsed.date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}</>}
                  </p>
                  <p className="text-xs text-muted-foreground">{rel(now, parsed.date)}</p>
                </div>
                <span className="shrink-0 rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">Set</span>
              </div>
            ) : (
              <p className="rounded-lg border border-dashed border-border px-3 py-2.5 text-xs text-muted-foreground break-words">
                {q ? "Not quite — try “fri 5pm”, “tomorrow morning”, “in 2 weeks”." : "Type a date in plain words."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
