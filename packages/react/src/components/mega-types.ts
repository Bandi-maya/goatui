import type * as React from "react";

/** One link inside a mega menu panel. */
export interface MegaLink {
  id: string;
  label: string;
  description?: string;
  href?: string;
  icon?: React.ReactNode;
  /** Rich preview used by MegaMenuSpotlight. */
  preview?: React.ReactNode;
}

export interface MegaColumn {
  id: string;
  title: string;
  links: readonly MegaLink[];
}

/** A top-level trigger and the panel it opens. */
export interface MegaMenuEntry {
  id: string;
  label: string;
  columns: readonly MegaColumn[];
}
