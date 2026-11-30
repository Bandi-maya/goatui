import * as React from "react";
import { cn } from "../lib/utils";

export interface StatusItem {
  id: string;
  label: React.ReactNode;
  /** Makes the item a button. */
  onClick?: () => void;
  tone?: "default" | "success" | "warning" | "destructive";
  title?: string;
}

export interface AppStatusBarProps extends React.HTMLAttributes<HTMLDivElement> {
  start?: StatusItem[];
  end?: StatusItem[];
}

const toneClass = { default: "", success: "text-success", warning: "text-warning", destructive: "text-destructive" } as const;

/** Thin bar at the bottom of an app window. Items on the left and right; items with onClick are buttons. */
const AppStatusBar = React.forwardRef<HTMLDivElement, AppStatusBarProps>(({ start = [], end = [], className, ...props }, ref) => {
  const render = (it: StatusItem) => {
    const cls = cn("rounded px-1.5 py-0.5", toneClass[it.tone ?? "default"], it.onClick && "hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring");
    return it.onClick
      ? <button key={it.id} type="button" title={it.title} onClick={it.onClick} className={cls}>{it.label}</button>
      : <span key={it.id} title={it.title} className={cls}>{it.label}</span>;
  };
  return (
    <div ref={ref} role="status" className={cn("flex items-center justify-between gap-3 border-t border-border bg-muted px-2 py-1 text-xs text-muted-foreground", className)} {...props}>
      <div className="flex min-w-0 items-center gap-1">{start.map(render)}</div>
      <div className="flex items-center gap-1">{end.map(render)}</div>
    </div>
  );
});
AppStatusBar.displayName = "AppStatusBar";
export { AppStatusBar };
