import * as React from "react";
import { cn } from "../lib/utils";

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  bordered?: boolean;
}

/** Vertical list container. Pair with ListItem. */
const List = React.forwardRef<HTMLUListElement, ListProps>(({ bordered = true, className, ...props }, ref) => (
  <ul ref={ref} className={cn("divide-y divide-border overflow-hidden", bordered && "rounded-xl border border-border bg-card", className)} {...props} />
));
List.displayName = "List";

export interface ListItemProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, "title"> {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Left slot: icon, avatar or thumbnail. */
  leading?: React.ReactNode;
  /** Right slot: badge, time or actions. */
  trailing?: React.ReactNode;
  /** Makes the row a button. */
  onSelect?: () => void;
  selected?: boolean;
  disabled?: boolean;
}

/** List row. With onSelect the content is a real button so it is keyboard and screen reader friendly. */
const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(({ title, subtitle, leading, trailing, onSelect, selected, disabled, className, ...props }, ref) => {
  const body = (
    <>
      {leading && <span aria-hidden={typeof leading !== "string" ? undefined : true} className="shrink-0">{leading}</span>}
      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-sm font-medium text-foreground">{title}</span>
        {subtitle && <span className="block truncate text-xs text-muted-foreground">{subtitle}</span>}
      </span>
      {trailing && <span className="shrink-0 text-xs text-muted-foreground">{trailing}</span>}
    </>
  );
  return (
    <li ref={ref} data-selected={selected || undefined} className={cn(selected && "bg-accent", className)} {...props}>
      {onSelect ? (
        <button
          type="button"
          disabled={disabled}
          aria-current={selected ? "true" : undefined}
          onClick={onSelect}
          className="flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 py-2.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          {body}
        </button>
      ) : (
        <div className="flex min-h-12 items-center gap-3 px-4 py-2.5">{body}</div>
      )}
    </li>
  );
});
ListItem.displayName = "ListItem";

export { List, ListItem };
