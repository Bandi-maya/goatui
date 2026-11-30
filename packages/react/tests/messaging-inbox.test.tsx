import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SwipeMailRow, EmailThreadStack, AttachmentComposeBox, TypingBubble, ReadReceiptRow, VoiceMessageBubble, MailFilterTabs, SnoozeTimeMenu } from "../src";

describe("SwipeMailRow", () => {
  it("exposes archive, snooze and open as buttons and marks unread", () => {
    const a = vi.fn(), s = vi.fn(), o = vi.fn();
    render(<SwipeMailRow sender="Sara" subject="Plan" time="9:41" unread onArchive={a} onSnooze={s} onOpen={o} />);
    fireEvent.click(screen.getByRole("button", { name: "Archive" }));
    fireEvent.click(screen.getByRole("button", { name: "Snooze" }));
    fireEvent.click(screen.getByText("Plan"));
    expect([a, s, o].every((f) => f.mock.calls.length === 1)).toBe(true);
    expect(screen.getByText("(unread)")).toBeInTheDocument();
  });
});

describe("EmailThreadStack", () => {
  const messages = [{ id: "1", from: "A", time: "Mon", body: "first" }, { id: "2", from: "B", time: "Tue", body: "second" }];
  it("opens the latest and toggles older ones", () => {
    render(<EmailThreadStack messages={messages} />);
    const rows = screen.getAllByRole("button");
    expect(rows[0]).toHaveAttribute("aria-expanded", "false");
    expect(rows[1]).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(rows[0]);
    expect(rows[0]).toHaveAttribute("aria-expanded", "true");
  });
});

describe("AttachmentComposeBox", () => {
  it("removes chips, sends with Ctrl+Enter and disables send when empty", () => {
    const onRemove = vi.fn(), onSend = vi.fn();
    const { rerender } = render(<AttachmentComposeBox value="hi" onValueChange={() => {}} attachments={[{ id: "1", name: "a.pdf", size: "1 MB" }]} onRemoveAttachment={onRemove} onSend={onSend} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove a.pdf" }));
    expect(onRemove).toHaveBeenCalledWith("1");
    fireEvent.keyDown(screen.getByLabelText("Write a message"), { key: "Enter", ctrlKey: true });
    expect(onSend).toHaveBeenCalledTimes(1);
    rerender(<AttachmentComposeBox value=" " onValueChange={() => {}} attachments={[]} onRemoveAttachment={onRemove} onSend={onSend} />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });
});

describe("TypingBubble", () => {
  it("names one, two or many typers", () => {
    const { rerender } = render(<TypingBubble names={["Sara"]} />);
    expect(screen.getByText("Sara is typing")).toBeInTheDocument();
    rerender(<TypingBubble names={["Sara", "Marcus"]} />);
    expect(screen.getByText("Sara and Marcus are typing")).toBeInTheDocument();
    rerender(<TypingBubble names={["A", "B", "C"]} />);
    expect(screen.getByText("A and 2 others are typing")).toBeInTheDocument();
  });
});

describe("ReadReceiptRow", () => {
  it("shows state text and readers", () => {
    const { rerender } = render(<ReadReceiptRow state="delivered" time="9:41" />);
    expect(screen.getByText("Delivered 9:41")).toBeInTheDocument();
    rerender(<ReadReceiptRow state="read" readers={["SL", "MW"]} />);
    expect(screen.getByText("Read")).toBeInTheDocument();
    expect(screen.getByText("by SL, MW")).toBeInTheDocument();
  });
});

describe("VoiceMessageBubble", () => {
  it("toggles play, formats time and seeks with arrows", () => {
    const onPlayingChange = vi.fn(), onSeek = vi.fn();
    render(<VoiceMessageBubble waveform={[0.5, 0.8, 0.3, 0.6]} duration={65} position={0} playing={false} onPlayingChange={onPlayingChange} onSeek={onSeek} />);
    expect(screen.getByText("1:05")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" });
    expect(onSeek).toHaveBeenCalledWith(2);
  });
});

describe("MailFilterTabs", () => {
  it("selects with click and arrow keys and shows counts", () => {
    const onValueChange = vi.fn();
    render(<MailFilterTabs tabs={[{ id: "a", label: "All" }, { id: "u", label: "Unread", count: 4 }]} value="a" onValueChange={onValueChange} />);
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(screen.getByRole("tab", { name: "All" }), { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith("u");
  });
});

describe("SnoozeTimeMenu", () => {
  it("picks with click and Enter on the active row", () => {
    const onSelect = vi.fn(), onPickCustom = vi.fn();
    render(<SnoozeTimeMenu options={[{ id: "a", label: "Later", detail: "6 PM" }, { id: "b", label: "Tomorrow", detail: "8 AM" }]} onSelect={onSelect} onPickCustom={onPickCustom} />);
    const menu = screen.getByRole("menu");
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    fireEvent.keyDown(menu, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith("b");
    fireEvent.click(screen.getByRole("menuitem", { name: /Pick date/ }));
    expect(onPickCustom).toHaveBeenCalled();
  });
});
