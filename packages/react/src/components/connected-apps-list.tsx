"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface ConnectedApp {
  id: string;
  name: string;
  monogram: string;
  tint?: string;
  scopes: string[];
  lastUsedLabel: string;
}

export interface ConnectedAppsListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  apps?: ConnectedApp[];
  onOpen?: (id: string) => void;
  onRevoke?: (id: string) => void;
}

const SPRING = { type: "spring" as const, stiffness: 380, damping: 30 };

const DEFAULT_APPS: ConnectedApp[] = [
  { id: "figma", name: "Figma", monogram: "Fi", tint: "hsl(221 83% 53%)", scopes: ["Read files", "Post comments"], lastUsedLabel: "Used 2h ago" },
  { id: "linear", name: "Linear", monogram: "Li", tint: "hsl(160 84% 39%)", scopes: ["Read issues"], lastUsedLabel: "Used yesterday" },
  { id: "analytics", name: "Acme Analytics", monogram: "Aa", tint: "hsl(38 92% 50%)", scopes: ["Read events", "Export reports"], lastUsedLabel: "Used 3 weeks ago" },
];

const ConnectedAppsList = React.forwardRef<HTMLDivElement, ConnectedAppsListProps>(
  ({ apps = DEFAULT_APPS, onOpen, onRevoke, className, ...props }, ref) => {
    const reduce = useReducedMotion();
    const [confirmingId, setConfirmingId] = React.useState<string | null>(null);
    const [revokedIds, setRevokedIds] = React.useState<ReadonlySet<string>>(new Set());

    return (
      <div ref={ref} className={cn("w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-sm", className)} {...props}>
        <p className="border-b border-border px-4 py-3 text-sm font-semibold tracking-tight">Connected apps</p>
        <ul className="divide-y divide-border">
          <AnimatePresence initial={false}>
            {apps.filter((a) => !revokedIds.has(a.id)).map((a) => (
              <motion.li
                key={a.id}
                layout={!reduce}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={reduce ? { duration: 0 } : SPRING}
                className="px-4 py-3"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[12px] font-bold text-card" style={{ backgroundColor: a.tint ?? "hsl(var(--goat-primary))" }}>
                    {a.monogram}
                  </span>
                  <div className="min-w-0 flex-1">
                    <button type="button" onClick={() => onOpen?.(a.id)} className="text-sm font-medium hover:underline">{a.name}</button>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {a.scopes.map((s) => (
                        <span key={s} className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">{s}</span>
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">{a.lastUsedLabel}</p>
                  </div>
                  {confirmingId === a.id ? (
                    <span className="flex shrink-0 items-center gap-1.5">
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          setRevokedIds((prev) => new Set(prev).add(a.id));
                          setConfirmingId(null);
                          onRevoke?.(a.id);
                        }}
                      >
                        Confirm
                      </Button>
                      <button type="button" onClick={() => setConfirmingId(null)} className="text-xs font-medium text-muted-foreground hover:text-foreground">Keep</button>
                    </span>
                  ) : (
                    <button type="button" onClick={() => setConfirmingId(a.id)} className="shrink-0 text-xs font-medium text-destructive hover:underline">
                      Revoke
                    </button>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {revokedIds.size === apps.length ? (
          <p className="px-4 py-6 text-center text-sm text-muted-foreground">No apps connected.</p>
        ) : null}
      </div>
    );
  }
);
ConnectedAppsList.displayName = "ConnectedAppsList";

export { ConnectedAppsList };
