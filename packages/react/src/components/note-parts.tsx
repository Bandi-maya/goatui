import * as React from "react";
import { cn } from "../lib/utils";
import { noteAddTag, noteDiff, noteDiffStats, noteDueState, noteHost, noteLineCount, noteFilterPeople, type NoteDiffPart, type NotePerson } from "./note-utils";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const btn = cn("min-h-8 cursor-pointer rounded-md border border-border px-2.5 text-xs font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50", ring);
type Div = React.HTMLAttributes<HTMLDivElement>;

/* 1. Note card with tags and pin */
export interface NoteCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string; excerpt?: string; tags?: readonly string[]; updated?: string; pinned?: boolean;
  onPinChange?: (pinned: boolean) => void; onOpen?: () => void; maxTags?: number;
}
const NoteCard = React.forwardRef<HTMLElement, NoteCardProps>(({ title, excerpt, tags = [], updated, pinned = false, onPinChange, onOpen, maxTags = 3, className, ...props }, ref) => (
  <article ref={ref} className={cn("relative grid gap-2 rounded-lg border bg-card p-4 text-card-foreground", pinned ? "border-primary" : "border-border", className)} {...props}>
    <h3 className="pr-9 text-sm font-semibold">{onOpen ? <button type="button" onClick={onOpen} className={cn("cursor-pointer rounded p-0 text-left hover:underline", ring)}>{title}</button> : title}</h3>
    {onPinChange && <button type="button" aria-pressed={pinned} aria-label={pinned ? `Unpin ${title}` : `Pin ${title}`} onClick={() => onPinChange(!pinned)} className={cn("absolute right-2 top-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-sm hover:bg-muted", pinned ? "text-primary" : "text-muted-foreground", ring)}><span aria-hidden>{pinned ? "★" : "☆"}</span></button>}
    {pinned && !onPinChange && <span className="absolute right-3 top-3 text-xs text-primary">Pinned</span>}
    {excerpt && <p className="line-clamp-3 text-sm text-muted-foreground">{excerpt}</p>}
    <div className="flex flex-wrap items-center gap-1.5">
      {tags.slice(0, maxTags).map((t) => <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-xs">#{t}</span>)}
      {tags.length > maxTags && <span className="text-xs text-muted-foreground">+{tags.length - maxTags} more</span>}
      {updated && <span className="ml-auto text-xs text-muted-foreground">{updated}</span>}
    </div>
  </article>
));
NoteCard.displayName = "NoteCard";

/* 2. Checklist block row with drag handle */
export interface NoteCheckRowProps extends Omit<Div, "onChange"> {
  text: string; checked: boolean; onCheckedChange: (checked: boolean) => void;
  onMove?: (delta: -1 | 1) => void; handleLabel?: string;
}
const NoteCheckRow = React.forwardRef<HTMLDivElement, NoteCheckRowProps>(({ text, checked, onCheckedChange, onMove, handleLabel = "Drag to reorder", className, ...props }, ref) => {
  const uid = React.useId();
  return (
    <div ref={ref} className={cn("group flex items-center gap-2 rounded-md px-1 py-1 hover:bg-muted/60", className)} {...props}>
      <button type="button" aria-label={`${handleLabel}: ${text}`} onKeyDown={(e) => { if (!onMove) return; if (e.key === "ArrowUp") { e.preventDefault(); onMove(-1); } if (e.key === "ArrowDown") { e.preventDefault(); onMove(1); } }} className={cn("inline-flex size-6 cursor-grab items-center justify-center rounded text-muted-foreground", ring)}><span aria-hidden>⠿</span></button>
      <input id={uid} type="checkbox" checked={checked} onChange={(e) => onCheckedChange(e.target.checked)} className={cn("size-4 cursor-pointer accent-primary", ring)} />
      <label htmlFor={uid} className={cn("min-w-0 flex-1 cursor-pointer text-sm", checked && "text-muted-foreground line-through")}>{text}</label>
    </div>
  );
});
NoteCheckRow.displayName = "NoteCheckRow";

/* 3. Callout block with tone icon */
export type NoteTone = "info" | "tip" | "success" | "warning" | "danger";
const TONES: Record<NoteTone, { icon: string; label: string; cls: string }> = {
  info: { icon: "i", label: "Info", cls: "border-border bg-muted text-foreground" },
  tip: { icon: "★", label: "Tip", cls: "border-primary/40 bg-primary/10 text-foreground" },
  success: { icon: "✓", label: "Success", cls: "border-success/40 bg-success/10 text-foreground" },
  warning: { icon: "!", label: "Warning", cls: "border-warning/50 bg-warning/10 text-foreground" },
  danger: { icon: "×", label: "Danger", cls: "border-destructive/50 bg-destructive/10 text-foreground" },
};
export interface NoteCalloutProps extends Omit<Div, "title"> { tone?: NoteTone; title?: string }
const NoteCallout = React.forwardRef<HTMLDivElement, NoteCalloutProps>(({ tone = "info", title, children, className, ...props }, ref) => {
  const t = TONES[tone];
  return (
    <div ref={ref} role="note" className={cn("flex gap-3 rounded-lg border p-3 text-sm", t.cls, className)} {...props}>
      <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">{t.icon}</span>
      <div className="min-w-0 flex-1"><p className="font-medium"><span className="sr-only">{t.label}: </span>{title}</p><div className={title ? "mt-0.5 text-muted-foreground" : ""}>{children}</div></div>
    </div>
  );
});
NoteCallout.displayName = "NoteCallout";

/* 4. Link preview card block */
export interface NoteLinkBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  href: string; title: string; description?: string; image?: string; onRemove?: () => void;
}
const NoteLinkBlock = React.forwardRef<HTMLDivElement, NoteLinkBlockProps>(({ href, title, description, image, onRemove, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-stretch overflow-hidden rounded-lg border border-border bg-card text-card-foreground", className)} {...props}>
    <a href={href} className={cn("group/link flex min-w-0 flex-1 gap-3 p-3 text-inherit no-underline hover:bg-muted/50", ring)}>
      {image && <img src={image} alt="" className="size-16 shrink-0 rounded-md object-cover" />}
      <span className="min-w-0"><span className="block truncate text-sm font-medium text-card-foreground group-hover/link:underline">{title}</span>{description && <span className="line-clamp-2 block text-xs text-muted-foreground">{description}</span>}<span className="mt-1 block truncate text-xs text-muted-foreground">{noteHost(href)}</span></span>
    </a>
    {onRemove && <button type="button" aria-label={`Remove link ${title}`} onClick={onRemove} className={cn("w-9 shrink-0 cursor-pointer border-l border-border text-muted-foreground hover:bg-muted", ring)}><span aria-hidden>×</span></button>}
  </div>
));
NoteLinkBlock.displayName = "NoteLinkBlock";

/* 5. Mention suggestion list */
export interface NoteMentionListProps extends Omit<Div, "onSelect"> {
  people: readonly NotePerson[]; query?: string; onSelect: (person: NotePerson) => void; onClose?: () => void; emptyText?: string; label?: string;
}
const NoteMentionList = React.forwardRef<HTMLDivElement, NoteMentionListProps>(({ people, query = "", onSelect, onClose, emptyText = "No people found", label = "Mention someone", className, ...props }, ref) => {
  const uid = React.useId();
  const list = React.useMemo(() => noteFilterPeople(people, query), [people, query]);
  const [active, setActive] = React.useState(0);
  React.useEffect(() => setActive(0), [query]);
  const cur = Math.min(active, Math.max(0, list.length - 1));
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(list.length ? (cur + 1) % list.length : 0); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(list.length ? (cur - 1 + list.length) % list.length : 0); }
    else if (e.key === "Enter" && list[cur]) { e.preventDefault(); onSelect(list[cur]); }
    else if (e.key === "Escape") onClose?.();
  };
  return (
    <div ref={ref} className={cn("w-64 overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-md", className)} {...props}>
      <ul role="listbox" aria-label={label} tabIndex={0} aria-activedescendant={list[cur] ? `${uid}-${list[cur].id}` : undefined} onKeyDown={onKey} className={cn("max-h-56 overflow-y-auto p-1", ring)}>
        {list.map((p, i) => (
          <li key={p.id} id={`${uid}-${p.id}`} role="option" aria-selected={i === cur} onMouseEnter={() => setActive(i)} onClick={() => onSelect(p)} className={cn("flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm", i === cur && "bg-accent text-accent-foreground")}>
            <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-full bg-muted text-xs font-medium">{p.name.slice(0, 1).toUpperCase()}</span>
            <span className="min-w-0 flex-1 truncate">{p.name}</span>{p.handle && <span className="text-xs text-muted-foreground">@{p.handle}</span>}
          </li>
        ))}
        {list.length === 0 && <li role="presentation" className="px-2 py-3 text-center text-sm text-muted-foreground">{emptyText}</li>}
      </ul>
    </div>
  );
});
NoteMentionList.displayName = "NoteMentionList";

