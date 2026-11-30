import type * as React from "react";

/** One launcher in a dock. */
export interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: React.ReactNode;
  disabled?: boolean;
}
