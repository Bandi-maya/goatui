"use client";

import * as React from "react";
import { SortableList, type SortableListProps } from "./sortable-list";

export type SortableGridProps = Omit<SortableListProps, "layout">;

/** SortableList laid out as a grid. Dragging picks the nearest cell. Keyboard: left and right move one place, up and down move one row. */
export function SortableGrid(props: SortableGridProps) {
  return <SortableList {...props} layout="grid" />;
}
