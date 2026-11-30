"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface DeviceSession {
  id: string;
  device: string;
  place: string;
  lastActive: string;
  current?: boolean;
}

export interface DeviceSessionListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  sessions?: DeviceSession[];
  title?: string;
  onChange?: (sessions: DeviceSession[]) => void;
}

const DEFAULT_SESSIONS: DeviceSession[] = [
  { id: "s1", device: "iPhone 17 · Hyderabad", place: "Hyderabad, IN", lastActive: "now", current: true },
  { id: "s2", device: "MacBook Pro", place: "Hyderabad, IN", lastActive: "2h ago" },
  { id: "s3", device: "Chrome on Windows", place: "Pune, IN", lastActive: "4d ago" },
];

const DeviceSessionList = React.forwardRef<HTMLDivElement, DeviceSessionListProps>(
  ({ className, sessions: sessionsProp, title = "Sessions", onChange, ...props }, ref) => {
    const [inner, setInner] = React.useState<DeviceSession[]>(DEFAULT_SESSIONS);
    const sessions = sessionsProp ?? inner;

    const revoke = (id: string) => {
      const next = sessions.filter((s) => s.id !== id);
      if (sessionsProp === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
        <ul className="divide-y divide-dashed divide-border">
          {sessions.map((s) => (
            <li key={s.id} className="flex min-h-11 items-center gap-2 py-2">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{s.device}</p>
                <p className="text-[11px] text-muted-foreground">
                  {s.place} · {s.lastActive}
                </p>
              </div>
              {s.current ? (
                <span className="rounded bg-success/10 px-1.5 py-0.5 text-xs text-success">This device</span>
              ) : (
                <button
                  type="button"
                  onClick={() => revoke(s.id)}
                  className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:bg-destructive/10 hover:text-destructive"
                >
                  <XIcon className="h-3.5 w-3.5" />
                  Revoke
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
DeviceSessionList.displayName = "DeviceSessionList";

export { DeviceSessionList };
