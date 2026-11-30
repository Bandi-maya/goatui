import * as React from "react";
import { cn } from "../lib/utils";

export interface BylineProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** One or more author names. */
  authors: string[];
  /** Publish date. A Date or ISO string; shown with the format below and set as the time datetime. */
  date?: Date | string;
  /** Intl locale for the date. Default "en-US". */
  locale?: string;
  /** Text before the names. Default "By". */
  prefix?: string;
  /** Extra items after the date, such as a ReadingTime chip. */
  children?: React.ReactNode;
}

function joinNames(names: string[]) {
  if (names.length <= 1) return names.join("");
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

/** Author names and date line. The date is a time element. */
export const Byline = React.forwardRef<HTMLParagraphElement, BylineProps>(({ authors, date, locale = "en-US", prefix = "By", className, children, ...props }, ref) => {
  const d = date ? new Date(date) : null;
  const valid = d && !Number.isNaN(d.getTime());
  return (
    <p ref={ref} className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground", className)} {...props}>
      <span>
        {prefix} <span className="font-medium text-foreground">{joinNames(authors)}</span>
      </span>
      {valid && (
        <>
          <span aria-hidden="true">·</span>
          <time dateTime={d.toISOString()}>{d.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
        </>
      )}
      {children}
    </p>
  );
});
Byline.displayName = "Byline";
