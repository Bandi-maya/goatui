"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";

export interface DirectoryPerson {
  id: string | number;
  name: string;
  role: string;
}

export interface DirectoryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  people?: DirectoryPerson[];
  title?: string;
  onSelect?: (person: DirectoryPerson) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_PEOPLE: DirectoryPerson[] = [
  { id: 1, name: "Asha Rao", role: "Editor" },
  { id: 2, name: "Ben Ortiz", role: "Designer" },
  { id: 3, name: "Chloe Park", role: "Engineer" },
  { id: 4, name: "Arun Nair", role: "Producer" },
  { id: 5, name: "Bela Kiss", role: "Writer" },
  { id: 6, name: "Dev Shah", role: "Analyst" },
];

const Directory = React.forwardRef<HTMLDivElement, DirectoryProps>(
  ({ className, people = DEFAULT_PEOPLE, title = "People", onSelect, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [active, setActive] = React.useState<DirectoryPerson["id"] | null>(null);

    const sorted = [...people].sort((a, b) => a.name.localeCompare(b.name));
    const groups = sorted.reduce<Record<string, DirectoryPerson[]>>((acc, p) => {
      const k = p.name.charAt(0).toUpperCase();
      (acc[k] ||= []).push(p);
      return acc;
    }, {});
    const letters = Object.keys(groups);

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="border-b-2 border-foreground pb-2">
          <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
          <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{people.length} contacts</p>
        </div>

        <div className="mt-1">
          {letters.map((L) => (
            <section key={L} aria-label={L} className="flex gap-3">
              <span className="w-4 shrink-0 pt-3 font-serif text-lg leading-none text-primary">{L}</span>
              <ul className="min-w-0 flex-1 divide-y divide-dashed divide-border">
                {groups[L].map((p) => {
                  const on = active === p.id;
                  return (
                    <li key={p.id}>
                      <motion.button
                        type="button"
                        aria-pressed={on}
                        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                        transition={{ duration: 0.15, ease: EASE_OUT }}
                        onClick={() => {
                          setActive(on ? null : p.id);
                          onSelect?.(p);
                        }}
                        className={clsx(
                          "block w-full px-1.5 py-2 text-left outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                          on ? "bg-foreground text-background" : "text-foreground"
                        )}
                      >
                        <span className="block truncate text-sm">{p.name}</span>
                        <span className={clsx("block truncate text-[10px] uppercase tracking-[0.12em]", on ? "text-background/70" : "text-muted-foreground")}>
                          {p.role}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    );
  }
);
Directory.displayName = "Directory";

export { Directory };
export default Directory;
