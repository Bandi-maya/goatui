"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DiBold, DiItalic, DiLink, DiList, DiListOrdered, DiRedo, DiStrike, DiUnderline, DiUndo } from "./data-inputs-shared";

export interface RichTextToolbarProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: string[]; // controlled active action ids; omit for uncontrolled
  onAction?: (action: string) => void;
  disabled?: boolean;
  label?: string;
}

const GROUPS: { actions: { id: string; label: string; Icon: (p: { size?: number }) => React.ReactElement }[] }[] = [
  {
    actions: [
      { id: "bold", label: "Bold", Icon: DiBold },
      { id: "italic", label: "Italic", Icon: DiItalic },
      { id: "underline", label: "Underline", Icon: DiUnderline },
      { id: "strike", label: "Strikethrough", Icon: DiStrike },
    ],
  },
  {
    actions: [
      { id: "bullet-list", label: "Bullet list", Icon: DiList },
      { id: "ordered-list", label: "Numbered list", Icon: DiListOrdered },
      { id: "link", label: "Insert link", Icon: DiLink },
    ],
  },
  {
    actions: [
      { id: "undo", label: "Undo", Icon: DiUndo },
      { id: "redo", label: "Redo", Icon: DiRedo },
    ],
  },
];

const RichTextToolbar = React.forwardRef<HTMLDivElement, RichTextToolbarProps>(
  ({ className, active, onAction, disabled = false, label = "Text formatting", ...props }, ref) => {
    const [innerActive, setInnerActive] = React.useState<string[]>(active ?? []);
    const current = active ?? innerActive;
    const isOn = (id: string) => current.includes(id);
    const press = (id: string) => {
      if (active === undefined) {
        setInnerActive((cur) => (cur.includes(id) ? cur.filter((a) => a !== id) : [...cur, id]));
      }
      onAction?.(id);
    };
    return (
      <div
        ref={ref}
        role="toolbar"
        aria-label={label}
        className={cn(
          "flex w-full max-w-full flex-wrap items-center gap-0.5 rounded-md border border-border bg-card p-1 shadow-sm",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {GROUPS.map((group, gi) => (
          <React.Fragment key={gi}>
            {gi > 0 && <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />}
            {group.actions.map(({ id, label: actionLabel, Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={actionLabel}
                aria-pressed={isOn(id)}
                onClick={() => press(id)}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-sm transition-colors",
                  isOn(id) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon size={15} />
              </button>
            ))}
          </React.Fragment>
        ))}
      </div>
    );
  }
);
RichTextToolbar.displayName = "RichTextToolbar";

export { RichTextToolbar };
