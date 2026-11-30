"use client";

import * as React from "react";
import { PrefA11yOptions, PrefConnectedAppRow, PrefDataExportCard, PrefDeleteAccountCard, PrefLocaleRow, PrefPhotoCard, PrefQuietHours, PrefSessionRow, PrefShortcutRow, PrefStorageRow, PrefThemePicker, PrefTwoFactorSteps, type PrefExportStatus, type PrefQuietHoursValue } from "@goatui/react";

/** Swatches are data. Dark uses neutral near-black, no blue tint. */
const THEMES = [{ id: "light", label: "Light", swatches: ["#ffffff", "#f4f4f5", "#171717"] }, { id: "dark", label: "Dark", swatches: ["#0b0b0b", "#1a1a1a", "#fafafa"] }, { id: "jet", label: "Jet black", swatches: ["#000000", "#141414", "#e5e5e5"] }];

function LocaleDemo() {
  const [l, setL] = React.useState("en");
  const [r, setR] = React.useState("IN");
  return <div className="max-w-md"><PrefLocaleRow language={l} region={r} onLanguageChange={setL} onRegionChange={setR} languages={[{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }, { value: "te", label: "Telugu" }]} regions={[{ value: "IN", label: "India" }, { value: "US", label: "United States" }]} preview={r === "IN" ? "Dates look like 29/11/2026. Numbers look like 12,34,567." : "Dates look like 11/29/2026. Numbers look like 1,234,567."} /></div>;
}
function ShortcutDemo() {
  const [c, setC] = React.useState("Ctrl+K");
  return <div className="max-w-md divide-y divide-border"><PrefShortcutRow label="Open search" combo={c} onRebind={setC} onReset={() => setC("Ctrl+K")} /><PrefShortcutRow label="Go home" combo="G" onRebind={() => {}} conflict="G is already used by Go to inbox." /></div>;
}
function QuietDemo() {
  const [v, setV] = React.useState<PrefQuietHoursValue>({ enabled: true, start: "22:00", end: "07:00" });
  return <div className="max-w-md"><PrefQuietHours value={v} onChange={setV} /></div>;
}
function ExportDemo() {
  const [s, setS] = React.useState<PrefExportStatus>("idle");
  return <PrefDataExportCard status={s} onRequest={() => setS("pending")} downloadHref="#" note={s === "pending" ? "Requested just now" : undefined} />;
}
function TwoFactorDemo() {
  const [ok, setOk] = React.useState(false);
  const [err, setErr] = React.useState<string | undefined>();
  return <PrefTwoFactorSteps secret="JBSW Y3DP EHPK 3PXP" verified={ok} error={err} onVerify={(c) => { if (c === "123456") { setOk(true); setErr(undefined); } else setErr("That code did not work. Try 123456 in this demo."); }} recoveryCodes={["a1b2-c3d4", "e5f6-g7h8", "i9j0-k1l2", "m3n4-o5p6"]} />;
}
function A11yDemo() {
  const [o, setO] = React.useState([{ id: "motion", label: "Reduce motion", description: "Fewer animations and transitions.", checked: true }, { id: "contrast", label: "High contrast", description: "Stronger borders and text.", checked: false }, { id: "links", label: "Underline links", checked: false }]);
  return <PrefA11yOptions options={o} onChange={(id, checked) => setO((x) => x.map((i) => (i.id === id ? { ...i, checked } : i)))} />;
}

/** Demos keyed by docs slug: settings and preferences extras. */
export const GALLERY_DEMOS_L: Record<string, () => React.ReactElement> = {
  "pref-theme-picker": () => <PrefThemePicker options={THEMES} defaultValue="dark" />,
  "pref-locale-row": () => <LocaleDemo />,
  "pref-shortcut-row": () => <ShortcutDemo />,
  "pref-quiet-hours": () => <QuietDemo />,
  "pref-data-export-card": () => <ExportDemo />,
  "pref-connected-app-row": () => <div className="max-w-md divide-y divide-border"><PrefConnectedAppRow name="Calendar Sync" scopes={["Read events", "Write events"]} connected="Connected Oct 12" onRevoke={() => {}} /><PrefConnectedAppRow name="Notes Export" connected="Connected Aug 3" onRevoke={() => {}} /></div>,
  "pref-session-row": () => <div className="max-w-md divide-y divide-border"><PrefSessionRow current device="MacBook Pro" location="Hyderabad" lastActive="Active now" onSignOut={() => {}} /><PrefSessionRow device="iPhone 15" location="Pune" lastActive="2 days ago" onSignOut={() => {}} /></div>,
  "pref-two-factor-steps": () => <TwoFactorDemo />,
  "pref-photo-card": () => <PrefPhotoCard src="https://placehold.co/400x400/1a1a1a/fafafa?text=Maya" onSave={() => {}} onRemove={() => {}} />,
  "pref-delete-account-card": () => <PrefDeleteAccountCard confirmText="delete maya" onDelete={() => {}} />,
  "pref-a11y-options": () => <A11yDemo />,
  "pref-storage-row": () => <div className="grid gap-2"><PrefStorageRow used={2_500_000_000} total={10_000_000_000} onManage={() => {}} segments={[{ id: "p", label: "Photos", bytes: 1_500_000_000 }, { id: "d", label: "Docs", bytes: 700_000_000 }, { id: "o", label: "Other", bytes: 300_000_000 }]} /><PrefStorageRow label="Backups" used={9_400_000_000} total={10_000_000_000} /></div>,
};
