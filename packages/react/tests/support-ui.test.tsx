import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TicketQueueRow, formatSla, TicketConversation, ArticleHelpfulVote, TopicTileGrid, CannedReplyPicker, EscalationBanner, IncidentUpdateRow, ContactOptionsCard, ScopedHelpSearch, InlineCsat, AgentAvailability, CommunityAnswerCard } from "../src";

describe("support and help center UI", () => {
  it("formatSla covers left, under an hour and breached", () => {
    expect(formatSla(8100000)).toBe("2h 15m left");
    expect(formatSla(2700000)).toBe("45m left");
    expect(formatSla(-600000)).toBe("Breached 10m ago");
  });
  it("TicketQueueRow shows the timer and opens", () => {
    const fn = vi.fn();
    render(<TicketQueueRow ticketId="1042" subject="Refund" requester="Asha" priority="urgent" dueAt={1000 * 60 * 30} now={0} onOpenTicket={fn} />);
    expect(screen.getByText("30m left")).toBeInTheDocument();
    expect(screen.getByText("urgent priority")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith("1042");
  });
  it("TicketConversation hides internal notes with the switch", () => {
    render(<TicketConversation messages={[{ id: "1", author: "Asha", kind: "customer", time: "9:00", body: "Help" }, { id: "2", author: "Ravi", kind: "note", time: "9:05", body: "Check billing" }, { id: "3", author: "Ravi", kind: "agent", time: "9:10", body: "On it" }]} />);
    const sw = screen.getByRole("switch", { name: /Internal notes \(1\)/ });
    expect(screen.getByText("Check billing")).toBeInTheDocument();
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(screen.queryByText("Check billing")).toBeNull();
    expect(screen.getByText("On it")).toBeInTheDocument();
  });
  it("ArticleHelpfulVote Yes finishes, No needs a reason", () => {
    const yes = vi.fn(), no = vi.fn();
    const { unmount } = render(<ArticleHelpfulVote onVote={yes} />);
    fireEvent.click(screen.getByRole("button", { name: "Yes" }));
    expect(yes).toHaveBeenCalledWith({ helpful: true });
    expect(screen.getByRole("status")).toHaveTextContent("Thanks");
    unmount();
    render(<ArticleHelpfulVote onVote={no} />);
    fireEvent.click(screen.getByRole("button", { name: "No" }));
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Out of date" }));
    fireEvent.change(screen.getByLabelText("Add a note"), { target: { value: "  step 3  " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(no).toHaveBeenCalledWith({ helpful: false, reason: "Out of date", note: "step 3" });
  });
  it("TopicTileGrid opens a topic", () => {
    const fn = vi.fn();
    render(<TopicTileGrid topics={[{ id: "b", label: "Billing", count: 12 }, { id: "a", label: "Account" }]} onOpenTopic={fn} />);
    fireEvent.click(screen.getByRole("button", { name: /Billing/ }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByText("12 articles")).toBeInTheDocument();
  });
  it("CannedReplyPicker filters, moves and inserts with Enter", () => {
    const fn = vi.fn();
    render(<CannedReplyPicker onInsert={fn} replies={[{ id: "1", name: "Greeting", text: "Hello there" }, { id: "2", name: "Refund", text: "We refunded you" }, { id: "3", name: "Closing", text: "Anything else?" }]} />);
    const box = screen.getByRole("combobox");
    fireEvent.keyDown(box, { key: "ArrowDown" });
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).toHaveBeenLastCalledWith(expect.objectContaining({ id: "2" }));
    fireEvent.change(box, { target: { value: "refund" } });
    expect(screen.getAllByRole("option")).toHaveLength(1);
    fireEvent.change(box, { target: { value: "zzz" } });
    expect(screen.getByText("No saved replies match.")).toBeInTheDocument();
    fireEvent.keyDown(box, { key: "Enter" });
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("EscalationBanner acknowledges once", () => {
    const fn = vi.fn();
    render(<EscalationBanner level="Tier 2" by="Ravi" reason="Needs billing access" onAcknowledge={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }));
    expect(fn).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Escalation acknowledged")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("IncidentUpdateRow expands its timeline", () => {
    render(<IncidentUpdateRow name="API errors" state="monitoring" started="10:02" affected={["API"]} updates={[{ state: "monitoring", time: "10:40", text: "Fix deployed" }, { state: "investigating", time: "10:02", text: "Looking into it" }]} />);
    const b = screen.getByRole("button");
    expect(screen.queryByText("Fix deployed")).toBeNull();
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Fix deployed")).toBeInTheDocument();
  });
  it("IncidentUpdateRow without updates is not expandable", () => {
    render(<IncidentUpdateRow name="DB" state="resolved" started="8:00" />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
  it("ContactOptionsCard disables closed channels", () => {
    const fn = vi.fn();
    render(<ContactOptionsCard onContact={fn} options={[{ id: "chat", label: "Chat", detail: "Replies in 2 min" }, { id: "phone", label: "Phone", detail: "x", available: false, closedNote: "Opens 9:00 AM" }]} />);
    expect(screen.getByRole("button", { name: "Unavailable: Phone" })).toBeDisabled();
    expect(screen.getByText("Opens 9:00 AM")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start Chat" }));
    expect(fn).toHaveBeenCalledWith("chat");
  });
  it("ScopedHelpSearch scopes to the last crumb and navigates crumbs", () => {
    const s = vi.fn(), c = vi.fn();
    render(<ScopedHelpSearch path={["Help", "Billing", "Refunds"]} onSearchScope={s} onCrumb={c} />);
    expect(screen.getByText("Refunds")).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Billing" }));
    expect(c).toHaveBeenCalledWith(1);
    const box = screen.getByRole("searchbox", { name: "Search in Refunds" });
    fireEvent.change(box, { target: { value: " late " } });
    fireEvent.submit(box.closest("form")!);
    expect(s).toHaveBeenCalledWith("late", "Refunds");
  });
  it("InlineCsat finishes at once for good scores, asks why for low ones", () => {
    const hi = vi.fn(), lo = vi.fn();
    const { unmount } = render(<InlineCsat onRate={hi} />);
    fireEvent.click(screen.getByRole("radio", { name: "Good" }));
    expect(hi).toHaveBeenCalledWith({ score: 4, comment: "" });
    unmount();
    render(<InlineCsat onRate={lo} />);
    fireEvent.click(screen.getByRole("radio", { name: "Bad" }));
    expect(lo).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("What went wrong?"), { target: { value: " slow " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(lo).toHaveBeenCalledWith({ score: 2, comment: "slow" });
  });
  it("AgentAvailability counts online agents and labels status", () => {
    const { rerender } = render(<AgentAvailability replyTime="Replies in 5 min" agents={[{ id: "1", name: "Asha Rao", status: "online" }, { id: "2", name: "Ravi K", status: "busy" }]} />);
    expect(screen.getByText("1 agent online")).toBeInTheDocument();
    expect(screen.getByLabelText("Ravi K, busy")).toBeInTheDocument();
    rerender(<AgentAvailability agents={[{ id: "2", name: "Ravi K", status: "away" }]} />);
    expect(screen.getByText("No agents online")).toBeInTheDocument();
  });
  it("CommunityAnswerCard vote toggles the count", () => {
    const fn = vi.fn();
    render(<CommunityAnswerCard question="How?" answer="Like so" author="Sam" accepted votes={9} replyCount={4} onVoteChange={fn} />);
    expect(screen.getByText("Accepted")).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Upvote, 9 votes" });
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Upvote, 10 votes" })).toHaveAttribute("aria-pressed", "true");
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("View thread (4 replies)")).toBeInTheDocument();
  });
});
