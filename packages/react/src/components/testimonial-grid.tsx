import * as React from "react";
import { cn } from "../lib/utils";
import { TestimonialQuote, type TestimonialQuoteProps } from "./testimonial-quote";

export interface TestimonialGridProps extends React.HTMLAttributes<HTMLDivElement> {
  testimonials: (TestimonialQuoteProps & { id: string })[];
  /** Columns from the `md` breakpoint up. */
  columns?: 1 | 2 | 3;
}

const cols = { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3" } as const;

/** Responsive grid of testimonials. */
const TestimonialGrid = React.forwardRef<HTMLDivElement, TestimonialGridProps>(({ testimonials, columns = 3, className, ...props }, ref) => (
  <div ref={ref} className={cn("grid grid-cols-1 gap-4", cols[columns], className)} {...props}>
    {testimonials.map(({ id, ...t }) => (
      <TestimonialQuote key={id} {...t} />
    ))}
  </div>
));
TestimonialGrid.displayName = "TestimonialGrid";
export { TestimonialGrid };
