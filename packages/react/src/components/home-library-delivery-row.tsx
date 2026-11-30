"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Books to your door if getting to the library is hard. */
export interface HomeLibraryDeliveryRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRegister"> {
  whoFor?: string;
  rhythm?: string;
  onRegister?: () => void;
}

export const HomeLibraryDeliveryRow = React.forwardRef<HTMLDivElement, HomeLibraryDeliveryRowProps>(
  function HomeLibraryDeliveryRow(
    {
      className,
      whoFor = "anyone who finds the trip to the library difficult",
      rhythm = "a volunteer calls every three weeks with a fresh bag",
      onRegister,
      ...props
    },
    ref
  ) {
    const [registered, setRegistered] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Books to your door</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              registered ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {registered ? "Interest noted" : "Free service"}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Our home library service is for {whoFor}.</p>
        <p className="mt-1 text-xs text-muted-foreground">Once you are signed up, {rhythm}.</p>
        {!registered && (
          <button
            type="button"
            onClick={() => {
              setRegistered(true);
              onRegister?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Register an interest
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {registered
            ? "Noted. The home service coordinator will phone to talk about what you like to read."
            : "Tell us your favourite authors and we choose to match."}
        </p>
      </div>
    );
  }
);

export default HomeLibraryDeliveryRow;
