import * as React from "react";
import { cn } from "../lib/utils";

export interface DropCapProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Paragraph text. The first character becomes the large initial. */
  children: string;
  /** Lines the initial spans. Default 3. */
  lines?: 2 | 3 | 4;
}

const sizes = { 2: "text-[2.9rem]", 3: "text-[4.3rem]", 4: "text-[5.7rem]" } as const;

/** Paragraph with a drop cap. The full text stays in one piece for screen readers; the initial is styled, not duplicated. */
export const DropCap = React.forwardRef<HTMLParagraphElement, DropCapProps>(({ children, lines = 3, className, ...props }, ref) => {
  const chars = Array.from(children);
  const first = chars[0] ?? "";
  const rest = chars.slice(1).join("");
  return (
    <p ref={ref} className={cn("leading-7 text-foreground", className)} {...props}>
      <span className={cn("float-left mr-2 font-serif font-bold leading-[0.8] text-primary", sizes[lines])} style={{ paddingTop: "0.08em" }}>{first}</span>
      {rest}
    </p>
  );
});
DropCap.displayName = "DropCap";
