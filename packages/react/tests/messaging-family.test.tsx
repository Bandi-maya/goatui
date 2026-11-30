import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChatThread } from "../src/components/chat-thread";
import { CommentThread } from "../src/components/comment-thread";
import { NotificationFeed } from "../src/components/notification-feed";
import { ProfileCard } from "../src/components/profile-card";
import { SearchBar } from "../src/components/search-bar";

describe("ChatThread", () => {
  it("renders both sides, typing, and sends trimmed text", async () => {
    const onSend = vi.fn();
    render(<ChatThread messages={[{ id: "1", from: "them", text: "Hi" }, { id: "2", from: "me", text: "Hello", time: "9:41" }]} typing onSend={onSend} />);
    expect(screen.getByRole("log")).toHaveTextContent("Hello");
    expect(screen.getByRole("status", { name: "Typing" })).toBeInTheDocument();
    const send = screen.getByRole("button", { name: "Send" });
    expect(send).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Write a message"), "  ship it  ");
    await userEvent.click(send);
    expect(onSend).toHaveBeenCalledWith("ship it");
    expect(screen.getByLabelText("Write a message")).toHaveValue("");
  });
  it("has no composer without onSend", () => {
    render(<ChatThread messages={[]} />);
    expect(screen.queryByRole("button", { name: "Send" })).toBeNull();
  });
});

describe("CommentThread", () => {
  it("lists comments and posts a reply", async () => {
    const onPost = vi.fn();
    render(<CommentThread comments={[{ id: "1", author: "Meera Iyer", body: "Ship it.", time: "2h ago" }]} onPost={onPost} />);
    expect(screen.getByText("MI")).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Add a comment"), "Agreed");
    await userEvent.click(screen.getByRole("button", { name: "Post" }));
    expect(onPost).toHaveBeenCalledWith("Agreed");
  });
});


describe("ProfileCard", () => {
  it("toggles follow uncontrolled and reports it", async () => {
    const onFollowingChange = vi.fn();
    render(<ProfileCard name="Bandi Maya" stats={[{ label: "Themes", value: "18" }]} onFollowingChange={onFollowingChange} />);
    const btn = screen.getByRole("button", { name: "Follow" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(btn);
    expect(onFollowingChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following" })).toHaveAttribute("aria-pressed", "true");
  });
  it("respects controlled state", async () => {
    render(<ProfileCard name="A B" following={false} />);
    await userEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(screen.getByRole("button", { name: "Follow" })).toBeInTheDocument();
  });
});

