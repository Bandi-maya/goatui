"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FormSectionCardProps extends React.HTMLAttributes<HTMLElement> {
  title: string;
  description?: string;
  aside?: React.ReactNode; // top-right slot: badge, toggle, action
  footer?: React.ReactNode; // footer actions slot
  children?: React.ReactNode;
}

const FormSectionCard = React.forwardRef<HTMLElement, FormSectionCardProps>(
  ({ className, title, description, aside, footer, children, ...props }, ref) => {
    return (
      <section
        ref={ref}
        className={cn("w-full max-w-full overflow-hidden rounded-md border border-border bg-card shadow-sm", className)}
        {...props}
      >
        <header className="flex items-start justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
            {description && <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{description}</p>}
          </div>
          {aside && <div className="shrink-0">{aside}</div>}
        </header>
        <div className="px-4 py-4 sm:px-5">{children}</div>
        {footer && (
          <footer className="flex items-center justify-end gap-2 border-t border-border bg-muted/30 px-4 py-2.5 sm:px-5">
            {footer}
          </footer>
        )}
      </section>
    );
  }
);
FormSectionCard.displayName = "FormSectionCard";

export { FormSectionCard };
