import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SetupChecklistLauncher, FeatureCoachmark, WhatsNewModal, SetupProgressRail, HotspotBeacon, TipOfTheDayCard, ShortcutCheatSheet, TutorialEmptyState, WalkthroughVideoCard, MilestoneCard, HelpSearchTeaser, FeedbackNudge, checklistProgress, dayOfYear, tipIndexForDate, resolveShortcutKey, filterShortcutGroups } from "../src/onboarding";

describe("onboarding utils", () => {
  it("computes checklist progress", () => {
    expect(checklistProgress([])).toEqual({ done: 0, total: 0, percent: 0 });
    expect(checklistProgress([{ done: true }, {}, {}])).toEqual({ done: 1, total: 3, percent: 33 });
  });
  it("picks a stable tip per UTC day", () => {
    expect(dayOfYear(new Date("2026-01-01T00:00:00Z"))).toBe(1);
    expect(dayOfYear(new Date("2026-12-31T23:59:00Z"))).toBe(365);
    expect(tipIndexForDate(new Date("2026-01-01T12:00:00Z"), 3)).toBe(0);
    expect(tipIndexForDate(new Date("2026-01-02T12:00:00Z"), 3)).toBe(1);
    expect(tipIndexForDate(new Date("2026-01-04T12:00:00Z"), 3)).toBe(0);
    expect(tipIndexForDate(new Date(), 0)).toBe(0);
  });
  it("resolves keys and filters shortcuts", () => {
    expect(resolveShortcutKey("Mod", true)).toBe("⌘");
    expect(resolveShortcutKey("Mod", false)).toBe("Ctrl");
    expect(resolveShortcutKey("K", true)).toBe("K");
    const groups = [{ title: "Nav", shortcuts: [{ keys: ["G", "H"], label: "Go home" }] }, { title: "Edit", shortcuts: [{ keys: ["Mod", "Z"], label: "Undo" }] }];
    expect(filterShortcutGroups(groups, "")).toHaveLength(2);
    expect(filterShortcutGroups(groups, "UNDO")).toEqual([groups[1]]);
    expect(filterShortcutGroups(groups, "nav")).toEqual([groups[0]]);
    expect(filterShortcutGroups(groups, "zzz")).toEqual([]);
  });
});

