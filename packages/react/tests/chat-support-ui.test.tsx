import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  SupportTicketCard,
  TicketThread,
  CannedRepliesPicker,
  TypingIndicator,
  AgentStatusList,
  SatisfactionSurvey,
  HelpCenterResults,
  AnnouncementPopover,
  LiveChatLauncher,
  OfflineMessageCard,
  VisitorInfoCard,
  ChatTranscriptCard,
} from "../src";
import { TypingIndicatorWorker } from "../src/components/typing-indicator-worker";

afterEach(cleanup);

describe("SupportTicketCard", () => {
  it("shows status and fires open", () => {
    const onOpen = vi.fn();
    render(<SupportTicketCard onOpen={onOpen} />);
    expect(screen.getByText("#4821")).toBeTruthy();
    expect(screen.getByText("Invoice total looks wrong")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Open ticket/ }));
    expect(onOpen).toHaveBeenCalledWith("4821");
  });
});

describe("TicketThread", () => {
  it("renders customer, agent and internal-note messages", () => {
    render(<TicketThread />);
    expect(screen.getByText("Internal note")).toBeTruthy();
    expect(screen.getByText(/counted twice/)).toBeTruthy();
    expect(screen.getByText(/fix is going out today/)).toBeTruthy();
  });
});

describe("CannedRepliesPicker", () => {
  it("filters by search and picks a reply", () => {
    const onPick = vi.fn();
    render(<CannedRepliesPicker onPick={onPick} />);
    fireEvent.change(screen.getByLabelText("Search saved replies"), { target: { value: "refund" } });
    expect(screen.queryByText("Reset password")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Refund policy/ }));
    expect(onPick).toHaveBeenCalledWith(expect.objectContaining({ id: "c1" }));
  });
});


describe("AgentStatusList", () => {
  it("shows capacity and fires select", () => {
    const onSelect = vi.fn();
    render(<AgentStatusList onSelect={onSelect} />);
    expect(screen.getByText("3/5")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Maya/ }));
    expect(onSelect).toHaveBeenCalledWith("ag1");
  });
});

describe("SatisfactionSurvey", () => {
  it("requires a rating, then submits and thanks", () => {
    const onSubmit = vi.fn();
    render(<SatisfactionSurvey onSubmit={onSubmit} />);
    expect((screen.getByRole("button", { name: "Send feedback" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: "Great" }));
    fireEvent.change(screen.getByLabelText("Optional comment"), { target: { value: "Fast help" } });
    fireEvent.click(screen.getByRole("button", { name: "Send feedback" }));
    expect(onSubmit).toHaveBeenCalledWith({ rating: 5, comment: "Fast help" });
    expect(screen.getByText("Thanks for the feedback")).toBeTruthy();
  });
});

describe("HelpCenterResults", () => {
  it("groups results and highlights the query", () => {
    const onOpen = vi.fn();
    render(<HelpCenterResults onOpen={onOpen} />);
    expect(screen.getByText(/3 results for/)).toBeTruthy();
    expect(screen.getByText("Billing")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Add GST details/ }));
    expect(onOpen).toHaveBeenCalledWith("h1");
  });
});

describe("AnnouncementPopover", () => {
  it("shows the unread count and marks all read", () => {
    const onChange = vi.fn();
    render(<AnnouncementPopover onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Announcements, 2 unread" }));
    expect(screen.getByText(/What.s new/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark all read" }));
    expect(onChange).toHaveBeenCalledWith(["n1", "n2"]);
  });
});

describe("LiveChatLauncher", () => {
  it("opens the panel and starts a chat", () => {
    const onStart = vi.fn();
    render(<LiveChatLauncher onStart={onStart} />);
    fireEvent.click(screen.getByRole("button", { name: "Open chat" }));
    expect(screen.getByText("Chat with us")).toBeTruthy();
    expect(screen.getByText("3 agents online")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Start chat" }));
    expect(onStart).toHaveBeenCalled();
  });
});

describe("OfflineMessageCard", () => {
  it("validates email and message before sending", () => {
    const onSend = vi.fn();
    render(<OfflineMessageCard onSend={onSend} />);
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByRole("alert").textContent).toContain("valid email");
    fireEvent.change(screen.getByLabelText("Your email"), { target: { value: "ravi@northwind.co" } });
    fireEvent.change(screen.getByLabelText("Your message"), { target: { value: "Need help with invoices" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(onSend).toHaveBeenCalledWith({ email: "ravi@northwind.co", message: "Need help with invoices" });
    expect(screen.getByText("Message sent")).toBeTruthy();
  });
});

describe("VisitorInfoCard", () => {
  it("renders the visitor context rows", () => {
    render(<VisitorInfoCard />);
    expect(screen.getByText("Ravi Kumar")).toBeTruthy();
    expect(screen.getByText("/pricing")).toBeTruthy();
    expect(screen.getByText("12 total")).toBeTruthy();
  });
});

describe("ChatTranscriptCard", () => {
  it("validates the email and sends", () => {
    const onSend = vi.fn();
    render(<ChatTranscriptCard onSend={onSend} />);
    fireEvent.change(screen.getByLabelText("Email for transcript"), { target: { value: "nope" } });
    fireEvent.click(screen.getByRole("button", { name: "Email it" }));
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Email for transcript"), { target: { value: "ravi@northwind.co" } });
    fireEvent.click(screen.getByRole("button", { name: "Email it" }));
    expect(onSend).toHaveBeenCalledWith("ravi@northwind.co");
    expect(screen.getByText(/Transcript sent to/)).toBeTruthy();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const TypingIndicator = TypingIndicatorWorker;
  it("announces who is typing", () => {
    render(<TypingIndicator name="Maya" />);
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Maya is typing");
    expect(screen.getByText("Maya is typing")).toBeTruthy();
  });
});
