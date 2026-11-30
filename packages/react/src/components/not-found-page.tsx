"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface NotFoundPageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  code?: string;
  title?: string;
  message?: string;
  homeHref?: string;
  homeLabel?: string;
}

/** Migration of gallery 404-1 (goat-blocks). Blue accent converted to primary token. */
export const NotFoundPage = React.forwardRef<HTMLDivElement, NotFoundPageProps>(function NotFoundPage(
  { className, code = "404", title = "Page not found", message = "The page you're looking for doesn't exist or has been moved.", homeHref = "/", homeLabel = "Back to home", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex min-h-[420px] w-full flex-col items-center justify-center px-6 text-center", className)} {...props}>
      <p className="text-7xl font-bold tracking-tight text-primary tabular-nums sm:text-8xl">{code}</p>
      <h1 className="mt-4 text-xl font-semibold text-foreground">{title}</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{message}</p>
      <a
        href={homeHref}
        className={cn("mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}
      >
        {homeLabel}
      </a>
    </div>
  );
});
