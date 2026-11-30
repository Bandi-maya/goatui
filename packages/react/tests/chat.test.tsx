import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MessageBubbleGroup, TypingIndicator, ReactionBar, ReplyPreviewStrip, VoiceNoteBubble, ReadTicks, ConversationRow, AttachmentChipRow, EmojiSearchPanel, ThreadHeader, PinnedMessageBanner, DateDividerPill } from "../src";

describe("chat family", () => {
  it("MessageBubbleGroup labels the group and shows status", () => {
    render(<MessageBubbleGroup own messages={[{ id: "a", text: "Hi" }, { id: "b", text: "Are you free?", time: "09:41" }]} status={<ReadTicks status="read" />} />);
    expect(screen.getByRole("group", { name: "You, 2 messages" })).toBeTruthy();
    expect(screen.getByText("09:41")).toBeTruthy();
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("TypingIndicator words the names", () => {
    const { rerender } = render(<TypingIndicator names={["Sam"]} />);
    expect(screen.getByRole("status").textContent).toContain("Sam is typing");
    rerender(<TypingIndicator names={["Sam", "Lee"]} />);
    expect(screen.getByRole("status").textContent).toContain("Sam and Lee are typing");
    rerender(<TypingIndicator />);
    expect(screen.getByRole("status").textContent).toBe("");
  });
  it("ReactionBar toggles", () => {
    const fn = vi.fn();
    render(<ReactionBar onValueChange={fn} options={[{ id: "up", symbol: "A", label: "Thumbs up" }, { id: "heart", symbol: "B", label: "Heart" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Heart" }));
    expect(fn).toHaveBeenLastCalledWith(["heart"]);
    expect(screen.getByRole("button", { name: "Heart" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Heart" }));
    expect(fn).toHaveBeenLastCalledWith([]);
  });
  it("ReplyPreviewStrip cancels", () => {
    const fn = vi.fn();
    render(<ReplyPreviewStrip author="Sam" text="See you at 6" kind="Photo" onCancel={fn} />);
    expect(screen.getByText("Replying to Sam")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel reply" }));
    expect(fn).toHaveBeenCalled();
  });
  it("VoiceNoteBubble plays and seeks", () => {
    const play = vi.fn(), seek = vi.fn();
    render(<VoiceNoteBubble bars={[0.2, 0.5, 0.9, 0.4]} duration={65} progress={0.5} onPlayToggle={play} onSeek={seek} />);
    fireEvent.click(screen.getByRole("button", { name: "Play voice message" }));
    expect(play).toHaveBeenCalled();
    const s = screen.getByRole("slider");
    expect(s.getAttribute("aria-valuetext")).toBe("0:32 of 1:05");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(seek).toHaveBeenCalledWith(0.55);
  });
  it("ReadTicks names each status", () => {
    const { rerender } = render(<ReadTicks status="sent" />);
    expect(screen.getByText("Sent")).toBeTruthy();
    rerender(<ReadTicks status="delivered" showLabel />);
    expect(screen.getAllByText("Delivered").length).toBe(2);
  });
  it("ConversationRow shows unread count", () => {
    const fn = vi.fn();
    render(<ConversationRow name="Sam Kay" preview="On my way" time="09:41" unread={120} muted pinned onClick={fn} />);
    const b = screen.getByRole("button");
    expect(b.textContent).toContain("99+");
    expect(screen.getByText("120 unread")).toBeTruthy();
    expect(screen.getByText("Muted")).toBeTruthy();
    expect(screen.getByText("SK")).toBeTruthy();
    fireEvent.click(b);
    expect(fn).toHaveBeenCalled();
  });
  it("AttachmentChipRow removes", () => {
    const fn = vi.fn();
    render(<AttachmentChipRow onRemove={fn} items={[{ id: "a", name: "menu.pdf", kind: "file", size: "1 MB" }, { id: "b", name: "dog.jpg", kind: "image" }]} />);
    expect(screen.getByLabelText("2 attachments")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove dog.jpg" }));
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("EmojiSearchPanel filters and selects", () => {
    const fn = vi.fn();
    render(<EmojiSearchPanel onSelect={fn} recent={["S"]} emojis={[{ symbol: "S", name: "Smile", keywords: ["happy"] }, { symbol: "D", name: "Dog" }]} />);
    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "happy" } });
    expect(screen.getByRole("status").textContent).toBe("1 found");
    expect(screen.queryByRole("button", { name: "Dog" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Smile" }));
    expect(fn).toHaveBeenCalledWith("S");
    fireEvent.change(screen.getByLabelText("Search emoji"), { target: { value: "zzz" } });
    expect(screen.getByRole("status").textContent).toBe("No emoji match");
  });
  it("ThreadHeader says presence in words", () => {
    const fn = vi.fn();
    render(<ThreadHeader name="Sam Kay" presence="away" detail="back at 3" onBack={fn} />);
    expect(screen.getByText("Away, back at 3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Back to conversations" }));
    expect(fn).toHaveBeenCalled();
  });
  it("PinnedMessageBanner cycles and jumps", () => {
    const jump = vi.fn();
    render(<PinnedMessageBanner onJump={jump} pins={[{ id: "a", author: "Sam", text: "Rules" }, { id: "b", author: "Lee", text: "Agenda" }]} />);
    expect(screen.getByText("Pinned 1 of 2, Sam")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Next pinned message" }));
    expect(screen.getByText("Pinned 2 of 2, Lee")).toBeTruthy();
    fireEvent.click(screen.getByText("Agenda"));
    expect(jump).toHaveBeenCalledWith("b");
  });
  it("DateDividerPill words the day", () => {
    const now = new Date(2026, 10, 29, 12);
    const { rerender } = render(<DateDividerPill date={new Date(2026, 10, 29, 8)} now={now} />);
    expect(screen.getByText("Today")).toBeTruthy();
    rerender(<DateDividerPill date={new Date(2026, 10, 28, 8)} now={now} />);
    expect(screen.getByText("Yesterday")).toBeTruthy();
    rerender(<DateDividerPill date={new Date(2026, 10, 1)} now={now} />);
    expect(screen.getByText("1 Nov 2026")).toBeTruthy();
  });
});
