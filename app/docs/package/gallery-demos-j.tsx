"use client";

import * as React from "react";
import { FeatureCoachmark, FeedbackNudge, HelpSearchTeaser, HotspotBeacon, MilestoneCard, SetupChecklistLauncher, SetupProgressRail, ShortcutCheatSheet, TipOfTheDayCard, TutorialEmptyState, WalkthroughVideoCard, WhatsNewModal, type SetupTask } from "@goatui/react";

const TIPS = [{ id: "1", title: "Search fast", body: "Press / to focus search from anywhere." }, { id: "2", title: "Drag to reorder", body: "Hold the handle and move a row." }, { id: "3", title: "Undo", body: "Press Cmd or Ctrl and Z." }];
const GROUPS = [{ title: "Edit", shortcuts: [{ keys: ["Mod", "Z"], label: "Undo" }, { keys: ["Mod", "Shift", "Z"], label: "Redo" }] }, { title: "Navigate", shortcuts: [{ keys: ["G", "H"], label: "Go home" }, { keys: ["/"], label: "Search" }] }];

function ChecklistDemo() {
  const [tasks, setTasks] = React.useState<SetupTask[]>([{ id: "a", label: "Create an account", done: true }, { id: "b", label: "Invite your team", description: "Add two people" }, { id: "c", label: "Connect data" }]);
  return <div className="max-w-sm"><SetupChecklistLauncher defaultOpen tasks={tasks} onTaskSelect={(id) => setTasks((t) => t.map((x) => (x.id === id ? { ...x, done: true } : x)))} /></div>;
}
function CoachmarkDemo() {
  const [step, setStep] = React.useState(1);
  const [open, setOpen] = React.useState(true);
  return (
    <div className="grid min-h-48 place-items-start gap-3">
      <FeatureCoachmark open={open} title="Filters" description="Narrow the list by status or owner." step={step} totalSteps={3} onBack={step > 1 ? () => setStep(step - 1) : undefined} onNext={() => (step === 3 ? setOpen(false) : setStep(step + 1))} onSkip={() => setOpen(false)}>
        <button type="button" className="rounded-md border border-border px-3 py-1.5 text-sm">Filters</button>
      </FeatureCoachmark>
      {!open && <button type="button" className="text-sm underline" onClick={() => { setStep(1); setOpen(true); }}>Replay tour</button>}
    </div>
  );
}
function WhatsNewDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" className="rounded-md border border-border px-3 py-1.5 text-sm" onClick={() => setOpen(true)}>What's new</button>
      <WhatsNewModal open={open} onOpenChange={setOpen} slides={[{ id: "1", title: "Dark mode", description: "Easier on the eyes at night." }, { id: "2", title: "Shortcuts", description: "Press ? anywhere to see them all." }, { id: "3", title: "Faster search", description: "Results as you type." }]} />
    </>
  );
}

/** Demos keyed by docs slug: onboarding and product education. */
export const GALLERY_DEMOS_J: Record<string, () => React.ReactElement> = {
  "setup-checklist-launcher": () => <ChecklistDemo />,
  "feature-coachmark": () => <CoachmarkDemo />,
  "whats-new-modal": () => <WhatsNewDemo />,
  "setup-progress-rail": () => <div className="max-w-xs"><SetupProgressRail onSelect={() => {}} steps={[{ id: "a", label: "Account", status: "done" }, { id: "b", label: "Team", status: "skipped" }, { id: "c", label: "Data", description: "Connect a source", status: "current" }, { id: "d", label: "Launch", status: "todo" }]} /></div>,
  "hotspot-beacon": () => <div className="relative h-32 max-w-sm rounded-lg border border-border"><HotspotBeacon label="Export" title="Export" description="Download this view as a CSV." x={60} y={45} /></div>,
  "tip-of-the-day-card": () => <div className="max-w-sm"><TipOfTheDayCard tips={TIPS} onDontShowAgainChange={() => {}} onDismiss={() => {}} /></div>,
  "shortcut-cheat-sheet": () => <div className="max-w-md"><ShortcutCheatSheet searchable groups={GROUPS} /></div>,
  "tutorial-empty-state": () => <TutorialEmptyState title="No projects yet" description="Three steps and you are running." steps={[{ title: "Create a project", description: "Give it a name." }, { title: "Invite your team" }, { title: "Ship the first task" }]} action={<button type="button" className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground">New project</button>} />,
  "walkthrough-video-card": () => <div className="max-w-sm"><WalkthroughVideoCard title="Product tour" description="Learn the basics in under three minutes." duration={150} onPlay={() => {}} /></div>,
  "milestone-card": () => <div className="max-w-sm"><MilestoneCard stat="100" title="100 projects created" description="That is a lot of shipping." onShare={() => {}} onDismiss={() => {}} /></div>,
  "help-search-teaser": () => <div className="max-w-md"><HelpSearchTeaser onSearch={() => {}} suggestions={["Reset password", "Invite a teammate", "Export data"]} browseHref="#" /></div>,
  "feedback-nudge": () => <div className="max-w-sm"><FeedbackNudge onSubmit={() => {}} onDismiss={() => {}} /></div>,
};
