"use client";

import * as React from "react";
import { Button, type ButtonProps } from "./button";

export interface FollowButtonProps extends Omit<ButtonProps, "onClick" | "children" | "variant" | "loading"> {
  following?: boolean;
  defaultFollowing?: boolean;
  /** Called with the next state. Return a promise to show a loading state; if it rejects the state is not changed. */
  onFollowChange?: (following: boolean) => void | Promise<void>;
  followLabel?: string;
  followingLabel?: string;
  /** Name used in the accessible label, e.g. "Follow Asha Rao". */
  name?: string;
}

/** Follow / Following toggle with optimistic-free async handling and aria-pressed. */
const FollowButton = React.forwardRef<HTMLButtonElement, FollowButtonProps>(
  ({ following, defaultFollowing = false, onFollowChange, followLabel = "Follow", followingLabel = "Following", name, size = "sm", ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultFollowing);
    const [busy, setBusy] = React.useState(false);
    const on = following ?? inner;
    return (
      <Button
        ref={ref}
        size={size}
        variant={on ? "outline" : "default"}
        loading={busy}
        aria-pressed={on}
        aria-label={name ? `${on ? followingLabel : followLabel} ${name}` : undefined}
        onClick={async () => {
          const next = !on;
          setBusy(true);
          try {
            await onFollowChange?.(next);
            if (following === undefined) setInner(next);
          } catch {
            /* keep the previous state */
          } finally {
            setBusy(false);
          }
        }}
        {...props}
      >
        {on ? followingLabel : followLabel}
      </Button>
    );
  }
);
FollowButton.displayName = "FollowButton";

export { FollowButton };
