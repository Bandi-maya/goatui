import * as React from "react";
import { cn } from "../lib/utils";

export interface ErrorPageProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Large status, e.g. "404". */
  code?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links, e.g. "Go home" and "Contact support". */
  actions?: React.ReactNode;
}

/** Full-section error or not-found page. Renders the title as the h1 of the section. */
const ErrorPage = React.forwardRef<HTMLElement, ErrorPageProps>(({ code, title, description, actions, className, ...props }, ref) => (
  <section ref={ref} className={cn("flex min-h-[60vh] flex-col items-center justify-center px-6 py-16 text-center", className)} {...props}>
    {code && <p aria-hidden className="text-6xl font-semibold tabular-nums tracking-tight text-primary">{code}</p>}
    <h1 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
      {code && <span className="sr-only">{code}: </span>}
      {title}
    </h1>
    {description && <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>}
    {actions && <div className="mt-6 flex flex-wrap items-center justify-center gap-3">{actions}</div>}
  </section>
));
ErrorPage.displayName = "ErrorPage";

export { ErrorPage };
