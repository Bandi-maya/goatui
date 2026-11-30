import * as React from "react";
import { cn } from "../lib/utils";

export interface ProseProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Reading size. Default "base". */
  size?: "sm" | "base" | "lg";
}

const sizes = { sm: "text-sm leading-6", base: "text-base leading-7", lg: "text-lg leading-8" } as const;

/** Wrapper that styles plain HTML inside it (headings, paragraphs, lists, links, quotes, code, hr). Token colours, 65ch measure. */
export const Prose = React.forwardRef<HTMLDivElement, ProseProps>(({ size = "base", className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "max-w-[65ch] text-foreground",
      sizes[size],
      "[&_h1]:mb-4 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight",
      "[&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight",
      "[&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold",
      "[&_p]:my-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1",
      "[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary",
      "[&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground",
      "[&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em]",
      "[&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0",
      "[&_hr]:my-8 [&_hr]:border-border",
      className
    )}
    {...props}
  />
));
Prose.displayName = "Prose";
