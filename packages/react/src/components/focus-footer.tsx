"use client";

import * as React from "react";
import { motion, useSpring } from "framer-motion";
import { IconArrowUpRight, IconChat, IconMail, IconRss, IconVideo, useMotionOk, type FooterLink } from "../lib/sections";
import { cn } from "../lib/utils";

const SOCIAL_ICONS = { rss: IconRss, chat: IconChat, video: IconVideo, mail: IconMail } as const;

export interface FocusFooterSocial {
  label: string;
  href?: string;
  icon?: keyof typeof SOCIAL_ICONS;
}

export interface FocusFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  heading?: string;
  socials?: FocusFooterSocial[];
  links?: FooterLink[];
}

function Mag({ children, label, href }: { children: React.ReactNode; label: string; href: string }) {
  const ok = useMotionOk();
  const x = useSpring(0, { stiffness: 300, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 300, damping: 15, mass: 0.4 });
  return (
    <motion.a
      href={href}
      aria-label={label}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!ok) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.4);
        y.set((e.clientY - r.top - r.height / 2) * 0.4);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
    </motion.a>
  );
}

/** Focus-list footer: sibling links dim while one is hovered or focused. */
const FocusFooter = React.forwardRef<HTMLElement, FocusFooterProps>(
  ({ className, "aria-label": ariaLabel, heading, socials = [], links = [], ...props }, ref) => {
    const [f, setF] = React.useState<string | null>(null);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 sm:items-start">
            <div>
              {heading && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
              {socials.length > 0 && (
                <div className="mt-4 flex gap-2">
                  {socials.map((s, i) => {
                    const I = SOCIAL_ICONS[s.icon ?? (["rss", "chat", "video", "mail"] as const)[i % 4]];
                    return (
                      <Mag key={s.label} label={s.label} href={s.href ?? "#"}>
                        <I size={18} />
                      </Mag>
                    );
                  })}
                </div>
              )}
            </div>
            <ul className="divide-y divide-border" onMouseLeave={() => setF(null)} onBlur={() => setF(null)}>
              {links.map((l) => (
                <li key={l.label} className={cn("transition-opacity duration-150", f && f !== l.label && "opacity-40")}>
                  <a
                    href={l.href ?? "#"}
                    onMouseEnter={() => setF(l.label)}
                    onFocus={() => setF(l.label)}
                    className="flex min-h-11 items-center justify-between gap-2 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {l.label}
                    <IconArrowUpRight size={18} className="text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
);
FocusFooter.displayName = "FocusFooter";

export { FocusFooter };
