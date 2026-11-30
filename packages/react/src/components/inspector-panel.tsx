import * as React from "react";
import { cn } from "../lib/utils";

export interface InspectorSection {
  id: string;
  title: string;
  /** Label and value rows. */
  rows?: Array<{ label: string; value: React.ReactNode }>;
  content?: React.ReactNode;
}

export interface InspectorPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  sections: InspectorSection[];
  onClose?: () => void;
  closeLabel?: string;
  /** Shown when there are no sections. */
  empty?: React.ReactNode;
}

/** Right-hand side panel for the selected item: a title, a close button and titled sections of label and value rows. */
const InspectorPanel = React.forwardRef<HTMLElement, InspectorPanelProps>(
  ({ title, sections, onClose, closeLabel = "Close inspector", empty = "Nothing selected", className, ...props }, ref) => (
    <aside ref={ref} aria-label="Inspector" className={cn("flex w-72 flex-col border-l border-border bg-card text-card-foreground", className)} {...props}>
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="truncate text-sm font-semibold">{title}</h2>
        {onClose ? <button type="button" aria-label={closeLabel} onClick={onClose} className="rounded-md px-1.5 leading-none text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {sections.length === 0 ? <p className="p-4 text-sm text-muted-foreground">{empty}</p> : null}
        {sections.map((s) => (
          <section key={s.id} aria-labelledby={`insp-${s.id}`} className="border-b border-border px-4 py-3 last:border-b-0">
            <h3 id={`insp-${s.id}`} className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{s.title}</h3>
            {s.rows ? (
              <dl className="grid gap-1.5 text-sm">
                {s.rows.map((r) => <div key={r.label} className="flex justify-between gap-3"><dt className="text-muted-foreground">{r.label}</dt><dd className="min-w-0 truncate text-right font-medium">{r.value}</dd></div>)}
              </dl>
            ) : null}
            {s.content ? <div className="text-sm">{s.content}</div> : null}
          </section>
        ))}
      </div>
    </aside>
  )
);
InspectorPanel.displayName = "InspectorPanel";
export { InspectorPanel };
