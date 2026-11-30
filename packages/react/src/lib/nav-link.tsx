import * as React from "react";
import type { NavItem } from "../components/nav-types";

export interface NavLinkProps {
  item: NavItem;
  active?: boolean;
  className?: string;
  onSelect?: (id: string) => void;
  children?: React.ReactNode;
}

/** Anchor when the item has an href, otherwise a button. Internal helper for navigation components. */
export const NavLink = React.forwardRef<HTMLElement, NavLinkProps>(({ item, active, className, onSelect, children }, ref) =>
  item.href ? (
    <a ref={ref as React.Ref<HTMLAnchorElement>} href={item.href} aria-current={active ? "page" : undefined} className={className} onClick={() => onSelect?.(item.id)}>
      {children ?? item.label}
    </a>
  ) : (
    <button ref={ref as React.Ref<HTMLButtonElement>} type="button" disabled={item.disabled} aria-current={active ? "page" : undefined} className={className} onClick={() => onSelect?.(item.id)}>
      {children ?? item.label}
    </button>
  )
);
NavLink.displayName = "NavLink";
