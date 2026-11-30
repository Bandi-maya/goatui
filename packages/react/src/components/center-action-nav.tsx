import * as React from "react";
import { cn } from "../lib/utils";

export interface CenterNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface CenterActionNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Items split around the centre button: the first half goes left, the rest right. */
  items: CenterNavItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  actionIcon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

/** Bottom navigation with a raised round action button in the middle. */
const CenterActionNav = React.forwardRef<HTMLElement, CenterActionNavProps>(
  ({ items, value, defaultValue, onValueChange, actionIcon = "+", actionLabel = "Create", onAction, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? items[0]?.id);
    const current = value ?? inner;
    const half = Math.ceil(items.length / 2);
    const tab = (it: CenterNavItem) => (
      <button key={it.id} type="button" aria-current={it.id === current ? "page" : undefined} onClick={() => { setInner(it.id); onValueChange?.(it.id); }}
        className={cn("flex flex-1 flex-col items-center gap-0.5 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", it.id === current ? "font-medium text-primary" : "text-muted-foreground")}>
        <span aria-hidden className="text-lg leading-none">{it.icon}</span>
        {it.label}
      </button>
    );
    return (
      <nav ref={ref} aria-label="Primary" className={cn("relative flex items-end border-t border-border bg-card px-2 text-card-foreground", className)} {...props}>
        {items.slice(0, half).map(tab)}
        <div className="flex w-16 justify-center">
          <button type="button" aria-label={actionLabel} onClick={onAction} className="-mt-5 mb-2 grid size-14 place-items-center rounded-full bg-primary text-2xl text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <span aria-hidden>{actionIcon}</span>
          </button>
        </div>
        {items.slice(half).map(tab)}
      </nav>
    );
  }
);
CenterActionNav.displayName = "CenterActionNav";
export { CenterActionNav };