/* 6. Version history diff row */
export interface NoteDiffRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  before: string; after: string; author?: string; time?: string; onRestore?: () => void;
}
const NoteDiffRow = React.forwardRef<HTMLElement, NoteDiffRowProps>(({ before, after, author, time, onRestore, className, ...props }, ref) => {
  const parts: NoteDiffPart[] = React.useMemo(() => noteDiff(before, after), [before, after]);
  const s = noteDiffStats(parts);
  return (
    <article ref={ref} className={cn("grid gap-2 rounded-lg border border-border p-3", className)} {...props}>
      <header className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{author ?? "Unknown"}</span>{time && <span>{time}</span>}
        <span className="ml-auto">+{s.added} −{s.removed}<span className="sr-only"> words added and removed</span></span>
        {onRestore && <button type="button" onClick={onRestore} className={btn}>Restore this version</button>}
      </header>
      <p className="text-sm leading-relaxed">
        {parts.map((p, i) => p.kind === "same" ? <React.Fragment key={i}>{p.text}</React.Fragment>
          : p.kind === "add" ? <ins key={i} className="rounded bg-success/15 font-medium no-underline decoration-success underline underline-offset-2"><span className="sr-only">[added: </span>{p.text}<span className="sr-only">]</span></ins>
          : <del key={i} className="mr-0.5 rounded bg-destructive/15 text-muted-foreground"><span className="sr-only">[removed: </span>{p.text}<span className="sr-only">]</span></del>)}
      </p>
    </article>
  );
});
NoteDiffRow.displayName = "NoteDiffRow";

