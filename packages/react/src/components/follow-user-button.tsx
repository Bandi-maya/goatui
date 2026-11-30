"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface FollowUserButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> {
  /** Person being followed. */
  name: string;
  following: boolean;
  onFollowingChange: (next: boolean) => void;
}

/** Toggle to follow another person's view. Press again to stop. */
export const FollowUserButton = React.forwardRef<HTMLButtonElement, FollowUserButtonProps>(({ name, following, onFollowingChange, className, ...props }, ref) => (
  <button ref={ref} type="button" aria-pressed={following} onClick={() => onFollowingChange(!following)} className={cn("inline-flex h-8 appearance-none items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100", following ? "border-primary bg-primary/10 text-primary" : "border-border bg-transparent text-foreground hover:bg-muted", className)} {...props}>
    <span aria-hidden="true" className={cn("size-1.5 rounded-full", following ? "bg-primary" : "bg-muted-foreground")} />{following ? `Following ${name}` : `Follow ${name}`}
  </button>
));
FollowUserButton.displayName = "FollowUserButton";
