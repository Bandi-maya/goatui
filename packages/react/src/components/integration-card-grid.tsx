"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface IntegrationCard {
  id: string;
  name: string;
  description?: string;
  logo?: React.ReactNode;
  category?: string;
  connected?: boolean;
  connectLabel?: string;
  onConnect?: (id: string) => void;
}

export interface IntegrationCardGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string;
  description?: string;
  integrations?: IntegrationCard[];
  columns?: 2 | 3 | 4;
}

/** Integration directory cards with connect buttons, companion to IntegrationGrid. */
export const IntegrationCardGrid = React.forwardRef<HTMLElement, IntegrationCardGridProps>(function IntegrationCardGrid(
  { className, title, description, integrations = [], columns = 3, ...props }, ref
) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {(title || description) && (
          <div className="mb-10 max-w-2xl">
            {title && <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>}
            {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
          </div>
        )}
        <ul className={cn("grid gap-4", cols)}>
          {integrations.map((it) => (
            <li key={it.id} className="flex flex-col rounded-xl border border-border bg-card p-5 text-card-foreground">
              <div className="flex items-center gap-3">
                {it.logo && <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted">{it.logo}</span>}
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-foreground">{it.name}</h3>
                  {it.category && <p className="text-xs text-muted-foreground">{it.category}</p>}
                </div>
              </div>
              {it.description && <p className="mt-3 grow text-sm leading-relaxed text-muted-foreground">{it.description}</p>}
              <button
                type="button"
                disabled={it.connected}
                onClick={() => it.onConnect?.(it.id)}
                className={cn(
                  "mt-4 self-start rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                  FOCUS_RING,
                  it.connected
                    ? "border-transparent bg-success/10 text-success"
                    : "border-border text-foreground hover:bg-muted"
                )}
              >
                {it.connected ? "Connected" : it.connectLabel ?? "Connect"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
