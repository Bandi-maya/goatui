"use client";

import * as React from "react";
import { NoteBacklinkRow, NoteCallout, NoteCard, NoteCheckRow, NoteCodeBlock, NoteDiffRow, NoteFigure, NoteLinkBlock, NoteMentionList, NoteReminderChip, NoteTagInput, NoteToggleBlock } from "@goatui/react";

const PEOPLE = [{ id: "1", name: "Ana Lu", handle: "ana" }, { id: "2", name: "Ben Ortiz", handle: "ben" }, { id: "3", name: "Dana Ray", handle: "dray" }];
const DAY = 86_400_000;

function CardDemo() {
  const [pinned, setPinned] = React.useState(true);
  return <div className="max-w-sm"><NoteCard title="Trip plan" excerpt="Flights, stays and a rough list of places to see in Kyoto." tags={["travel", "2026", "kyoto", "budget"]} updated="2h ago" pinned={pinned} onPinChange={setPinned} onOpen={() => {}} /></div>;
}
function CheckDemo() {
  const [items, setItems] = React.useState([{ t: "Book flights", c: true }, { t: "Reserve hotel", c: false }, { t: "Pack charger", c: false }]);
  const move = (i: number, d: -1 | 1) => setItems((a) => { const j = i + d; if (j < 0 || j >= a.length) return a; const n = [...a]; [n[i], n[j]] = [n[j], n[i]]; return n; });
  return <div className="max-w-sm">{items.map((it, i) => <NoteCheckRow key={it.t} text={it.t} checked={it.c} onCheckedChange={(c) => setItems((a) => a.map((x, j) => (j === i ? { ...x, c } : x)))} onMove={(d) => move(i, d)} />)}</div>;
}
function TagDemo() {
  const [tags, setTags] = React.useState(["travel", "ideas"]);
  return <div className="max-w-sm"><NoteTagInput tags={tags} onChange={setTags} /></div>;
}
function MentionDemo() {
  const [q, setQ] = React.useState("an");
  const [picked, setPicked] = React.useState("");
  return <div className="grid gap-2"><input aria-label="Mention query" value={q} onChange={(e) => setQ(e.target.value)} className="h-9 w-64 rounded-md border border-input bg-background px-2 text-sm" /><NoteMentionList people={PEOPLE} query={q} onSelect={(p) => setPicked(p.name)} /><p className="text-xs text-muted-foreground">{picked ? `Picked ${picked}` : "Press Enter on the list to pick."}</p></div>;
}

/** Demos keyed by docs slug: notes and rich text editing. */
export const GALLERY_DEMOS_O: Record<string, () => React.ReactElement> = {
  "note-card": () => <CardDemo />,
  "note-check-row": () => <CheckDemo />,
  "note-callout": () => <div className="grid max-w-md gap-2"><NoteCallout tone="info" title="Heads up">Notes sync every few seconds.</NoteCallout><NoteCallout tone="tip" title="Tip">Type / for blocks.</NoteCallout><NoteCallout tone="success" title="Saved">All changes are stored.</NoteCallout><NoteCallout tone="warning" title="Offline">Changes will sync later.</NoteCallout><NoteCallout tone="danger" title="Conflict">Two edits clash.</NoteCallout></div>,
  "note-link-block": () => <div className="max-w-md"><NoteLinkBlock href="https://www.example.com/guides/kyoto" title="Kyoto in four days" description="A relaxed route through temples, markets and quiet streets." onRemove={() => {}} /></div>,
  "note-mention-list": () => <MentionDemo />,
  "note-diff-row": () => <div className="max-w-xl"><NoteDiffRow before="Book flights for the first week of May and reserve a hotel near the station." after="Book flights for the second week of May and reserve a ryokan near the river." author="Ana Lu" time="Today, 4:10 PM" onRestore={() => {}} /></div>,
  "note-tag-input": () => <TagDemo />,
  "note-backlink-row": () => <div className="max-w-md divide-y divide-border"><NoteBacklinkRow title="Trip plan" snippet="Day two: see the Kyoto gardens and the market." term="Kyoto" mentions={3} onOpen={() => {}} /><NoteBacklinkRow title="Budget" snippet="Rail pass for Kyoto and Osaka." term="kyoto" mentions={1} onOpen={() => {}} /></div>,
  "note-figure": () => <div className="grid max-w-sm gap-4"><NoteFigure src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='160'%3E%3Crect width='400' height='160' fill='%23555'/%3E%3C/svg%3E" alt="Grey placeholder" caption="Figure 1. Placeholder" /><NoteFigure src="data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='100'%3E%3Crect width='400' height='100' fill='%23777'/%3E%3C/svg%3E" caption="Missing alt text" /></div>,
  "note-code-block": () => <div className="max-w-md"><NoteCodeBlock language="ts" code={"const total = items\n  .map((i) => i.price)\n  .reduce((a, b) => a + b, 0);"} onCopy={() => {}} /></div>,
  "note-toggle-block": () => <div className="max-w-md"><NoteToggleBlock title="Packing details" defaultOpen>Charger, adapter, a light jacket and a spare memory card.</NoteToggleBlock></div>,
  "note-reminder-chip": () => { const n = Date.now(); return <div className="flex flex-wrap gap-2"><NoteReminderChip due={new Date(n - 2 * DAY)} onClear={() => {}} /><NoteReminderChip due={new Date(n)} /><NoteReminderChip due={new Date(n + 2 * DAY)} /><NoteReminderChip due={new Date(n + 9 * DAY)} onClear={() => {}} /></div>; },
};
