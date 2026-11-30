import * as React from "react";
import { cn } from "../lib/utils";

export interface SnackbarItem {
  id: string;
  message: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export interface SnackbarStackProps extends React.HTMLAttributes<HTMLDivElement> {
  items: SnackbarItem[];
  onDismiss: (id: string) => void;
  /** Newest items shown at once. */
  max?: number;
  dismissLabel?: string;
  position?: "fixed" | "absolute";
}

/** Controlled stack of short messages at the bottom of the screen. Newest sits on the bottom. The parent owns the list and any timers. */
const SnackbarStack = React.forwardRef<HTMLDivElement, SnackbarStackProps>(
  ({ items, onDismiss, max = 3, dismissLabel = "Dismiss", position = "fixed", className, ...props }, ref) => {
    const shown = items.slice(-max);
    return (
      <div ref={ref} role="region" aria-label="Notifications" className={cn("pointer-events-none inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2 p-3", position, className)} {...props}>
        {shown.map((it, k) => (
          <div key={it.id} role="status" data-depth={shown.length - 1 - k} className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl bg-foreground px-4 py-3 text-sm text-background shadow-lg">
            <span className="min-w-0 flex-1">{it.message}</span>
            {it.actionLabel ? <button type="button" onClick={() => { it.onAction?.(); onDismiss(it.id); }} className="font-semibold underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{it.actionLabel}</button> : null}
            <button type="button" aria-label={dismissLabel} onClick={() => onDismiss(it.id)} className="leading-none opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button>
          </div>
        ))}
      </div>
    );
  }
);
SnackbarStack.displayName = "SnackbarStack";
export { SnackbarStack };
