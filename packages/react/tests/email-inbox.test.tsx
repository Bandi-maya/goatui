import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MessageListRow, LabelChipSet, ThreadCollapsedReplyRow, AttachmentChipRowHx as AttachmentChipRow, RecipientTokenField, PrioritySenderStar, BulkSelectToolbar, SignaturePreviewCard, FollowUpNudgeChip, UnsubscribeSuggestionBar, SmartReplyChips, OutOfOfficeBannerHx as OutOfOfficeBanner} from "../src";

describe("MessageListRow", () => {
  it("marks unread in text, shows snippet and opens", () => {
    const f = vi.fn();
    const { rerender } = render(<MessageListRow sender="Maya" subject="Lunch?" snippet="Are you free" time="9:41 AM" unread hasAttachment starred onOpen={f} />);
    expect(screen.getByText("Unread,")).toBeInTheDocument();
    expect(screen.getByText("Are you free")).toBeInTheDocument();
    expect(screen.getByLabelText("Has attachment")).toBeInTheDocument();
    expect(screen.getByLabelText("Starred")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalled();
    rerender(<MessageListRow sender="Maya" subject="Lunch?" time="9:41 AM" selected />);
    expect(screen.queryByText("Unread,")).toBeNull();
    expect(screen.getByRole("button")).toHaveAttribute("aria-current", "true");
  });
});

describe("LabelChipSet", () => {
  it("shows chips and a +N overflow", () => {
    render(<LabelChipSet labels={[{ id: "a", name: "Work" }, { id: "b", name: "Travel" }, { id: "c", name: "Bills" }, { id: "d", name: "Home" }, { id: "e", name: "Kids" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByText("+2")).toBeInTheDocument();
  });
});

describe("ThreadCollapsedReplyRow", () => {
  it("words the hidden messages and toggles", () => {
    const f = vi.fn();
    const { rerender } = render(<ThreadCollapsedReplyRow count={3} people={["Sam", "Priya", "Lee"]} onToggle={f} />);
    expect(screen.getByRole("button")).toHaveTextContent("Show 3 earlier messages from Sam and 2 others");
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalled();
    rerender(<ThreadCollapsedReplyRow count={1} people={["Sam"]} expanded />);
    expect(screen.getByRole("button")).toHaveTextContent("Hide 1 earlier message from Sam");
  });
});

describe("AttachmentChipRow", () => {
  it("opens and removes by id", () => {
    const o = vi.fn(); const r = vi.fn();
    render(<AttachmentChipRow files={[{ id: "1", name: "plan.pdf", size: "2.4 MB" }]} onOpen={o} onRemove={r} />);
    expect(screen.getByText("PDF")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open plan.pdf" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove plan.pdf" }));
    expect(o).toHaveBeenCalledWith("1"); expect(r).toHaveBeenCalledWith("1");
  });
});

describe("RecipientTokenField", () => {
  it("adds on Enter and comma, removes on backspace, flags invalid", () => {
    const a = vi.fn(); const r = vi.fn();
    const { rerender } = render(<RecipientTokenField recipients={["sam@x.co", "oops"]} input="lee@x.co" onInputChange={() => {}} onAdd={a} onRemove={r} />);
    expect(screen.getByText("Invalid")).toBeInTheDocument();
    const input = screen.getByRole("textbox", { name: "To" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(a).toHaveBeenCalledWith("lee@x.co");
    fireEvent.keyDown(input, { key: "," });
    expect(a).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByRole("button", { name: "Remove sam@x.co" }));
    expect(r).toHaveBeenCalledWith("sam@x.co");
    rerender(<RecipientTokenField recipients={["sam@x.co", "oops"]} input="" onInputChange={() => {}} onAdd={a} onRemove={r} />);
    fireEvent.keyDown(screen.getByRole("textbox", { name: "To" }), { key: "Backspace" });
    expect(r).toHaveBeenLastCalledWith("oops");
  });
  it("adds on blur and ignores empty input", () => {
    const a = vi.fn();
    const { rerender } = render(<RecipientTokenField recipients={[]} input="a@b.co," onInputChange={() => {}} onAdd={a} onRemove={() => {}} />);
    fireEvent.blur(screen.getByRole("textbox"));
    expect(a).toHaveBeenCalledWith("a@b.co");
    a.mockClear();
    rerender(<RecipientTokenField recipients={[]} input="  " onInputChange={() => {}} onAdd={a} onRemove={() => {}} />);
    fireEvent.blur(screen.getByRole("textbox"));
    expect(a).not.toHaveBeenCalled();
  });
});

describe("PrioritySenderStar", () => {
  it("toggles with a clear name", () => {
    const f = vi.fn();
    const { rerender } = render(<PrioritySenderStar sender="Maya" starred={false} onStarredChange={f} showText />);
    fireEvent.click(screen.getByRole("button", { name: "Mark Maya as priority sender" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<PrioritySenderStar sender="Maya" starred onStarredChange={f} showText />);
    expect(screen.getByRole("button", { name: "Remove Maya from priority senders" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Priority")).toBeInTheDocument();
  });
});

describe("BulkSelectToolbar", () => {
  it("shows counts, disables actions with none selected and toggles all", () => {
    const a = vi.fn(); const t = vi.fn(); const c = vi.fn();
    const actions = [{ id: "archive", label: "Archive" }, { id: "delete", label: "Delete", destructive: true }];
    const { rerender } = render(<BulkSelectToolbar selected={0} total={5} actions={actions} onAction={a} onToggleAll={t} onClear={c} />);
    expect(screen.getByText("None selected")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Archive" })).toBeDisabled();
    fireEvent.click(screen.getByRole("checkbox", { name: "Select all" }));
    expect(t).toHaveBeenCalled();
    rerender(<BulkSelectToolbar selected={2} total={5} actions={actions} onAction={a} onToggleAll={t} onClear={c} />);
    expect(screen.getByText("2 of 5 selected")).toBeInTheDocument();
    expect((screen.getByRole("checkbox", { name: "Select all" }) as HTMLInputElement).indeterminate).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(a).toHaveBeenCalledWith("delete");
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(c).toHaveBeenCalled();
  });
});

describe("SignaturePreviewCard", () => {
  it("shows the signature lines and edit", () => {
    const f = vi.fn();
    render(<SignaturePreviewCard name="Maya Bandi" role="Design lead" company="Goat Labs" phone="+91 99999 00000" email="maya@goatlabs.example" onEdit={f} />);
    expect(screen.getByText("Design lead, Goat Labs")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit signature" }));
    expect(f).toHaveBeenCalled();
  });
});

describe("FollowUpNudgeChip", () => {
  it("words the days and fires actions", () => {
    const f = vi.fn(); const d = vi.fn();
    const { rerender } = render(<FollowUpNudgeChip days={3} onFollowUp={f} onDismiss={d} />);
    expect(screen.getByRole("status")).toHaveTextContent("No reply in 3 days");
    fireEvent.click(screen.getByRole("button", { name: "Follow up" }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(f).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    rerender(<FollowUpNudgeChip days={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("No reply in 1 day");
  });
});

describe("UnsubscribeSuggestionBar", () => {
  it("shows the numbers and actions", () => {
    const u = vi.fn(); const k = vi.fn();
    render(<UnsubscribeSuggestionBar sender="DealsDaily" count={42} openRate={3} onUnsubscribe={u} onKeep={k} />);
    expect(screen.getByText("42 messages this month, you opened 3%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Unsubscribe" }));
    fireEvent.click(screen.getByRole("button", { name: "Keep" }));
    expect(u).toHaveBeenCalled(); expect(k).toHaveBeenCalled();
  });
});

describe("SmartReplyChips", () => {
  it("picks a reply", () => {
    const f = vi.fn();
    render(<SmartReplyChips replies={["Sounds good", "Can we do 3 PM?"]} onPick={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Can we do 3 PM?" }));
    expect(f).toHaveBeenCalledWith("Can we do 3 PM?");
  });
});

describe("OutOfOfficeBanner", () => {
  it("says until when and fires edit and end", () => {
    const e = vi.fn(); const n = vi.fn();
    render(<OutOfOfficeBanner until="Mon, Dec 16" message="Back soon" onEdit={e} onEnd={n} />);
    expect(screen.getByText("Until Mon, Dec 16 · Back soon")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.click(screen.getByRole("button", { name: "Turn off" }));
    expect(e).toHaveBeenCalled(); expect(n).toHaveBeenCalled();
  });
});
