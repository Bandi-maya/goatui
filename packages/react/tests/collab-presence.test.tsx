import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PresenceAvatarStack, ViewerStrip, LiveCursorTag, FieldTypingIndicator, EditLockBanner, ConflictDiffCard, GroupedEditFeedRow, ResolveCommentRow, VersionRestoreCard, SharePermissionRow, FollowUserButton, SyncStatusPill } from "../src";

describe("PresenceAvatarStack", () => {
  it("caps avatars and counts the rest", () => {
    const users = ["A B", "C D", "E F", "G H", "I J"].map((name, i) => ({ id: String(i), name }));
    render(<PresenceAvatarStack users={users} max={3} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(screen.getByText("+2")).toBeInTheDocument();
    expect(screen.getByRole("list")).toHaveAccessibleName("5 people here");
    expect(screen.getByText("AB")).toBeInTheDocument();
  });
  it("marks away users", () => {
    render(<PresenceAvatarStack users={[{ id: "1", name: "Sam Lee", online: false }]} />);
    expect(screen.getByLabelText("Sam Lee, away")).toBeInTheDocument();
  });
});

describe("ViewerStrip", () => {
  it("lists names and overflow", () => {
    render(<ViewerStrip viewers={["Maya", "Sam", "Ana", "Dev"]} self="Maya" />);
    expect(screen.getByRole("status")).toHaveTextContent("You, Sam, Ana and 1 other viewing");
  });
  it("handles alone and nobody", () => {
    const { rerender } = render(<ViewerStrip viewers={["Maya"]} self="Maya" />);
    expect(screen.getByRole("status")).toHaveTextContent("Only you are viewing");
    rerender(<ViewerStrip viewers={[]} />);
    expect(screen.getByRole("status")).toHaveTextContent("No one else is viewing");
    rerender(<ViewerStrip viewers={["Sam"]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Sam is viewing");
  });
});

describe("LiveCursorTag", () => {
  it("positions with a transform and names itself", () => {
    render(<LiveCursorTag name="Sam" x={20} y={10} />);
    const el = screen.getByRole("img", { name: "Sam's cursor" });
    expect(el.style.transform).toBe("translate(20px, 10px)");
    expect(el).toHaveClass("absolute");
  });
});

describe("FieldTypingIndicator", () => {
  it("phrases one, two and many", () => {
    const { rerender } = render(<FieldTypingIndicator names={[]} />);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    rerender(<FieldTypingIndicator names={["Sam"]} />);
    expect(screen.getByText("Sam is typing")).toBeInTheDocument();
    rerender(<FieldTypingIndicator names={["Sam", "Ana"]} />);
    expect(screen.getByText("Sam and Ana are typing")).toBeInTheDocument();
    rerender(<FieldTypingIndicator names={["Sam", "Ana", "Dev"]} />);
    expect(screen.getByText("Sam and 2 others are typing")).toBeInTheDocument();
  });
});

describe("EditLockBanner", () => {
  it("offers the right action for the viewer", () => {
    const ask = vi.fn(), rel = vi.fn();
    const { rerender } = render(<EditLockBanner lockedBy="Sam" onRequestAccess={ask} onRelease={rel} />);
    fireEvent.click(screen.getByRole("button", { name: "Request access" }));
    expect(ask).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Release lock" })).toBeNull();
    rerender(<EditLockBanner lockedBy="Sam" mine onRequestAccess={ask} onRelease={rel} />);
    fireEvent.click(screen.getByRole("button", { name: "Release lock" }));
    expect(rel).toHaveBeenCalled();
    expect(screen.getByText("You are editing. Others can only view.")).toBeInTheDocument();
  });
});

describe("ConflictDiffCard", () => {
  it("resolves by choosing a side", () => {
    const f = vi.fn();
    const { rerender } = render(<ConflictDiffCard field="Title" mine="A" theirs="B" theirAuthor="Sam" onResolve={f} />);
    expect(screen.getByText("Needs a choice")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: /Sam's version/ }));
    expect(f).toHaveBeenCalledWith("theirs");
    rerender(<ConflictDiffCard field="Title" mine="A" theirs="B" theirAuthor="Sam" value="mine" onResolve={f} />);
    expect(screen.getByText("Resolved")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /Your version/ })).toBeChecked();
  });
});

describe("GroupedEditFeedRow", () => {
  it("expands grouped edits only when there are some", () => {
    const { rerender } = render(<GroupedEditFeedRow author="Sam" action="edited" target="Budget" count={3} time="2m" edits={["a", "b", "c"]} />);
    expect(screen.getByText("3 times")).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Show 3 edits" });
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("b")).toBeInTheDocument();
    rerender(<GroupedEditFeedRow author="Sam" action="edited" target="Budget" count={1} time="2m" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("ResolveCommentRow", () => {
  it("toggles resolution and strikes resolved text", () => {
    const f = vi.fn();
    const { rerender } = render(<ResolveCommentRow author="Sam" text="Fix" time="1h" resolved={false} onResolvedChange={f} replies={1} />);
    expect(screen.getByText("1 reply")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Resolve comment by Sam" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<ResolveCommentRow author="Sam" text="Fix" time="1h" resolved onResolvedChange={f} />);
    expect(screen.getByText("Fix")).toHaveClass("line-through");
    fireEvent.click(screen.getByRole("button", { name: "Reopen comment by Sam" }));
    expect(f).toHaveBeenLastCalledWith(false);
  });
});

describe("VersionRestoreCard", () => {
  it("focuses Cancel first and closes on Escape", () => {
    const go = vi.fn(), no = vi.fn();
    render(<VersionRestoreCard version="Draft 4" savedAt="Nov 28" savedBy="Maya" editsSince={12} onRestore={go} onCancel={no} />);
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
    expect(screen.getByText(/12 edits made since/)).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("alertdialog"), { key: "Escape" });
    expect(no).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Restore" }));
    expect(go).toHaveBeenCalled();
  });
  it("says so when nothing changed", () => {
    render(<VersionRestoreCard version="v" savedAt="x" savedBy="y" editsSince={0} onRestore={() => {}} onCancel={() => {}} />);
    expect(screen.getByText("Nothing has changed since this version.")).toBeInTheDocument();
  });
});

describe("SharePermissionRow", () => {
  it("changes role and fixes the owner", () => {
    const f = vi.fn();
    const { rerender } = render(<SharePermissionRow name="Sam Lee" role="viewer" onRoleChange={f} />);
    fireEvent.change(screen.getByLabelText("Role for Sam Lee"), { target: { value: "editor" } });
    expect(f).toHaveBeenCalledWith("editor");
    rerender(<SharePermissionRow name="Sam Lee" role="editor" owner onRoleChange={f} />);
    expect(screen.queryByLabelText("Role for Sam Lee")).toBeNull();
    expect(screen.getByText("Owner")).toBeInTheDocument();
  });
});

describe("FollowUserButton", () => {
  it("toggles and labels both states", () => {
    const f = vi.fn();
    const { rerender } = render(<FollowUserButton name="Sam" following={false} onFollowingChange={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Follow Sam" }));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<FollowUserButton name="Sam" following onFollowingChange={f} />);
    expect(screen.getByRole("button", { name: "Following Sam" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenLastCalledWith(false);
  });
});

describe("SyncStatusPill", () => {
  it("describes each state", () => {
    const retry = vi.fn();
    const { rerender } = render(<SyncStatusPill state="synced" lastSaved="Saved 2m ago" />);
    expect(screen.getByText("Saved 2m ago")).toBeInTheDocument();
    rerender(<SyncStatusPill state="offline" pending={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("Offline, 1 change waiting");
    rerender(<SyncStatusPill state="error" onRetry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(retry).toHaveBeenCalled();
    rerender(<SyncStatusPill state="syncing" />);
    expect(screen.getByRole("status")).toHaveTextContent("Saving");
  });
});
