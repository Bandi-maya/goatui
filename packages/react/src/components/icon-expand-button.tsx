"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface IconExpandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  /** Text revealed on hover and focus. Also the accessible name. */
  label: string;
}

/** An icon button that widens to reveal its label on hover and keyboard focus. */
const IconExpandButton = React.forwardRef<HTMLButtonElement, IconExpandButtonProps>(({ icon, label, className, ...props }, ref) => (
  <button
    ref={ref}
    type="button"
    aria-label={label}
    className={cn(
      "group inline-flex h-11 items-center overflow-hidden rounded-full bg-primary px-3.5 text-primary-foreground transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50",
      className
    )}
    {...props}
  >
    <span aria-hidden className="grid shrink-0 place-items-center">
      {icon}
    </span>
    <span
      aria-hidden
      className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-40 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-40 group-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      {label}
    </span>
  </button>
));
IconExpandButton.displayName = "IconExpandButton";
export { IconExpandButton };
