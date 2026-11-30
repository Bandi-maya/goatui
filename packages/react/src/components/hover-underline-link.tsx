"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoverUnderlineLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the underline grows from. */
  variant?: "left" | "center" | "right";
  children?: React.ReactNode;
}

const ORIGIN = {
  left: "origin-left",
  center: "origin-center",
  right: "origin-right",
} as const;

/** A link whose underline sweeps in on hover or focus. Focus gets the same treatment as the pointer. */
const HoverUnderlineLink = React.forwardRef<HTMLAnchorElement, HoverUnderlineLinkProps>(
  ({ variant = "left", className, children, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "group relative inline-block font-medium text-foreground transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none",
        className
      )}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-0.5 left-0 h-[1.5px] w-full scale-x-0 bg-primary transition-transform duration-300 ease-out",
          "group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none",
          ORIGIN[variant]
        )}
      />
    </a>
  )
);
HoverUnderlineLink.displayName = "HoverUnderlineLink";

export { HoverUnderlineLink };
