import * as React from "react";
import { cn } from "../lib/utils";
import { cmdCountLabel, cmdHighlight } from "./cmd-utils";
import { useRovingKeys } from "./creative-utils";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const Kbd = ({ k }: { k: string }) => <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{k}</kbd>;

/* 1. Group heading */
export interface CmdGroupHeadingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> { title: string; count?: number }
const CmdGroupHeading = React.forwardRef<HTMLDivElement, CmdGroupHeadingProps>(({ title, count, className, ...props }, ref) => (
  <div ref={ref} role="presentation" className={cn("flex items-center justify-between px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground", className)} {...props}>
    <span>{title}</span>
    {count !== undefined && <span aria-label={cmdCountLabel(count)} className="tabular-nums">{count}</span>}
  </div>
));
CmdGroupHeading.displayName = "CmdGroupHeading";

/* 2. Recent command row */
export interface CmdRecentRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onSelect"> { label: string; keys?: readonly string[]; icon?: React.ReactNode; onSelect?: () => void }
const CmdRecentRow = React.forwardRef<HTMLButtonElement, CmdRecentRowProps>(({ label, keys = [], icon, onSelect, className, ...props }, ref) => (
  <button ref={ref} type="button" onClick={onSelect} aria-label={keys.length ? `${label}, shortcut ${keys.join(" ")}` : label}
    className={cn("flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-muted", ring, className)} {...props}>
    {icon && <span aria-hidden className="text-muted-foreground">{icon}</span>}
    <span className="min-w-0 flex-1 truncate">{label}</span>
    {keys.length > 0 && <span aria-hidden className="flex gap-1">{keys.map((k) => <Kbd key={k} k={k} />)}</span>}
  </button>
));
CmdRecentRow.displayName = "CmdRecentRow";

/* 3. Argument input */
export interface CmdArgInputProps extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit"> { command: string; placeholder?: string; onSubmit: (value: string) => void; onCancel?: () => void; error?: string }
const CmdArgInput = React.forwardRef<HTMLFormElement, CmdArgInputProps>(({ command, placeholder = "Type a value", onSubmit, onCancel, error, className, ...props }, ref) => {
  const uid = React.useId();
  const [v, setV] = React.useState("");
  return (
    <form ref={ref} className={cn("grid gap-1 px-3 py-2", className)} onSubmit={(e) => { e.preventDefault(); if (v.trim()) onSubmit(v.trim()); }} onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); onCancel?.(); } }} {...props}>
      <div className="flex items-center gap-2">
        <label htmlFor={uid} className="rounded-md bg-muted px-2 py-1 text-sm font-medium">{command}</label>
        <input id={uid} autoFocus value={v} onChange={(e) => setV(e.target.value)} placeholder={placeholder} aria-invalid={error ? true : undefined} aria-describedby={error ? `${uid}-e` : undefined}
          className={cn("min-h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-sm", ring)} />
      </div>
      {error && <p id={`${uid}-e`} role="alert" className="text-xs text-destructive">{error}</p>}
    </form>
  );
});
CmdArgInput.displayName = "CmdArgInput";

/* 4. Empty results */
export interface CmdEmptyResultsProps extends React.HTMLAttributes<HTMLDivElement> { query: string; suggestions?: readonly string[]; onSuggestion?: (text: string) => void }
const CmdEmptyResults = React.forwardRef<HTMLDivElement, CmdEmptyResultsProps>(({ query, suggestions = [], onSuggestion, className, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("grid justify-items-center gap-3 px-4 py-8 text-center", className)} {...props}>
    <p className="text-sm">{query.trim() ? <>No results for <strong className="font-semibold">"{query.trim()}"</strong>.</> : "Nothing to show yet."}</p>
    {suggestions.length > 0 && (
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Try instead">
        {suggestions.map((s) => <button key={s} type="button" onClick={() => onSuggestion?.(s)} className={cn("min-h-8 cursor-pointer rounded-full border border-border px-3 text-xs hover:bg-muted", ring)}>{s}</button>)}
      </div>
    )}
  </div>
));
CmdEmptyResults.displayName = "CmdEmptyResults";

