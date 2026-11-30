"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ActionSheetAction {
  id: string;
  label: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface MobileActionSheetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  message?: string;
  actions: ActionSheetAction[];
  cancelLabel?: string;
  position?: "fixed" | "absolute";
}

/** iOS-style action sheet: a group of actions and a separate Cancel. Choosing an action closes the sheet. */
const MobileActionSheet = React.forwardRef<HTMLDivElement, MobileActionSheetProps>(
  ({ open, onOpenChange, title, message, actions, cancelLabel = "Cancel", position = "fixed", className, ...props }, ref) => {
    const panel = React.useRef<HTMLDivElement | null>(null);
    const titleId = React.useId();
    React.useImperativeHandle(ref, () => panel.current as HTMLDivElement);
    React.useEffect(() => {
      if (!open) return;
      const prev = document.activeElement as HTMLElement | null;
      panel.current?.querySelector<HTMLButtonElement>("button:not(:disabled)")?.focus();
      return () => prev?.focus?.();
    }, [open]);
    if (!open) return null;
    const row = "w-full px-4 py-3.5 text-center text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:opacity-50";
    return (
      <div className={cn(position, "inset-0 z-50 flex items-end justify-center p-3")}>
        <div aria-hidden className="absolute inset-0 bg-foreground/40" data-backdrop onClick={() => onOpenChange(false)} />
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          onKeyDown={(e) => { if (e.key === "Escape") onOpenChange(false); }}
          className={cn("relative grid w-full max-w-md gap-2", className)}
          {...props}
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
            {title || message ? (
              <div className="border-b border-border px-4 py-3 text-center">
                {title ? <h2 id={titleId} className="text-sm font-semibold">{title}</h2> : null}
                {message ? <p className="text-xs text-muted-foreground">{message}</p> : null}
              </div>
            ) : null}
            {actions.map((a) => (
              <button
                key={a.id}
                type="button"
                disabled={a.disabled}
                data-destructive={a.destructive || undefined}
                className={cn(row, "border-b border-border last:border-b-0", a.destructive ? "text-destructive" : "text-primary")}
                onClick={() => { a.onSelect?.(); onOpenChange(false); }}
              >
                {a.label}
              </button>
            ))}
          </div>
          <button type="button" className={cn(row, "rounded-2xl border border-border bg-card font-semibold text-card-foreground")} onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </button>
        </div>
      </div>
    );
  }
);
MobileActionSheet.displayName = "MobileActionSheet";
export { MobileActionSheet };
