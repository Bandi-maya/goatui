import * as React from "react";
import { cn } from "../lib/utils";

export interface ReorderButtonsProps extends React.HTMLAttributes<HTMLDivElement> {
  itemLabel: string;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  /** Tree moves. The buttons appear only when a handler is given. */
  onIndent?: () => void;
  onOutdent?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  canIndent?: boolean;
  canOutdent?: boolean;
}

const cls = "inline-flex size-11 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-ring";
const arrows = { up: "M4 10l4-4 4 4", down: "M4 6l4 4 4-4", indent: "M6 4l4 4-4 4", outdent: "M10 4L6 8l4 4" } as const;

/** Move up and down buttons, the keyboard and screen reader way to reorder. Disabled at the ends. */
export const ReorderButtons = React.forwardRef<HTMLDivElement, ReorderButtonsProps>(({ itemLabel, onMoveUp, onMoveDown, onIndent, onOutdent, canMoveUp = true, canMoveDown = true, canIndent = true, canOutdent = true, className, ...props }, ref) => {
  const b = (dir: keyof typeof arrows, text: string, onClick: (() => void) | undefined, enabled: boolean) =>
    onClick && (
      <button type="button" aria-label={`${text} ${itemLabel}`} disabled={!enabled} onClick={onClick} className={cls}>
        <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={arrows[dir]} /></svg>
      </button>
    );
  return (
    <div ref={ref} role="group" aria-label={`Move ${itemLabel}`} className={cn("inline-flex", className)} {...props}>
      {b("up", "Move up", onMoveUp, canMoveUp)}
      {b("down", "Move down", onMoveDown, canMoveDown)}
      {b("outdent", "Outdent", onOutdent, canOutdent)}
      {b("indent", "Indent", onIndent, canIndent)}
    </div>
  );
});
ReorderButtons.displayName = "ReorderButtons";
