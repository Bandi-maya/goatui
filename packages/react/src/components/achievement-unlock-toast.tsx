"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RARITY, focusRing, type Rarity } from "../lib/game-utils";

export interface AchievementUnlockToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  title: string;
  description?: string;
  rarity?: Rarity;
  icon?: React.ReactNode;
  /** Milliseconds before it closes itself. 0 keeps it open. */
  duration?: number;
  onDismiss?: () => void;
}

/** An achievement toast. It announces politely, closes itself after the duration and can be dismissed. */
const AchievementUnlockToast = React.forwardRef<HTMLDivElement, AchievementUnlockToastProps>(({ title, description, rarity = "common", icon, duration = 6000, onDismiss, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(true);
  const cb = React.useRef(onDismiss);
  cb.current = onDismiss;
  const close = React.useCallback(() => { setOpen(false); cb.current?.(); }, []);
  React.useEffect(() => {
    if (!duration) return;
    const t = setTimeout(close, duration);
    return () => clearTimeout(t);
  }, [duration, close]);
  if (!open) return null;
  const r = RARITY[rarity];
  return (
    <div ref={ref} role="status" className={cn("flex w-full max-w-[360px] items-center gap-3 rounded-2xl border-2 bg-card p-3 text-card-foreground shadow-md animate-in fade-in slide-in-from-bottom-2 motion-reduce:animate-none", r.border, className)} {...props}>
      <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-xl">{icon ?? "★"}</span>
      <div className="min-w-0 flex-1"><span className={cn("text-[11px] font-bold uppercase", r.text)}>Achievement unlocked · {r.label}</span><strong className="block truncate text-sm">{title}</strong>{description ? <span className="text-xs text-muted-foreground">{description}</span> : null}</div>
      <button type="button" aria-label="Dismiss achievement" onClick={close} className={cn("grid size-11 place-items-center rounded-full text-muted-foreground", focusRing)}>×</button>
    </div>
  );
});
AchievementUnlockToast.displayName = "AchievementUnlockToast";

export { AchievementUnlockToast };
