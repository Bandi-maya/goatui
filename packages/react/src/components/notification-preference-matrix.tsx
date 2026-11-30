"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PreferenceTopic {
  id: string;
  label: string;
  channels: { push: boolean; email: boolean; inApp: boolean; digest: boolean };
}

export type PreferenceChannelKey = "push" | "email" | "inApp" | "digest";

export interface NotificationPreferenceMatrixProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  topics?: PreferenceTopic[];
  onChange?: (topicId: string, channel: PreferenceChannelKey, on: boolean) => void;
}

const CHANNELS: { key: PreferenceChannelKey; label: string }[] = [
  { key: "push", label: "Push" },
  { key: "email", label: "Email" },
  { key: "inApp", label: "In-app" },
  { key: "digest", label: "Digest" },
];

const DEFAULT_TOPICS: PreferenceTopic[] = [
  { id: "mentions", label: "Mentions", channels: { push: true, email: true, inApp: true, digest: false } },
  { id: "comments", label: "Comments", channels: { push: false, email: true, inApp: true, digest: true } },
  { id: "invites", label: "Invites", channels: { push: true, email: true, inApp: true, digest: false } },
  { id: "product", label: "Product news", channels: { push: false, email: false, inApp: true, digest: true } },
];

const NotificationPreferenceMatrix = React.forwardRef<HTMLDivElement, NotificationPreferenceMatrixProps>(
  ({ topics = DEFAULT_TOPICS, onChange, className, ...props }, ref) => {
    const [state, setState] = React.useState<Record<string, PreferenceTopic["channels"]>>(
      () => Object.fromEntries(topics.map((t) => [t.id, { ...t.channels }]))
    );

    const setCell = (topicId: string, channel: PreferenceChannelKey, on: boolean) => {
      setState((prev) => ({ ...prev, [topicId]: { ...prev[topicId], [channel]: on } }));
      onChange?.(topicId, channel, on);
    };

    const toggleColumn = (channel: PreferenceChannelKey) => {
      const allOn = topics.every((t) => state[t.id]?.[channel]);
      const next = !allOn;
      const updated: typeof state = {};
      for (const t of topics) {
        updated[t.id] = { ...state[t.id], [channel]: next };
        onChange?.(t.id, channel, next);
      }
      setState(updated);
    };

    const cell = (topicId: string, channel: PreferenceChannelKey, on: boolean, label: string) => (
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`${label} via ${channel}`}
        onClick={() => setCell(topicId, channel, !on)}
        className={cn("relative h-5 w-9 rounded-full transition-colors", on ? "bg-primary" : "bg-muted")}
      >
        <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-card shadow transition-all", on ? "left-[18px]" : "left-0.5")} />
      </button>
    );

    return (
      <div ref={ref} className={cn("w-full max-w-lg overflow-x-auto rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Topic</th>
              {CHANNELS.map((c) => (
                <th key={c.key} scope="col" className="px-2 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => toggleColumn(c.key)}
                    title={`Toggle all ${c.label}`}
                    className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground hover:text-foreground"
                  >
                    {c.label}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {topics.map((t) => (
              <tr key={t.id}>
                <th scope="row" className="px-4 py-2.5 text-left font-medium">{t.label}</th>
                {CHANNELS.map((c) => (
                  <td key={c.key} className="px-2 py-2.5 text-center">
                    {cell(t.id, c.key, state[t.id]?.[c.key] ?? false, t.label)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);
NotificationPreferenceMatrix.displayName = "NotificationPreferenceMatrix";

export { NotificationPreferenceMatrix };