/* 7. Tag editor */
export interface NoteTagInputProps extends Omit<Div, "onChange"> { tags: readonly string[]; onChange: (tags: string[]) => void; placeholder?: string; label?: string }
const NoteTagInput = React.forwardRef<HTMLDivElement, NoteTagInputProps>(({ tags, onChange, placeholder = "Add tag", label = "Tags", className, ...props }, ref) => {
  const [text, setText] = React.useState("");
  const commit = () => { if (text.trim()) onChange(noteAddTag(tags, text)); setText(""); };
  return (
    <div ref={ref} role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-1.5 rounded-md border border-input bg-background p-1.5", className)} {...props}>
      {tags.map((t) => <span key={t} className="inline-flex items-center gap-1 rounded-full bg-muted py-0.5 pl-2 pr-0.5 text-xs">#{t}<button type="button" aria-label={`Remove tag ${t}`} onClick={() => onChange(tags.filter((x) => x !== t))} className={cn("inline-flex size-5 cursor-pointer items-center justify-center rounded-full hover:bg-border", ring)}><span aria-hidden>×</span></button></span>)}
      <input aria-label={placeholder} value={text} placeholder={placeholder} onChange={(e) => setText(e.target.value)} onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); commit(); } else if (e.key === "Backspace" && !text && tags.length) onChange(tags.slice(0, -1)); }}
        className="min-h-7 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground" />
    </div>
  );
});
NoteTagInput.displayName = "NoteTagInput";

/* 8. Backlink row */
export interface NoteBacklinkRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> { title: string; snippet?: string; term?: string; mentions?: number; onOpen?: () => void }
const NoteBacklinkRow = React.forwardRef<HTMLElement, NoteBacklinkRowProps>(({ title, snippet, term, mentions, onOpen, className, ...props }, ref) => {
  const body = React.useMemo(() => {
    if (!snippet || !term) return snippet;
    const i = snippet.toLowerCase().indexOf(term.toLowerCase());
    if (i < 0) return snippet;
    return <>{snippet.slice(0, i)}<mark className="rounded bg-accent px-0.5 font-semibold text-accent-foreground">{snippet.slice(i, i + term.length)}</mark>{snippet.slice(i + term.length)}</>;
  }, [snippet, term]);
  return (
    <article ref={ref} className={cn("grid gap-0.5 rounded-md px-2 py-2", className)} {...props}>
      <div className="flex items-center gap-2"><h4 className="min-w-0 flex-1 truncate text-sm font-medium">{onOpen ? <button type="button" onClick={onOpen} className={cn("cursor-pointer rounded hover:underline", ring)}>{title}</button> : title}</h4>{mentions !== undefined && <span className="text-xs text-muted-foreground">{mentions} {mentions === 1 ? "mention" : "mentions"}</span>}</div>
      {body && <p className="line-clamp-2 text-xs text-muted-foreground">{body}</p>}
    </article>
  );
});
NoteBacklinkRow.displayName = "NoteBacklinkRow";

