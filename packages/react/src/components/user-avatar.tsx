import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const sizes = cva("", {
  variants: { size: { sm: "size-8 text-[11px]", md: "size-10 text-xs", lg: "size-14 text-base" } },
  defaultVariants: { size: "md" },
});

const statusColor = { online: "bg-success", away: "bg-warning", busy: "bg-destructive", offline: "bg-muted-foreground" } as const;

export interface UserAvatarProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">, VariantProps<typeof sizes> {
  name: string;
  src?: string;
  status?: keyof typeof statusColor;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");

/** Avatar with initials fallback and an optional presence dot. Presence is also exposed as text for screen readers. */
const UserAvatar = React.forwardRef<HTMLSpanElement, UserAvatarProps>(({ name, src, status, size, className, ...props }, ref) => (
  <span ref={ref} className={cn("relative inline-flex", className)} {...props}>
    <Avatar className={sizes({ size })}>
      {src && <AvatarImage src={src} alt={name} />}
      <AvatarFallback aria-label={name}>{initials(name)}</AvatarFallback>
    </Avatar>
    {status && (
      <>
        <span data-status={status} aria-hidden className={cn("absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-background", statusColor[status])} />
        <span className="sr-only">{status}</span>
      </>
    )}
  </span>
));
UserAvatar.displayName = "UserAvatar";

export { UserAvatar };