describe("SetupChecklistLauncher", () => {
  const tasks = [{ id: "a", label: "Invite team", done: true }, { id: "b", label: "Connect data", description: "Pick a source" }];
  it("expands, shows progress, selects only open tasks, dismisses", async () => {
    const sel = vi.fn(), dis = vi.fn(), oc = vi.fn();
    const ref = createRef<HTMLElement>();
    render(<SetupChecklistLauncher ref={ref} tasks={tasks} onTaskSelect={sel} onDismiss={dis} onOpenChange={oc} />);
    expect(screen.getByText("1 of 2")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    const head = screen.getByRole("button", { name: /Get started/ });
    expect(head).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(head);
    expect(oc).toHaveBeenCalledWith(true);
    expect(head).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: /Connect data/ }));
    expect(sel).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: /Invite team/ })).toBeDisabled();
    expect(screen.getByText("(done)")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Dismiss checklist" }));
    expect(dis).toHaveBeenCalled();
    expect(ref.current).not.toBeNull();
  });
  it("shows done text when complete and empty text with no tasks", () => {
    const { rerender } = render(<SetupChecklistLauncher defaultOpen tasks={[{ id: "a", label: "x", done: true }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("You're all set.");
    rerender(<SetupChecklistLauncher defaultOpen tasks={[]} />);
    expect(screen.getByText("No tasks yet.")).toBeInTheDocument();
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("FeatureCoachmark", () => {
  it("renders only when open, focuses primary, Escape skips, labels last step Done", async () => {
    const skip = vi.fn(), next = vi.fn(), back = vi.fn();
    const { rerender } = render(<FeatureCoachmark open={false} title="Filters"><button>Anchor</button></FeatureCoachmark>);
    expect(screen.queryByRole("dialog")).toBeNull();
    rerender(<FeatureCoachmark open title="Filters" description="Narrow results" step={2} totalSteps={3} onNext={next} onBack={back} onSkip={skip}><button>Anchor</button></FeatureCoachmark>);
    expect(screen.getByRole("dialog", { name: "Filters" })).toHaveAttribute("aria-modal", "false");
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(back).toHaveBeenCalled();
    await userEvent.keyboard("{Escape}");
    expect(skip).toHaveBeenCalledTimes(1);
    rerender(<FeatureCoachmark open title="Filters" step={3} totalSteps={3} onNext={next}><button>Anchor</button></FeatureCoachmark>);
    expect(screen.getByRole("button", { name: "Done" })).toBeInTheDocument();
  });
});

describe("WhatsNewModal", () => {
  const slides = [{ id: "1", title: "Dark mode", description: "Easier on the eyes." }, { id: "2", title: "Shortcuts", description: "Press ? to see them." }];
  it("steps through slides, keys work, last slide finishes and closes", async () => {
    const fin = vi.fn(), oc = vi.fn();
    render(<WhatsNewModal open onOpenChange={oc} slides={slides} onFinish={fin} />);
    expect(screen.getByRole("dialog", { name: "What's new" })).toBeInTheDocument();
    expect(screen.getByText("Dark mode")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Shortcuts")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByText("Dark mode")).toBeInTheDocument();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(fin).toHaveBeenCalled();
    expect(oc).toHaveBeenCalledWith(false);
  });
  it("empty slides show a message, single slide has no dots", () => {
    const { rerender } = render(<WhatsNewModal open slides={[]} />);
    expect(screen.getByText("Nothing new right now.")).toBeInTheDocument();
    rerender(<WhatsNewModal open slides={[slides[0]]} />);
    expect(screen.getByRole("button", { name: "Got it" })).toBeInTheDocument();
    expect(document.querySelectorAll("[data-dot]")).toHaveLength(0);
  });
});

describe("SetupProgressRail", () => {
  const steps = [{ id: "a", label: "Account", status: "done" as const }, { id: "b", label: "Team", status: "skipped" as const }, { id: "c", label: "Data", description: "Connect it", status: "current" as const }, { id: "d", label: "Launch", status: "todo" as const }];
  it("shows percent, spells status, marks current, lets people go back", async () => {
    const fn = vi.fn();
    render(<SetupProgressRail steps={steps} onSelect={fn} />);
    expect(screen.getByText("25%")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[2]).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Connect it")).toBeInTheDocument();
    expect(screen.getByText("(skipped)")).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: /Team/ }));
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("handles no steps", () => {
    render(<SetupProgressRail steps={[]} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
  });
});

describe("HotspotBeacon", () => {
  it("toggles the note, Escape closes, stops pulsing when open", async () => {
    const oc = vi.fn();
    const { container } = render(<HotspotBeacon label="Export" title="Export" description="Download a CSV" onOpenChange={oc} x={30} y={40} />);
    const b = screen.getByRole("button", { name: "Export" });
    expect(b).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector(".animate-ping")).not.toBeNull();
    await userEvent.click(b);
    expect(oc).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("note")).toHaveTextContent("Download a CSV");
    expect(container.querySelector(".animate-ping")).toBeNull();
    await userEvent.keyboard("{Escape}");
    expect(b).toHaveAttribute("aria-expanded", "false");
    expect(container.firstChild).toHaveStyle({ left: "30%", top: "40%" });
  });
});

describe("TipOfTheDayCard", () => {
  const tips = [{ id: "1", title: "T1", body: "b1" }, { id: "2", title: "T2", body: "b2" }];
  it("shows the tip for the date, cycles, dismisses, reports checkbox", async () => {
    const dis = vi.fn(), dont = vi.fn();
    render(<TipOfTheDayCard tips={tips} date={new Date("2026-01-02T12:00:00Z")} onDismiss={dis} onDontShowAgainChange={dont} />);
    expect(screen.getByText("T2")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Next tip" }));
    expect(screen.getByText("T1")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(dont).toHaveBeenCalledWith(true);
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(dis).toHaveBeenCalled();
  });
  it("renders nothing without tips and hides Next for one tip", () => {
    const { container, rerender } = render(<TipOfTheDayCard tips={[]} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<TipOfTheDayCard tips={[tips[0]]} />);
    expect(screen.queryByRole("button", { name: "Next tip" })).toBeNull();
  });
});

describe("ShortcutCheatSheet", () => {
  const groups = [{ title: "Edit", shortcuts: [{ keys: ["Mod", "Z"], label: "Undo" }, { keys: ["Mod", "Shift", "Z"], label: "Redo" }] }, { title: "Nav", shortcuts: [{ keys: ["G", "H"], label: "Go home" }] }];
  it("renders platform keys and filters", async () => {
    const { rerender } = render(<ShortcutCheatSheet groups={groups} searchable />);
    expect(screen.getAllByText("Ctrl")).toHaveLength(2);
    await userEvent.type(screen.getByRole("searchbox", { name: "Filter shortcuts" }), "redo");
    expect(screen.queryByText("Undo")).toBeNull();
    expect(screen.getByText("Redo")).toBeInTheDocument();
    await userEvent.clear(screen.getByRole("searchbox"));
    await userEvent.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.getByText("No shortcuts match.")).toBeInTheDocument();
    await userEvent.clear(screen.getByRole("searchbox"));
    rerender(<ShortcutCheatSheet groups={groups} searchable mac />);
    expect(screen.getAllByText("⌘").length).toBeGreaterThan(0);
  });
});

describe("TutorialEmptyState, WalkthroughVideoCard, MilestoneCard", () => {
  it("empty state numbers steps and shows the action", () => {
    render(<TutorialEmptyState title="No projects" description="Start here" steps={[{ title: "Create", description: "Name it" }, { title: "Invite" }]} action={<button>New project</button>} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "New project" })).toBeInTheDocument();
  });
  it("empty state works with no steps", () => {
    render(<TutorialEmptyState title="Nothing" steps={[]} />);
    expect(screen.queryByRole("list")).toBeNull();
  });
  it("video card labels length and plays, shows Watched", async () => {
    const fn = vi.fn();
    render(<WalkthroughVideoCard title="Tour" duration={150} watched onPlay={fn} />);
    await userEvent.click(screen.getByRole("button", { name: "Watch Tour, 2:30" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("Watched")).toBeInTheDocument();
  });
  it("milestone announces, shares, dismisses", async () => {
    const sh = vi.fn(), dis = vi.fn();
    render(<MilestoneCard stat="100" title="100 projects" description="You did it." onShare={sh} onDismiss={dis} />);
    expect(screen.getByRole("status")).toHaveTextContent("100 projects");
    await userEvent.click(screen.getByRole("button", { name: "Share" }));
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(sh).toHaveBeenCalled();
    expect(dis).toHaveBeenCalled();
  });
});

describe("HelpSearchTeaser", () => {
  it("searches trimmed text, ignores blanks, suggestions and link", async () => {
    const s = vi.fn(), sug = vi.fn();
    render(<HelpSearchTeaser onSearch={s} onSuggestion={sug} suggestions={["Reset password"]} browseHref="/help" />);
    expect(screen.getByRole("button", { name: "Search" })).toBeDisabled();
    await userEvent.type(screen.getByRole("searchbox", { name: "Search help" }), "  billing  {Enter}");
    expect(s).toHaveBeenCalledWith("billing");
    await userEvent.click(screen.getByRole("button", { name: "Reset password" }));
    expect(sug).toHaveBeenCalledWith("Reset password");
    expect(screen.getByRole("link", { name: "Browse the help center" })).toHaveAttribute("href", "/help");
  });
});

describe("FeedbackNudge", () => {
  it("requires a rating, keys select, sends once, then thanks", async () => {
    const fn = vi.fn();
    render(<FeedbackNudge onSubmit={fn} onDismiss={() => {}} />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(screen.queryByLabelText("Comment (optional)")).toBeNull();
    screen.getByRole("radio", { name: "1, Poor" }).focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByRole("radio", { name: "3, Okay" })).toBeChecked();
    await userEvent.type(screen.getByLabelText("Comment (optional)"), "  nice  ");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith({ rating: 3, comment: "nice" });
    expect(screen.getByRole("status")).toHaveTextContent("Thanks for the feedback.");
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeInTheDocument();
  });
  it("two nudges do not share ids", () => {
    render(<><FeedbackNudge onSubmit={() => {}} /><FeedbackNudge onSubmit={() => {}} /></>);
    const ids = screen.getAllByRole("radiogroup").map((g) => g.getAttribute("aria-labelledby"));
    expect(new Set(ids).size).toBe(2);
  });
});
