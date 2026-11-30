import * as React from "react";
import { cn } from "../lib/utils";

export interface AuthorCardProps extends React.HTMLAttributes<HTMLElement> {
  name: string;
  /** Job title or short line under the name. */
  jobTitle?: string;
  /** Short bio. */
  bio?: React.ReactNode;
  /** Avatar image. Initials show without it. */
  imageSrc?: string;
  /** Links, such as profile or social. Each needs readable text. */
  links?: { label: string; href: string }[];
}

/** Author box for the end of an article: avatar, name, role, bio, links. Plain card, no glass. */
export const AuthorCard = React.forwardRef<HTMLElement, AuthorCardProps>(({ name, jobTitle, bio, imageSrc, links, className, ...props }, ref) => {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => Array.from(w)[0]).join("").toUpperCase();
  return (
    <aside ref={ref} aria-label={`About ${name}`} className={cn("flex gap-4 rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      {imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageSrc} alt="" className="size-14 shrink-0 rounded-full object-cover" />
      ) : (
        <span aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-lg font-semibold">{initials}</span>
      )}
      <div className="min-w-0">
        <p className="font-semibold">{name}</p>
        {jobTitle && <p className="text-sm text-muted-foreground">{jobTitle}</p>}
        {bio && <p className="mt-2 text-sm">{bio}</p>}
        {links && links.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-4 text-sm">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline">{l.label}</a></li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
});
AuthorCard.displayName = "AuthorCard";
