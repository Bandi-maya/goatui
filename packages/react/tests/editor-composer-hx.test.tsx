import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { RichTextToolbarHx as RichTextToolbar, MarkdownToolbar, applyMarkdown, CommentComposer, UserSuggestionList, SlashCommandInput, EmojiReactionBar, LinkPreviewInput, EditorStatusBar, ReplyContextBar } from "../src";

describe("RichTextToolbar", () => {
  it("toggles, shows pressed state and moves focus with arrows", () => {
    const onToggle = vi.fn();
    render(<RichTextToolbar active={["bold"]} onToggle={onToggle} />);
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Italic" }));
    expect(onToggle).toHaveBeenCalledWith("italic");
    screen.getByRole("button", { name: "Bold" }).focus();
    fireEvent.keyDown(screen.getByRole("toolbar"), { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Italic" })).toHaveFocus();
  });
});

describe("applyMarkdown", () => {
  it("wraps a selection and prefixes lines", () => {
    expect(applyMarkdown("hello world", 0, 5, "bold")).toEqual({ text: "**hello** world", start: 2, end: 7 });
    expect(applyMarkdown("a\nb", 0, 3, "list").text).toBe("- a\n- b");
    expect(applyMarkdown("", 0, 0, "italic").text).toBe("_italic_");
  });
});

describe("MarkdownToolbar", () => {
  it("applies bold to the selected text", () => {
    const onValueChange = vi.fn();
    render(<MarkdownToolbar value="hello world" onValueChange={onValueChange} />);
    const ta = screen.getByLabelText("Markdown text") as HTMLTextAreaElement;
    ta.setSelectionRange(0, 5);
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect(onValueChange).toHaveBeenCalledWith("**hello** world");
  });
});

describe("CommentComposer", () => {
  it("submits trimmed text with Ctrl+Enter and blocks over the limit", () => {
    const onSubmit = vi.fn();
    const { rerender } = render(<CommentComposer value="  hi  " onValueChange={() => {}} onSubmit={onSubmit} maxLength={10} />);
    fireEvent.keyDown(screen.getByLabelText("Add a comment"), { key: "Enter", ctrlKey: true });
    expect(onSubmit).toHaveBeenCalledWith("hi");
    rerender(<CommentComposer value="way too long text" onValueChange={() => {}} onSubmit={onSubmit} maxLength={10} />);
    expect(screen.getByRole("button", { name: "Comment" })).toBeDisabled();
  });
});

describe("UserSuggestionList", () => {
  const users = [{ id: "1", name: "Sara Lindqvist", handle: "sara.l" }, { id: "2", name: "Marcus Webb", handle: "mwebb" }];
  it("filters, navigates and selects", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<UserSuggestionList users={users} query="" onSelect={onSelect} />);
    expect(screen.getAllByRole("option")).toHaveLength(2);
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(users[1]);
    rerender(<UserSuggestionList users={users} query="zzz" />);
    expect(screen.getByText("No people found")).toBeInTheDocument();
  });
});

describe("SlashCommandInput", () => {
  const commands = [{ id: "h1", label: "Heading 1" }, { id: "quote", label: "Quote" }];
  it("opens on slash, filters, runs a command with Enter and closes on Escape", () => {
    const onCommand = vi.fn();
    const onValueChange = vi.fn();
    const { rerender } = render(<SlashCommandInput value="/" onValueChange={onValueChange} commands={commands} onCommand={onCommand} />);
    const input = screen.getByRole("combobox");
    expect(input).toHaveAttribute("aria-expanded", "true");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onCommand).toHaveBeenCalledWith(commands[1]);
    expect(onValueChange).toHaveBeenCalledWith("");
    rerender(<SlashCommandInput value="/q" onValueChange={onValueChange} commands={commands} />);
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
  });
});

describe("EmojiReactionBar", () => {
  it("toggles a reaction and adds from the palette", () => {
    const onToggle = vi.fn();
    render(<EmojiReactionBar reactions={[{ emoji: "\uD83D\uDC4D", count: 3, reacted: true }]} palette={["\uD83C\uDF89"]} onToggle={onToggle} />);
    const chip = screen.getByRole("button", { name: /3, you reacted/ });
    expect(chip).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(chip);
    expect(onToggle).toHaveBeenCalledWith("\uD83D\uDC4D");
    fireEvent.click(screen.getByRole("button", { name: "Add reaction" }));
    fireEvent.click(screen.getByRole("button", { name: /React with/ }));
    expect(onToggle).toHaveBeenLastCalledWith("\uD83C\uDF89");
  });
});

describe("LinkPreviewInput", () => {
  it("shows loading, a card, and dismisses", async () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<LinkPreviewInput value="x" onValueChange={() => {}} preview="loading" />);
    expect(screen.getByRole("status", { name: "Loading preview" })).toBeInTheDocument();
    rerender(<LinkPreviewInput value="x" onValueChange={() => {}} preview={{ title: "Docs", domain: "goatui.dev" }} onDismiss={onDismiss} />);
    expect(await screen.findByText("Docs")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove preview" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("EditorStatusBar", () => {
  it("shows counts, reading time and save state", () => {
    render(<EditorStatusBar words={400} chars={2400} save="unsaved" />);
    expect(screen.getByText(/400 words/)).toHaveTextContent("2 min read");
    expect(screen.getByRole("status")).toHaveTextContent("Unsaved changes");
  });
});

describe("ReplyContextBar", () => {
  it("shows the author and dismisses", () => {
    const onDismiss = vi.fn();
    const { rerender } = render(<ReplyContextBar author="Sara" excerpt="Ship it" onDismiss={onDismiss} />);
    expect(screen.getByText("Replying to Sara")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cancel reply" }));
    expect(onDismiss).toHaveBeenCalled();
    rerender(<ReplyContextBar author={null} />);
  });
});
