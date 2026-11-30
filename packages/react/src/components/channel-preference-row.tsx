"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface PreferenceChannel {
  id: string;
  label: string;
  disabled?: boolean;
}
export interface ChannelPreferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label: string;
  description?: string;
  channels: PreferenceChannel[];
  value?: Record<string, boolean>;
  defaultValue?: Record<string, boolean>;
  onChannelChange?: (channelId: string, on: boolean, next: Record<string, boolean>) => void;
  /** Show channel names above each switch. Turn off under a shared header. */
  showChannelLabels?: boolean;
}

/** One row of a preferences matrix: what the alert is, then a switch per channel (email, push, SMS). Each switch is named by both. */
const ChannelPreferenceRow = React.forwardRef<HTMLDivElement, ChannelPreferenceRowProps>(
  ({ label, description, channels, value, defaultValue = {}, onChannelChange, showChannelLabels = true, className, ...props }, ref) => {
    const [inner, setInner] = React.useState<Record<string, boolean>>(defaultValue);
    const cur = value ?? inner;
    const flip = (c: PreferenceChannel) => {
      const next = { ...cur, [c.id]: !cur[c.id] };
      setInner(next);
      onChannelChange?.(c.id, next[c.id], next);
    };
    return (
      <div ref={ref} role="group" aria-label={label} className={cn("flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border py-3", className)} {...props}>
        <div className="min-w-0 flex-1 basis-48">
          <p className="text-sm font-medium">{label}</p>
          {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
        </div>
        <div className="flex gap-4">
          {channels.map((c) => {
            const on = !!cur[c.id];
            return (
              <div key={c.id} className="grid w-12 justify-items-center gap-1">
                {showChannelLabels ? <span aria-hidden className="text-[11px] text-muted-foreground">{c.label}</span> : null}
                <button type="button" role="switch" aria-checked={on} aria-label={`${label} by ${c.label}`} disabled={c.disabled} onClick={() => flip(c)}
                  className={cn("relative h-5 w-9 rounded-full border border-border transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40", on ? "bg-primary" : "bg-muted")}>
                  <span aria-hidden className={cn("absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all motion-reduce:transition-none", on ? "left-[18px]" : "left-0.5")} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);
ChannelPreferenceRow.displayName = "ChannelPreferenceRow";
export { ChannelPreferenceRow };
