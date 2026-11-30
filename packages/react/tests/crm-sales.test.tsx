import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ContactCard, DealPipelineCard, LeadScoreBadge, ActivityFeedRow, CallLogRow, QuoteLineRow, EmailSequenceStep, TerritoryList, AccountHealthMeter } from "../src";

describe("ContactCard", () => {
  it("shows details, initials and fires actions", () => {
    const onEmail = vi.fn(), onCall = vi.fn();
    render(<ContactCard name="Sara Lindqvist" title="VP" company="Northwind" email="s@n.com" tags={["Warm"]} onEmail={onEmail} onCall={onCall} />);
    expect(screen.getByText("SL")).toBeInTheDocument();
    expect(screen.getByText("VP at Northwind")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Email" }));
    fireEvent.click(screen.getByRole("button", { name: "Call" }));
    expect(onEmail).toHaveBeenCalled();
    expect(onCall).toHaveBeenCalled();
  });
});

describe("DealPipelineCard", () => {
  it("formats value, marks the current stage and moves stage", () => {
    const onStageChange = vi.fn();
    render(<DealPipelineCard name="D" account="A" value={48000} stages={["Lead", "Won"]} stageIndex={0} onStageChange={onStageChange} />);
    expect(screen.getByText("$48,000")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Lead" })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: "Won" }));
    expect(onStageChange).toHaveBeenCalledWith(1);
  });
});

describe("LeadScoreBadge", () => {
  it("grades by thresholds", () => {
    const { rerender } = render(<LeadScoreBadge score={80} />);
    expect(screen.getByRole("img", { name: "Lead score 80, Hot" })).toBeInTheDocument();
    rerender(<LeadScoreBadge score={50} />);
    expect(screen.getByRole("img", { name: "Lead score 50, Warm" })).toBeInTheDocument();
    rerender(<LeadScoreBadge score={10} />);
    expect(screen.getByRole("img", { name: "Lead score 10, Cold" })).toBeInTheDocument();
  });
});

describe("ActivityFeedRow", () => {
  it("labels by kind", () => {
    render(<ActivityFeedRow kind="call" title="Intro" time="9:41" actor="Marcus" />);
    expect(screen.getByRole("listitem", { name: "Call: Intro" })).toBeInTheDocument();
    expect(screen.getByText("by Marcus")).toBeInTheDocument();
  });
});

describe("CallLogRow", () => {
  it("shows duration only when connected", () => {
    const onCallBack = vi.fn();
    const { rerender } = render(<CallLogRow name="M" direction="outbound" outcome="connected" duration={312} time="Tue" onCallBack={onCallBack} />);
    expect(screen.getByText("Connected, 5m 12s")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Call back" }));
    expect(onCallBack).toHaveBeenCalled();
    rerender(<CallLogRow name="M" direction="inbound" outcome="missed" duration={5} time="Tue" />);
    expect(screen.getByText("Missed")).toBeInTheDocument();
  });
});

describe("QuoteLineRow", () => {
  it("computes the total with discount and steps quantity", () => {
    const onQuantityChange = vi.fn();
    render(<QuoteLineRow description="Seat" quantity={3} unitPrice={100} discount={10} onQuantityChange={onQuantityChange} />);
    expect(screen.getByText("$270.00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Increase Seat" }));
    expect(onQuantityChange).toHaveBeenCalledWith(4);
    fireEvent.click(screen.getByRole("button", { name: "Decrease Seat" }));
    expect(onQuantityChange).toHaveBeenCalledWith(2);
  });
  it("disables decrease at 1", () => {
    render(<QuoteLineRow description="Seat" quantity={1} unitPrice={100} onQuantityChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Decrease Seat" })).toBeDisabled();
  });
});

describe("EmailSequenceStep", () => {
  it("shows results only for sent steps", () => {
    const { rerender } = render(<EmailSequenceStep step={1} subject="Hi" status="sent" openRate={50} replies={1} />);
    expect(screen.getByText("50% opened, 1 reply")).toBeInTheDocument();
    rerender(<EmailSequenceStep step={2} subject="Hi" status="scheduled" delay="Wait 2 days" openRate={50} />);
    expect(screen.queryByText(/opened/)).toBeNull();
    expect(screen.getByText("Wait 2 days")).toBeInTheDocument();
  });
});

describe("TerritoryList", () => {
  it("shows attainment and selects", () => {
    const onSelect = vi.fn();
    render(<TerritoryList territories={[{ id: "w", name: "West", owner: "M", accounts: 4, attainment: 108 }]} selectedId="w" onSelect={onSelect} />);
    expect(screen.getByText("108%")).toBeInTheDocument();
    expect(screen.getByRole("listitem")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("listitem"));
    expect(onSelect).toHaveBeenCalledWith("w");
  });
});

describe("AccountHealthMeter", () => {
  it("names the band in the group label and lists signals", () => {
    const { rerender } = render(<AccountHealthMeter score={72} trend={4} signals={[{ name: "Usage", value: 80 }]} />);
    expect(screen.getByRole("group", { name: "Account health: 72, Healthy" })).toBeInTheDocument();
    expect(screen.getByText("+4 this month")).toBeInTheDocument();
    rerender(<AccountHealthMeter score={20} />);
    expect(screen.getByRole("group", { name: "Account health: 20, At risk" })).toBeInTheDocument();
  });
});
