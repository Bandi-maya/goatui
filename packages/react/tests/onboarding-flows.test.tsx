import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  WelcomeChecklist,
  ProductTourCard,
  SetupProgressStepper,
  PermissionRequestCard,
  FeatureAnnouncementModal,
  EmptyInboxState,
  EmptySearchState,
  NoResultsState,
  UpgradeNudge,
  SkeletonContentSwap,
  CoachMarks,
  WhatsNewPanel,
} from "../src";

describe("WelcomeChecklist", () => {
  it("shows progress and toggles tasks to the celebration strip", () => {
    const onToggle = vi.fn();
    render(<WelcomeChecklist userName="Aarav" onToggle={onToggle} />);
    expect(screen.getByText("Welcome, Aarav")).toBeInTheDocument();
    expect(screen.getByText("1 of 4 starter tasks done.")).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", { name: 'Mark "Start your first project" done' }));
    expect(onToggle).toHaveBeenCalledWith("project", true);
    fireEvent.click(screen.getByRole("checkbox", { name: 'Mark "Invite a teammate" done' }));
    fireEvent.click(screen.getByRole("checkbox", { name: 'Mark "Take the product tour" done' }));
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText(/All set/)).toBeInTheDocument();
  });
});

describe("ProductTourCard", () => {
  it("steps through and finishes", () => {
    const onStepChange = vi.fn();
    const onDone = vi.fn();
    render(<ProductTourCard onStepChange={onStepChange} onDone={onDone} />);
    expect(screen.getByRole("dialog", { name: "Tour step 1 of 3" })).toBeInTheDocument();
    expect(screen.getByText("Find anything fast")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onStepChange).toHaveBeenCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Finish" }));
    expect(onDone).toHaveBeenCalledTimes(1);
  });
  it("skips", () => {
    const onSkip = vi.fn();
    render(<ProductTourCard onSkip={onSkip} />);
    fireEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});


describe("PermissionRequestCard", () => {
  it("expands the rationale and answers", () => {
    const onAllow = vi.fn();
    const onLater = vi.fn();
    render(<PermissionRequestCard onAllow={onAllow} onLater={onLater} />);
    const why = screen.getByRole("button", { name: /Why we ask/ });
    expect(why).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(why);
    expect(screen.getByText(/delivered by your browser/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Allow" }));
    expect(onAllow).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Maybe later" }));
    expect(onLater).toHaveBeenCalledTimes(1);
  });
});

describe("FeatureAnnouncementModal", () => {
  it("renders when open and fires actions", () => {
    const onClose = vi.fn();
    const onTry = vi.fn();
    render(<FeatureAnnouncementModal open onClose={onClose} onTry={onTry} />);
    expect(screen.getByRole("dialog", { name: "A faster, tidier workspace" })).toBeInTheDocument();
    expect(screen.getByText("New in 2.4")).toBeInTheDocument();
    expect(screen.getByText("Group tasks into sections")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try it now" }));
    expect(onTry).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });
  it("renders nothing when closed", () => {
    const { container } = render(<FeatureAnnouncementModal open={false} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("EmptyInboxState", () => {
  it("shows stats and the action", () => {
    const onAction = vi.fn();
    render(<EmptyInboxState actionLabel="Back to dashboard" onAction={onAction} />);
    expect(screen.getByText("Inbox zero")).toBeInTheDocument();
    expect(screen.getByText("cleared today")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Back to dashboard" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});

describe("EmptySearchState", () => {
  it("selects and removes terms", () => {
    const onSelect = vi.fn();
    const onRemoveRecent = vi.fn();
    render(<EmptySearchState onSelect={onSelect} onRemoveRecent={onRemoveRecent} />);
    fireEvent.click(screen.getByRole("button", { name: "design tokens" }));
    expect(onSelect).toHaveBeenCalledWith("design tokens");
    fireEvent.click(screen.getByRole("button", { name: 'Remove "design tokens" from recent' }));
    expect(onRemoveRecent).toHaveBeenCalledWith("design tokens");
    fireEvent.click(screen.getByRole("button", { name: /Billing/ }));
    expect(onSelect).toHaveBeenCalledWith("Billing");
  });
});

describe("NoResultsState", () => {
  it("echoes the query and suggests alternatives", () => {
    const onSuggestion = vi.fn();
    const onClearFilters = vi.fn();
    render(<NoResultsState query="invcie" onSuggestion={onSuggestion} onClearFilters={onClearFilters} />);
    expect(screen.getByText(/Nothing matches/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "invoices" }));
    expect(onSuggestion).toHaveBeenCalledWith("invoices");
    fireEvent.click(screen.getByRole("button", { name: /Clear filters/ }));
    expect(onClearFilters).toHaveBeenCalledTimes(1);
  });
});

describe("UpgradeNudge", () => {
  it("shows usage and upgrades", () => {
    const onUpgrade = vi.fn();
    render(<UpgradeNudge used={8} limit={10} onUpgrade={onUpgrade} />);
    expect(screen.getByText(/8 of 10 projects used/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "80");
    fireEvent.click(screen.getByRole("button", { name: "Upgrade to Pro" }));
    expect(onUpgrade).toHaveBeenCalledTimes(1);
  });
});

describe("SkeletonContentSwap", () => {
  it("swaps skeleton for content", async () => {
    const { rerender } = render(<SkeletonContentSwap loading />);
    expect(screen.getByTestId("skeleton-swap-placeholder")).toBeInTheDocument();
    rerender(
      <SkeletonContentSwap loading={false}>
        <p>Real content</p>
      </SkeletonContentSwap>
    );
    await waitFor(() => expect(screen.getByText("Real content")).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByTestId("skeleton-swap-placeholder")).not.toBeInTheDocument());
  });
});

describe("CoachMarks", () => {
  it("walks the marks and finishes", async () => {
    const onMarkChange = vi.fn();
    const onDone = vi.fn();
    render(<CoachMarks onMarkChange={onMarkChange} onDone={onDone} />);
    expect(screen.getByRole("dialog", { name: /Tip 1 of 2/ })).toBeInTheDocument();
    expect(screen.getByText("Compose here")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onMarkChange).toHaveBeenCalledWith(1);
    await waitFor(() => expect(screen.getByText("Filter the noise")).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(onDone).toHaveBeenCalledTimes(1);
  });
  it("renders nothing when closed", () => {
    const { container } = render(<CoachMarks open={false} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("WhatsNewPanel", () => {
  it("tracks unread and marks all read", () => {
    const onOpenItem = vi.fn();
    const onMarkAllRead = vi.fn();
    render(<WhatsNewPanel onOpenItem={onOpenItem} onMarkAllRead={onMarkAllRead} />);
    expect(screen.getByText("2 new")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Sections for boards/ }));
    expect(onOpenItem).toHaveBeenCalledWith("i1");
    expect(screen.getByText("1 new")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(onMarkAllRead).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/^\d+ new$/)).not.toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  it("shows status and fires the current-step action", () => {
    const onAction = vi.fn();
    render(<SetupProgressStepper onAction={onAction} />);
    expect(screen.getByText("2/4 done")).toBeInTheDocument();
    expect(screen.getByText("Add billing details")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add billing" }));
    expect(onAction).toHaveBeenCalledWith("billing");
  });
});
