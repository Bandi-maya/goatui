import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";

export interface TestimonialCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  quote: React.ReactNode;
  author: string;
  role?: string;
  avatarSrc?: string;
  /** 1 to 5. Omit to hide stars. */
  rating?: number;
}

/** Customer quote in a figure with a caption. Stars carry a text alternative. */
const TestimonialCard = React.forwardRef<HTMLElement, TestimonialCardProps>(({ quote, author, role, avatarSrc, rating, className, ...props }, ref) => {
  const stars = rating === undefined ? undefined : Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <figure ref={ref} className={cn("flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground", className)} {...props}>
      {stars !== undefined && (
        <div role="img" aria-label={`${stars} out of 5 stars`} className="flex gap-0.5 text-warning">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} data-star viewBox="0 0 20 20" className={cn("size-4", i < stars ? "fill-current" : "fill-muted")} aria-hidden>
              <path d="m10 1.5 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z" />
            </svg>
          ))}
        </div>
      )}
      <blockquote className="text-sm leading-relaxed">{quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <UserAvatar name={author} src={avatarSrc} />
        <div className="text-xs">
          <p className="font-semibold text-foreground">{author}</p>
          {role && <p className="text-muted-foreground">{role}</p>}
        </div>
      </figcaption>
    </figure>
  );
});
TestimonialCard.displayName = "TestimonialCard";

export { TestimonialCard };
