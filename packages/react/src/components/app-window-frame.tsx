import * as React from "react";
import { cn } from "../lib/utils";

export interface AppWindowFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  /** Content at the right end of the title bar. */
  actions?: React.ReactNode;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  /** Dims the title bar like a window that lost focus. */
  inactive?: boolean;
}

/** Desktop window chrome: title bar with close, minimize and maximize dots, a centred title, and a content area. Buttons only render when their handler is set. */
const AppWindowFrame = React.forwardRef<HTMLDivElement, AppWindowFrameProps>(
  ({ title, actions, onClose, onMinimize, onMaximize, inactive = false, className, children, ...props }, ref) => {
    const dot = (label: string, fn: (() => void) | undefined, tone: string) => (
      <button type="button" aria-label={label} onClick={fn} disabled={!fn} className={cn("size-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", inactive || !fn ? "bg-muted-foreground/30" : tone)} />
    );
    return (
      <div ref={ref} data-inactive={inactive || undefined} className={cn("flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg", className)} {...props}>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-border bg-muted px-3 py-2">
          <div className="flex gap-2">{dot("Close window", onClose, "bg-destructive")}{dot("Minimize window", onMinimize, "bg-warning")}{dot("Maximize window", onMaximize, "bg-success")}</div>
          <h2 className={cn("truncate text-center text-xs font-medium", inactive && "text-muted-foreground")}>{title}</h2>
          <div className="flex justify-end">{actions}</div>
        </div>
        <div className="min-h-0 flex-1">{children}</div>
      </div>
    );
  }
);
AppWindowFrame.displayName = "AppWindowFrame";
export { AppWindowFrame };
