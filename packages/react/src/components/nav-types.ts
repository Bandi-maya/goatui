import type * as React from "react";

/** One entry in a navigation list. Shared by the sidebar, rail and navbar components. */
export interface NavItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Small count or tag shown at the end of the row. */
  badge?: React.ReactNode;
  /** Renders a real anchor when set. */
  href?: string;
  disabled?: boolean;
}
