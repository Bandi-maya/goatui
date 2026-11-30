import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QuestionCard } from "../src/components/question-card";
import { AnswerRow } from "../src/components/answer-row";
import { VoteColumn } from "../src/components/vote-column";
import { TagSubscribeChip } from "../src/components/tag-subscribe-chip";
import { ReputationBadge } from "../src/components/reputation-badge";
import { ReplyNestRow } from "../src/components/reply-nest-row";
import { ModActionRow } from "../src/components/mod-action-row";
import { DuplicateQuestionBanner } from "../src/components/duplicate-question-banner";
import { BountyBadge } from "../src/components/bounty-badge";
import { QuestionSortTabs } from "../src/components/question-sort-tabs";
import { AnswerDraftFooter } from "../src/components/answer-draft-footer";
import { UserMiniCard } from "../src/components/user-mini-card";

describe("forum family", () => {
  it("QuestionCard shows answered state in words and opens", () => {
    const open = vi.fn();
    const { rerender } = render(<QuestionCard title="How do I debounce?" votes={12} answers={1} answered tags={["react"]} author="Ana" asked="2 h ago" onOpen={open} />);
    expect(screen.getByText("Answered")).toBeTruthy();
    expect(screen.getByText("answer")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "How do I debounce?" }));
    expect(open).toHaveBeenCalled();
    rerender(<QuestionCard title="Q" votes={0} answers={0} author="A" asked="now" />);
    expect(screen.getByText("Unanswered")).toBeTruthy();
  });
  it("AnswerRow marks accepted and lets the asker accept", () => {
    const acc = vi.fn();
    const { rerender } = render(<AnswerRow author="Sam" posted="1 d ago" body="Use a ref." votes={5} canAccept onAccept={acc} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept answer by Sam" }));
    expect(acc).toHaveBeenCalled();
    rerender(<AnswerRow author="Sam" posted="1 d ago" body="Use a ref." votes={5} accepted />);
    expect(screen.getByText("Accepted answer")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("VoteColumn votes, switches and clears", () => {
    const fn = vi.fn();
    render(<VoteColumn count={10} noun="question" onValueChange={fn} />);
    const up = screen.getByRole("button", { name: "Upvote this question" }), down = screen.getByRole("button", { name: "Downvote this question" });
    fireEvent.click(up);
    expect(fn).toHaveBeenLastCalledWith("up");
    expect(screen.getByText("11", { exact: false })).toBeTruthy();
    fireEvent.click(down);
    expect(fn).toHaveBeenLastCalledWith("down");
    expect(down.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(down);
    expect(fn).toHaveBeenLastCalledWith(null);
  });
  it("TagSubscribeChip toggles follow", () => {
    const fn = vi.fn();
    render(<TagSubscribeChip tag="react" followers={120} onSubscribedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Follow tag react" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following tag react" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("ReputationBadge writes the tier word", () => {
    const { rerender } = render(<ReputationBadge points={40} />);
    expect(screen.getByText("Newcomer")).toBeTruthy();
    rerender(<ReputationBadge points={1250} />);
    expect(screen.getByText("Trusted")).toBeTruthy();
    expect(screen.getByText("1.3k")).toBeTruthy();
    rerender(<ReputationBadge points={5000} />);
    expect(screen.getByLabelText("Expert, 5000 reputation")).toBeTruthy();
  });
  it("ReplyNestRow collapses and reports hidden replies", () => {
    const fn = vi.fn();
    render(<ReplyNestRow author="Lee" posted="3 h ago" body="Agreed." depth={2} replyCount={3} onCollapsedChange={fn} onReply={() => undefined} />);
    expect(screen.getByText("Agreed.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Collapse reply by Lee" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("3 replies hidden")).toBeTruthy();
    expect(screen.queryByText("Agreed.")).toBeNull();
    expect(screen.getByRole("article").style.marginLeft).toBe("2.5rem");
  });
  it("ModActionRow opens a menu, runs an action and closes on Escape", () => {
    const fn = vi.fn();
    render(<ModActionRow target="Question by Ana" status="3 flags" actions={[{ id: "close", label: "Close" }, { id: "del", label: "Delete", destructive: true }]} onAction={fn} />);
    const b = screen.getByRole("button", { name: /Moderate/ });
    fireEvent.click(b);
    expect(screen.getByRole("menuitem", { name: "Close" })).toBeTruthy();
    expect(screen.getByText("Destructive")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Close" }), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.click(b);
    fireEvent.click(screen.getByRole("menuitem", { name: /Delete/ }));
    expect(fn).toHaveBeenCalledWith("del");
  });
  it("DuplicateQuestionBanner lists matches and handles actions", () => {
    const open = vi.fn(), ask = vi.fn(), dis = vi.fn();
    const { container } = render(<DuplicateQuestionBanner suggestions={[{ id: "a", title: "Debounce in hooks", votes: 40, answered: true }, { id: "b", title: "Throttle input", votes: 3 }]} onOpen={open} onAskAnyway={ask} onDismiss={dis} />);
    expect(screen.getByText(/2 similar questions exist/)).toBeTruthy();
    expect(screen.getByText("40 votes, answered")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Debounce in hooks/ }));
    expect(open).toHaveBeenCalledWith("a");
    fireEvent.click(screen.getByRole("button", { name: /ask anyway/ }));
    fireEvent.click(screen.getByRole("button", { name: "Dismiss similar questions" }));
    expect(ask).toHaveBeenCalled(); expect(dis).toHaveBeenCalled();
    const { container: empty } = render(<DuplicateQuestionBanner suggestions={[]} />);
    expect(empty.innerHTML).toBe("");
    expect(container.querySelector("[role=status]")).toBeTruthy();
  });
  it("BountyBadge shows points, deadline and awarded", () => {
    const { rerender } = render(<BountyBadge points={50} daysLeft={4} />);
    expect(screen.getByText("4 days left")).toBeTruthy();
    rerender(<BountyBadge points={50} daysLeft={1} />);
    expect(screen.getByText("Ends soon")).toBeTruthy();
    rerender(<BountyBadge points={50} awarded />);
    expect(screen.getByText(/Awarded 50/)).toBeTruthy();
  });
  it("QuestionSortTabs selects with click and arrow keys", () => {
    const fn = vi.fn();
    render(<QuestionSortTabs onValueChange={fn} />);
    const tabs = screen.getAllByRole("tab");
    expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(tabs[0], { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("top");
    fireEvent.keyDown(tabs[1], { key: "End" });
    expect(fn).toHaveBeenLastCalledWith("unanswered");
    fireEvent.click(screen.getByRole("tab", { name: "Newest" }));
    expect(fn).toHaveBeenLastCalledWith("newest");
  });
  it("AnswerDraftFooter gates Post and toggles preview", () => {
    const post = vi.fn(), prev = vi.fn();
    const { rerender } = render(<AnswerDraftFooter length={10} onPost={post} onPreviewChange={prev} savedText="Draft saved" />);
    expect(screen.getByText(/20 more characters needed/)).toBeTruthy();
    expect((screen.getByRole("button", { name: "Post answer" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Preview" }));
    expect(prev).toHaveBeenCalledWith(true);
    rerender(<AnswerDraftFooter length={200} onPost={post} />);
    fireEvent.click(screen.getByRole("button", { name: "Post answer" }));
    expect(post).toHaveBeenCalled();
    rerender(<AnswerDraftFooter length={3100} />);
    expect(screen.getByText(/100 characters over the limit/)).toBeTruthy();
  });
  it("UserMiniCard shows stats and toggles follow", () => {
    const fn = vi.fn();
    render(<UserMiniCard name="Ana Ruiz" handle="ana" points={1250} answers={84} acceptRate={0.62} memberSince="2021" onFollowChange={fn} />);
    expect(screen.getByText("AR")).toBeTruthy();
    expect(screen.getByText("62%")).toBeTruthy();
    expect(screen.getByText("Trusted")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Follow" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
});
