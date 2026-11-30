import * as React from "react";
import { cn } from "../lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

export interface TestimonialQuoteProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  quote: React.ReactNode;
  author: string;
  /** Role and company line. */
  role?: string;
  avatarSrc?: string;
  /** Star rating, 0 to 5. Omit for none. */
  rating?: number;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");

/** A single testimonial as a figure with a blockquote and caption. */
const TestimonialQuote = React.forwardRef<HTMLElement, TestimonialQuoteProps>(({ quote, author, role, avatarSrc, rating, className, ...props }, ref) => (
  <figure ref={ref} className={cn("flex flex-col gap-4 rounded-xl border border-border bg-card p-6 text-card-foreground", className)} {...props}>
    {rating !== undefined ? (
      <div role="img" aria-label={`${rating} out of 5 stars`} data-rating className="text-warning" >
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} aria-hidden className={i < Math.round(rating) ? "" : "opacity-25"}>★</span>
        ))}
      </div>
    ) : null}
    <blockquote className="text-pretty text-sm leading-relaxed">{quote}</blockquote>
    <figcaption className="mt-auto flex items-center gap-3">
      <Avatar className="size-9">
        {avatarSrc ? <AvatarImage src={avatarSrc} alt="" /> : null}
        <AvatarFallback>{initials(author)}</AvatarFallback>
      </Avatar>
      <span className="text-sm">
        <span className="block font-medium">{author}</span>
        {role ? <span className="block text-xs text-muted-foreground">{role}</span> : null}
      </span>
    </figcaption>
  </figure>
));
TestimonialQuote.displayName = "TestimonialQuote";
export { TestimonialQuote };