/* 5. Action preview */
export interface CmdPreviewDetail { label: string; value: string }
export interface CmdActionPreviewProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> { title?: string; description?: string; details?: readonly CmdPreviewDetail[]; keys?: readonly string[]; emptyText?: string }
const CmdActionPreview = React.forwardRef<HTMLElement, CmdActionPreviewProps>(({ title, description, details = [], keys = [], emptyText = "Select a result to preview.", children, className, ...props }, ref) => (
  <aside ref={ref} aria-label="Preview" className={cn("grid content-start gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
    {!title ? <p className="text-sm text-muted-foreground">{emptyText}</p> : (<>
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      {details.length > 0 && <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">{details.map((d) => <React.Fragment key={d.label}><dt className="text-muted-foreground">{d.label}</dt><dd>{d.value}</dd></React.Fragment>)}</dl>}
      {keys.length > 0 && <p className="flex items-center gap-1 text-xs text-muted-foreground">Shortcut {keys.map((k) => <Kbd key={k} k={k} />)}</p>}
      {children}
    </>)}
  </aside>
));
CmdActionPreview.displayName = "CmdActionPreview";

/* 6. Scope chips */
export interface CmdScope { id: string; label: string; count?: number }
export interface CmdScopeChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> { scopes: readonly CmdScope[]; value?: string; defaultValue?: string; onValueChange?: (id: string) => void }
const CmdScopeChips = React.forwardRef<HTMLDivElement, CmdScopeChipsProps>(({ scopes, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? scopes[0]?.id);
  const cur = value ?? inner;
  const onKeyDown = useRovingKeys({ select: true });
  if (scopes.length === 0) return null;
  const tab = scopes.some((s) => s.id === cur) ? cur : scopes[0].id;
  return (
    <div ref={ref} role="radiogroup" aria-label="Search in" onKeyDown={onKeyDown} className={cn("flex flex-wrap gap-2", className)} {...props}>
      {scopes.map((s) => (
        <button key={s.id} type="button" role="radio" data-roving aria-checked={cur === s.id} tabIndex={s.id === tab ? 0 : -1} onClick={() => { if (value === undefined) setInner(s.id); onValueChange?.(s.id); }}
          className={cn("min-h-8 cursor-pointer rounded-full border px-3 text-xs font-medium", ring, cur === s.id ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted")}>
          {s.label}{s.count !== undefined && <span className="ml-1 tabular-nums text-muted-foreground">{s.count}</span>}
        </button>
      ))}
    </div>
  );
});
CmdScopeChips.displayName = "CmdScopeChips";

/* 7. Result row with highlight */
export interface CmdResultRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> { label: string; query?: string; detail?: string; icon?: React.ReactNode; active?: boolean; onSelect?: () => void }
const CmdResultRow = React.forwardRef<HTMLDivElement, CmdResultRowProps>(({ label, query = "", detail, icon, active = false, onSelect, className, ...props }, ref) => (
  <div ref={ref} role="option" aria-selected={active} onClick={onSelect} className={cn("flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm", active ? "bg-muted" : "hover:bg-muted/60", className)} {...props}>
    {icon && <span aria-hidden className="text-muted-foreground">{icon}</span>}
    <span className="min-w-0 flex-1 truncate">{cmdHighlight(label, query).map((p, i) => p.match ? <mark key={i} className="bg-transparent font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-2">{p.text}</mark> : <React.Fragment key={i}>{p.text}</React.Fragment>)}</span>
    {detail && <span className="truncate text-xs text-muted-foreground">{detail}</span>}
  </div>
));
CmdResultRow.displayName = "CmdResultRow";

/* 8. Key hint bar */
export interface CmdKeyHint { keys: readonly string[]; label: string }
export interface CmdKeyHintBarProps extends React.HTMLAttributes<HTMLElement> { hints: readonly CmdKeyHint[] }
const CmdKeyHintBar = React.forwardRef<HTMLElement, CmdKeyHintBarProps>(({ hints, className, ...props }, ref) => (
  <footer ref={ref} className={cn("flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border px-3 py-2 text-xs text-muted-foreground", className)} {...props}>
    {hints.map((h) => <span key={h.label} className="flex items-center gap-1">{h.keys.map((k) => <Kbd key={k} k={k} />)}<span>{h.label}</span></span>)}
  </footer>
));
CmdKeyHintBar.displayName = "CmdKeyHintBar";

/* 9. Skeleton rows */
export interface CmdSkeletonRowsProps extends React.HTMLAttributes<HTMLDivElement> { count?: number }
const CmdSkeletonRows = React.forwardRef<HTMLDivElement, CmdSkeletonRowsProps>(({ count = 5, className, ...props }, ref) => (
  <div ref={ref} role="status" aria-busy="true" aria-label="Loading results" className={cn("grid gap-1 px-1 py-1", className)} {...props}>
    {Array.from({ length: Math.max(0, count) }, (_, i) => (
      <div key={i} aria-hidden className="flex min-h-10 items-center gap-3 px-3">
        <span className="size-5 rounded bg-muted motion-safe:animate-pulse" />
        <span style={{ width: `${70 - (i % 3) * 15}%` }} className="h-3 rounded bg-muted motion-safe:animate-pulse" />
      </div>
    ))}
  </div>
));
CmdSkeletonRows.displayName = "CmdSkeletonRows";

/* 10. Breadcrumb */
export interface CmdBreadcrumbProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> { path: readonly string[]; onNavigate: (index: number) => void; rootLabel?: string }
const CmdBreadcrumb = React.forwardRef<HTMLElement, CmdBreadcrumbProps>(({ path, onNavigate, rootLabel = "All commands", className, ...props }, ref) => {
  const items = [rootLabel, ...path];
  return (
    <nav ref={ref} aria-label="Command path" onKeyDown={(e) => { if (e.key === "Backspace" && path.length > 0 && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); onNavigate(items.length - 2); } }} className={cn("px-3 py-2 text-xs", className)} {...props}>
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((p, i) => {
          const last = i === items.length - 1;
          return <li key={i} className="flex items-center gap-1">
            {last ? <span aria-current="page" className="font-semibold">{p}</span> : <button type="button" onClick={() => onNavigate(i - 1)} className={cn("cursor-pointer rounded px-1 text-muted-foreground hover:bg-muted hover:text-foreground", ring)}>{p}</button>}
            {!last && <span aria-hidden className="text-muted-foreground">/</span>}
          </li>;
        })}
      </ol>
    </nav>
  );
});
CmdBreadcrumb.displayName = "CmdBreadcrumb";

/* 11. Pin toggle */
export interface CmdPinToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange"> { label: string; pinned: boolean; onPinnedChange: (pinned: boolean) => void }
const CmdPinToggle = React.forwardRef<HTMLButtonElement, CmdPinToggleProps>(({ label, pinned, onPinnedChange, className, ...props }, ref) => (
  <button ref={ref} type="button" aria-pressed={pinned} aria-label={`Pin ${label}`} onClick={() => onPinnedChange(!pinned)}
    className={cn("grid size-8 cursor-pointer place-items-center rounded-md text-sm hover:bg-muted", ring, pinned ? "text-primary" : "text-muted-foreground", className)} {...props}>
    <span aria-hidden>{pinned ? "★" : "☆"}</span>
  </button>
));
CmdPinToggle.displayName = "CmdPinToggle";

/* 12. Undo toast */
export interface CmdUndoToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> { message: string; actionLabel?: string; onAction?: () => void; onDismiss?: () => void; /** Milliseconds before onDismiss. 0 keeps it open. Pauses on hover and focus. */ duration?: number }
const CmdUndoToast = React.forwardRef<HTMLDivElement, CmdUndoToastProps>(({ message, actionLabel = "Undo", onAction, onDismiss, duration = 6000, className, onMouseEnter, onMouseLeave, onFocus, onBlur, ...props }, ref) => {
  const [paused, setPaused] = React.useState(false);
  const dismiss = React.useRef(onDismiss);
  dismiss.current = onDismiss;
  React.useEffect(() => {
    if (duration <= 0 || paused) return;
    const id = setTimeout(() => dismiss.current?.(), duration);
    return () => clearTimeout(id);
  }, [duration, paused, message]);
  return (
    <div ref={ref} role="status" onMouseEnter={(e) => { setPaused(true); onMouseEnter?.(e); }} onMouseLeave={(e) => { setPaused(false); onMouseLeave?.(e); }} onFocus={(e) => { setPaused(true); onFocus?.(e); }} onBlur={(e) => { setPaused(false); onBlur?.(e); }}
      className={cn("flex w-80 items-center gap-3 rounded-xl border border-border bg-popover px-4 py-3 text-sm text-popover-foreground shadow-lg", className)} {...props}>
      <span className="min-w-0 flex-1">{message}</span>
      {onAction && <button type="button" onClick={onAction} className={cn("min-h-8 cursor-pointer rounded-md px-2 font-medium text-primary hover:bg-muted", ring)}>{actionLabel}</button>}
      {onDismiss && <button type="button" aria-label="Dismiss" onClick={onDismiss} className={cn("size-8 cursor-pointer rounded-md text-xs text-muted-foreground hover:bg-muted", ring)}>✕</button>}
    </div>
  );
});
CmdUndoToast.displayName = "CmdUndoToast";

export { CmdGroupHeading, CmdRecentRow, CmdArgInput, CmdEmptyResults, CmdActionPreview, CmdScopeChips, CmdResultRow, CmdKeyHintBar, CmdSkeletonRows, CmdBreadcrumb, CmdPinToggle, CmdUndoToast };
