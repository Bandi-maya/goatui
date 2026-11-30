"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StSearchX } from "./states-shared";

export interface NotFoundBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code?: string;
  title?: string;
  description?: string;
  homeHref?: string;
  homeLabel?: string;
  onBack?: () => void;
  backLabel?: string;
}

const NotFoundBlock = React.forwardRef<HTMLDivElement, NotFoundBlockProps>(
  (
    {
      code = "404",
      title = "Page not found",
      description = "The page you are looking for moved or never existed.",
      homeHref = "/",
      homeLabel = "Go home",
      onBack,
      backLabel = "Go back",
      className,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      role="alert"
      className={cn("flex flex-col items-center rounded-xl border border-border bg-card px-6 py-12 text-center", className)}
      {...props}
    >
      <span className="text-muted-foreground"><StSearchX width={28} height={28} /></span>
      <p className="mt-4 font-mono text-4xl font-bold tracking-tight text-foreground">{code}</p>
      <h2 className="mt-2 text-sm font-semibold text-foreground">{title}</h2>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>
      <div className="mt-5 flex gap-2">
        <a
          href={homeHref}
          className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {homeLabel}
        </a>
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="rounded-md border border-border px-3 py-1.5 text-sm text-foreground hover:bg-accent"
          >
            {backLabel}
          </button>
        ) : null}
      </div>
    </div>
  ),
);
NotFoundBlock.displayName = "NotFoundBlock";
export { NotFoundBlock };
