import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { StorageBar, CopyFieldList, HabitTrackerGrid, habitStreak, DiffGrid, DiscussionThread, CheckTree } from "../src";

describe("StorageBar", () => {
  it("labels used of total, lists segments and dims others on focus", () => {
    render(<StorageBar total={100} segments={[{ id: "a", label: "Photos", value: 30 }, { id: "b", label: "Apps", value: 20 }]} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "50 of 100 GB used");
    const seg = screen.getByRole("img").children;
    fireEvent.focus(screen.getByRole("button", { name: /Photos/ }));
    expect(seg[1].className).toContain("opacity-40");
    expect(seg[0].className).not.toContain("opacity-40");
    expect((seg[0] as HTMLElement).style.width).toBe("30%");
  });
  it("never overflows when used exceeds total", () => {
    render(<StorageBar total={10} segments={[{ id: "a", label: "A", value: 20 }]} />);
    expect((screen.getByRole("img").children[0] as HTMLElement).style.width).toBe("100%");
  });
});

describe("CopyFieldList", () => {
  const fields = [{ id: "k", label: "Key", value: "pk_123" }, { id: "s", label: "Secret", value: "sk_999", secret: true }];
  it("masks secrets until revealed", () => {
    render(<CopyFieldList fields={fields} />);
    expect(screen.queryByText("sk_999")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reveal Secret" }));
    expect(screen.getByText("sk_999")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide Secret" }));
    expect(screen.queryByText("sk_999")).toBeNull();
  });
  it("copies the real value even while masked and confirms", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    const onFieldCopy = vi.fn();
    render(<CopyFieldList fields={fields} onFieldCopy={onFieldCopy} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy Secret" }));
    await waitFor(() => expect(onFieldCopy).toHaveBeenCalled());
    expect(writeText).toHaveBeenCalledWith("sk_999");
    expect(screen.getByRole("status")).toHaveTextContent("Copied");
  });
});

describe("HabitTrackerGrid", () => {
  const habits = [{ id: "r", name: "Read", days: [true, true, true, false, true, true, false] }];
  it("computes streaks from the last column", () => {
    expect(habitStreak([true, false, true, true])).toBe(2);
    expect(habitStreak([true, true, false])).toBe(0);
  });
  it("toggles a day uncontrolled and counts check-ins", () => {
    const onHabitsChange = vi.fn();
    render(<HabitTrackerGrid defaultHabits={habits} onHabitsChange={onHabitsChange} />);
    expect(screen.getByText("5 check-ins this week")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /day 7 S: not done/ }));
    expect(screen.getByText("6 check-ins this week")).toBeInTheDocument();
    expect(onHabitsChange.mock.calls[0][1]).toEqual({ habitId: "r", day: 6, done: true });
    expect(screen.getByText("3 day streak")).toBeInTheDocument();
  });
  it("is controlled", () => {
    const onHabitsChange = vi.fn();
    render(<HabitTrackerGrid habits={habits} onHabitsChange={onHabitsChange} />);
    fireEvent.click(screen.getByRole("button", { name: /day 4 T: not done/ }));
    expect(screen.getByText("5 check-ins this week")).toBeInTheDocument();
    expect(onHabitsChange).toHaveBeenCalled();
  });
});

describe("DiffGrid", () => {
  const rows = [{ key: "Region", before: "a", after: "b" }, { key: "Runtime", before: "n20", after: "n20" }];
  it("counts changes and filters unchanged rows", () => {
    const onChangesOnlyChange = vi.fn();
    render(<DiffGrid rows={rows} onChangesOnlyChange={onChangesOnlyChange} />);
    expect(screen.getByText("1 of 2 changed")).toBeInTheDocument();
    expect(screen.getByText("Runtime")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "All rows" }));
    expect(screen.queryByText("Runtime")).toBeNull();
    expect(onChangesOnlyChange).toHaveBeenCalledWith(true);
  });
});

describe("DiscussionThread", () => {
  const comments = [{ id: "1", author: "Ada Lovelace", body: "First", time: "1h", replies: [{ id: "2", author: "Bo", body: "Nested" }] }];
  it("sends a trimmed reply for the right parent and closes the box", () => {
    const onReply = vi.fn();
    render(<DiscussionThread comments={comments} onReply={onReply} />);
    fireEvent.click(screen.getAllByRole("button", { name: "Reply" })[0]);
    const box = screen.getByLabelText("Reply to Ada Lovelace");
    fireEvent.change(box, { target: { value: "  hello  " } });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onReply).toHaveBeenCalledWith("1", "hello");
    expect(screen.queryByLabelText("Reply to Ada Lovelace")).toBeNull();
  });
  it("folds replies and shows the count", () => {
    render(<DiscussionThread comments={comments} />);
    expect(screen.getByText("Nested")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide replies" }));
    expect(screen.queryByText("Nested")).toBeNull();
    expect(screen.getByRole("button", { name: "Show 1 reply" })).toBeInTheDocument();
  });
});

describe("CheckTree", () => {
  const nodes = [{ id: "p", label: "Parent", children: [{ id: "a", label: "A" }, { id: "b", label: "B" }] }, { id: "c", label: "Solo" }];
  it("shows mixed state and toggles all leaves from the parent", () => {
    const onValueChange = vi.fn();
    render(<CheckTree nodes={nodes} defaultValue={["a"]} onValueChange={onValueChange} />);
    const parent = screen.getByRole("checkbox", { name: "Parent" });
    expect(parent).toHaveAttribute("aria-checked", "mixed");
    fireEvent.click(parent);
    expect(onValueChange.mock.calls[0][0].sort()).toEqual(["a", "b"]);
    expect(parent).toHaveAttribute("aria-checked", "true");
    fireEvent.click(parent);
    expect(parent).toHaveAttribute("aria-checked", "false");
  });
  it("collapses a branch and is controlled", () => {
    const onValueChange = vi.fn();
    render(<CheckTree nodes={nodes} value={[]} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Collapse Parent" }));
    expect(screen.queryByRole("checkbox", { name: "A" })).toBeNull();
    fireEvent.click(screen.getByRole("checkbox", { name: "Solo" }));
    expect(onValueChange).toHaveBeenCalledWith(["c"]);
    expect(screen.getByRole("checkbox", { name: "Solo" })).toHaveAttribute("aria-checked", "false");
  });
});
