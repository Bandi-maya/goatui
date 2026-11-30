"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EmptyStateWorker as EmptyState, type EmptyStatePropsWorker as EmptyStateProps } from "./empty-state-worker";
import { SearchIcon } from "../lib/select-shared";

/** Migration of gallery EmptyV12 (Alerts): no search results. */
export const SearchEmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(function SearchEmptyState(
  { title = "No results found", message = "Try adjusting your search or filters.", className, ...props }, ref
) {
  return (
    <EmptyState
      ref={ref}
      icon={<SearchIcon className="size-8" />}
      title={title}
      message={message}
      className={className}
      {...props}
    />
  );
});