/* 9. Figure block with missing alt warning */
export interface NoteFigureProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> { src: string; alt?: string; caption?: string }
const NoteFigure = React.forwardRef<HTMLElement, NoteFigureProps>(({ src, alt = "", caption, className, ...props }, ref) => (
  <figure ref={ref} className={cn("grid gap-1.5", className)} {...props}>
    <img src={src} alt={alt} className="w-full rounded-lg border border-border object-cover" />
    {caption && <figcaption className="text-center text-xs text-muted-foreground">{caption}</figcaption>}
    {!alt && <p role="status" className="text-xs text-warning"><span aria-hidden>! </span>No alt text. Screen readers will skip this image.</p>}
  </figure>
));
NoteFigure.displayName = "NoteFigure";

/* 10. Code block header with copy */
export interface NoteCodeBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onCopy"> { code: string; language?: string; onCopy?: (code: string) => void; copiedMs?: number }
const NoteCodeBlock = React.forwardRef<HTMLDivElement, NoteCodeBlockProps>(({ code, language, onCopy, copiedMs = 1500, className, ...props }, ref) => {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => { if (!copied) return; const id = setTimeout(() => setCopied(false), copiedMs); return () => clearTimeout(id); }, [copied, copiedMs]);
  const lines = noteLineCount(code);
  return (
    <div ref={ref} className={cn("overflow-hidden rounded-lg border border-border", className)} {...props}>
      <div className="flex items-center gap-2 border-b border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{language ?? "text"}</span><span>{lines} {lines === 1 ? "line" : "lines"}</span>
        <button type="button" onClick={() => { onCopy?.(code); setCopied(true); }} className={cn(btn, "ml-auto")}>{copied ? "Copied" : "Copy"}</button><span role="status" className="sr-only">{copied ? "Code copied" : ""}</span>
      </div>
      <pre className="overflow-x-auto bg-card p-3 font-mono text-xs text-card-foreground"><code>{code}</code></pre>
    </div>
  );
});
NoteCodeBlock.displayName = "NoteCodeBlock";

/* 11. Toggle block */
export interface NoteToggleBlockProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> { title: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }
const NoteToggleBlock = React.forwardRef<HTMLDivElement, NoteToggleBlockProps>(({ title, open, defaultOpen = false, onOpenChange, children, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const uid = React.useId();
  return (
    <div ref={ref} className={cn("grid gap-1", className)} {...props}>
      <button type="button" aria-expanded={isOpen} aria-controls={uid} onClick={() => { setInner(!isOpen); onOpenChange?.(!isOpen); }} className={cn("flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-1 text-left text-sm font-medium hover:bg-muted", ring)}>
        <span aria-hidden className={cn("inline-block text-xs transition-transform", isOpen && "rotate-90")}>▶</span>{title}
      </button>
      <div id={uid} hidden={!isOpen} className="ml-6 text-sm text-muted-foreground">{children}</div>
    </div>
  );
});
NoteToggleBlock.displayName = "NoteToggleBlock";

/* 12. Reminder chip */
export interface NoteReminderChipProps extends Omit<Div, "onClick"> { due: Date; now?: Date; onClear?: () => void }
const DUE_TEXT = { overdue: "Overdue", today: "Due today", soon: "Due soon", later: "Due" } as const;
const NoteReminderChip = React.forwardRef<HTMLDivElement, NoteReminderChipProps>(({ due, now, onClear, className, ...props }, ref) => {
  const state = noteDueState(due, now);
  const date = due.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return (
    <div ref={ref} className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs", state === "overdue" ? "border-destructive/50 bg-destructive/10 text-destructive" : state === "later" ? "border-border bg-muted" : "border-warning/50 bg-warning/10", className)} {...props}>
      <svg aria-hidden viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6.5" /><path d="M8 4.5V8l2.5 1.5" /></svg><span>{DUE_TEXT[state]} · {date}</span>
      {onClear && <button type="button" aria-label="Clear reminder" onClick={onClear} className={cn("ml-0.5 inline-flex size-5 cursor-pointer items-center justify-center rounded-full hover:bg-border", ring)}><span aria-hidden>×</span></button>}
    </div>
  );
});
NoteReminderChip.displayName = "NoteReminderChip";

export { NoteCard, NoteCheckRow, NoteCallout, NoteLinkBlock, NoteMentionList, NoteDiffRow, NoteTagInput, NoteBacklinkRow, NoteFigure, NoteCodeBlock, NoteToggleBlock, NoteReminderChip };
