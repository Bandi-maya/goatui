"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon } from "../lib/icons";

export interface TodoEntry { id: string; text: string; done: boolean }

export interface TodoWidgetProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  items?: readonly TodoEntry[];
  defaultItems?: readonly TodoEntry[];
  onItemsChange?: (items: readonly TodoEntry[]) => void;
  placeholder?: string;
}

/** Small to-do card. Add with Enter, tick to strike, clear finished, and a count of what is left. */
const TodoWidget = React.forwardRef<HTMLDivElement, TodoWidgetProps>(({ items, defaultItems = [], onItemsChange, placeholder = "Add a task", className, ...props }, ref) => {
  const [list, setList] = useControllable<readonly TodoEntry[]>(items, defaultItems, onItemsChange);
  const [text, setText] = React.useState("");
  const left = list.filter((i) => !i.done).length;
  const seq = React.useRef(0);
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <p className="text-sm font-medium text-foreground">To do</p>
        <p aria-live="polite" className="text-xs tabular-nums text-muted-foreground">{left} left</p>
      </div>
      <ul>
        {list.map((i) => (
          <li key={i.id}>
            <button type="button" role="checkbox" aria-checked={i.done} onClick={() => setList(list.map((x) => (x.id === i.id ? { ...x, done: !x.done } : x)))} className="flex min-h-11 w-full items-center gap-3 px-3 py-2 text-left hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
              <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border", i.done ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background")}>{i.done && <CheckIcon className="h-3.5 w-3.5" />}</span>
              <span className={cn("text-sm", i.done ? "text-muted-foreground line-through" : "text-foreground")}>{i.text}</span>
            </button>
          </li>
        ))}
      </ul>
      <form className="flex gap-2 border-t border-border p-2" onSubmit={(e) => { e.preventDefault(); const v = text.trim(); if (!v) return; seq.current += 1; setList([...list, { id: `new-${list.length}-${seq.current}`, text: v, done: false }]); setText(""); }}>
        <input aria-label="New task" value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        {list.some((i) => i.done) && <button type="button" onClick={() => setList(list.filter((i) => !i.done))} className="h-10 rounded-md px-2 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear done</button>}
      </form>
    </div>
  );
});
TodoWidget.displayName = "TodoWidget";

export { TodoWidget };
