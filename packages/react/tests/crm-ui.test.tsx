import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HealthScoreTile } from "../src/components/health-score-tile";
import { TouchpointRow } from "../src/components/touchpoint-row";
import { RenewalCountdownCard } from "../src/components/renewal-countdown-card";
import { StakeholderRoleChips } from "../src/components/stakeholder-role-chips";
import { NextStepRow } from "../src/components/next-step-row";
import { CallNoteCard } from "../src/components/call-note-card";
import { NpsResponseRow } from "../src/components/nps-response-row";
import { PlaybookChecklist } from "../src/components/playbook-checklist";
import { StageFunnelMini } from "../src/components/stage-funnel-mini";
import { OwnerHandoffCard } from "../src/components/owner-handoff-card";
import { EngagementHeatStrip } from "../src/components/engagement-heat-strip";
import { RiskSignalList } from "../src/components/risk-signal-list";
import { daysBetween } from "../src/components/crm-bits";

describe("customer success and CRM UI", () => {
  it("daysBetween counts calendar days", () => {
    expect(daysBetween("2026-11-29", "2026-12-04")).toBe(5);
    expect(daysBetween("2026-12-04", "2026-11-29")).toBe(-5);
  });
  it("HealthScoreTile clamps the score, names the band and lists factors", () => {
    const f = [{ id: "u", label: "Usage", value: 80 }, { id: "s", label: "Support", value: 30 }];
    const { rerender } = render(<HealthScoreTile account="Acme" score={140} factors={f} change={-4} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("Healthy")).toBeInTheDocument();
    expect(screen.getByText("-4 since last month")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    rerender(<HealthScoreTile account="Acme" score={45} factors={f} />);
    expect(screen.getByText("Watch")).toBeInTheDocument();
    rerender(<HealthScoreTile account="Acme" score={10} factors={f} />);
    expect(screen.getByText("At risk")).toBeInTheDocument();
  });
  it("TouchpointRow says its type to screen readers", () => {
    render(<TouchpointRow kind="ticket" title="Login issue" time="2h ago" timeIso="2026-11-29T10:00:00Z" by="Asha" />);
    expect(screen.getByText("Support ticket:")).toHaveClass("sr-only");
    expect(screen.getByText("2h ago")).toHaveAttribute("datetime", "2026-11-29T10:00:00Z");
  });
  it("RenewalCountdownCard counts down, warns and goes overdue", () => {
    const fn = vi.fn();
    const { rerender } = render(<RenewalCountdownCard account="Acme" renewsOn="2026-12-30" termStart="2026-01-01" today="2026-11-29" amount="$24,000" onStartRenewal={fn} />);
    expect(screen.getByText("31 days left")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Start renewal" }));
    expect(fn).toHaveBeenCalled();
    rerender(<RenewalCountdownCard account="Acme" renewsOn="2026-12-10" today="2026-11-29" />);
    expect(screen.getByText("11 days left").className).toContain("amber");
    rerender(<RenewalCountdownCard account="Acme" renewsOn="2026-11-27" today="2026-11-29" />);
    expect(screen.getByText("2 days overdue").className).toContain("red");
    rerender(<RenewalCountdownCard account="Acme" renewsOn="2026-11-29" today="2026-11-29" />);
    expect(screen.getByText("Renews today")).toBeInTheDocument();
  });
  it("StakeholderRoleChips shows roles and opens a person", () => {
    const fn = vi.fn();
    render(<StakeholderRoleChips onOpenPerson={fn} people={[{ id: "1", name: "Mei Tan", role: "champion" }, { id: "2", name: "Raj Kumar", role: "blocker" }]} />);
    expect(screen.getByText("Champion")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Raj Kumar/ }));
    expect(fn).toHaveBeenCalledWith("2");
  });
  it("NextStepRow toggles done and flags late steps", () => {
    const fn = vi.fn();
    render(<NextStepRow step="Send quote" owner="Asha Rao" due="2026-11-27" today="2026-11-29" onDoneChange={fn} />);
    expect(screen.getByText("2 days late").className).toContain("red");
    fireEvent.click(screen.getByRole("checkbox", { name: "Mark done: Send quote" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
  it("NextStepRow says tomorrow and in days", () => {
    const { rerender } = render(<NextStepRow step="a" owner="B C" due="2026-11-30" today="2026-11-29" />);
    expect(screen.getByText("Due tomorrow")).toBeInTheDocument();
    rerender(<NextStepRow step="a" owner="B C" due="2026-12-04" today="2026-11-29" />);
    expect(screen.getByText("Due in 5 days")).toBeInTheDocument();
  });
  it("CallNoteCard folds long notes and shows the sentiment word", () => {
    const long = "x".repeat(300);
    render(<CallNoteCard heading="QBR" when="Nov 4" minutes={30} attendees={["Mei"]} sentiment="mixed" note={long} />);
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Show more" });
    expect(b).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });
  it("CallNoteCard has no toggle for short notes", () => {
    render(<CallNoteCard heading="Hi" when="Nov 4" sentiment="positive" note="Short." />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("NpsResponseRow groups the score", () => {
    const { rerender } = render(<NpsResponseRow score={10} person="Mei" comment="Great" />);
    expect(screen.getByText("Promoter")).toBeInTheDocument();
    rerender(<NpsResponseRow score={7} person="Mei" />);
    expect(screen.getByText("Passive")).toBeInTheDocument();
    rerender(<NpsResponseRow score={3} person="Mei" />);
    expect(screen.getByText("Detractor")).toBeInTheDocument();
  });
  it("PlaybookChecklist groups by phase, toggles and counts", () => {
    const fn = vi.fn();
    render(<PlaybookChecklist name="Onboarding" onValueChange={fn} steps={[{ id: "1", title: "Kickoff", phase: "Week 1" }, { id: "2", title: "Train", phase: "Week 1" }, { id: "3", title: "Review", phase: "Week 4" }]} />);
    expect(screen.getByRole("status")).toHaveTextContent("0 of 3 done");
    fireEvent.click(screen.getByRole("checkbox", { name: /Kickoff/ }));
    expect(fn).toHaveBeenLastCalledWith(["1"]);
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 done");
    expect(screen.getByText("1/2")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "33");
  });
  it("StageFunnelMini writes the move-on share", () => {
    render(<StageFunnelMini stages={[{ id: "a", label: "Lead", count: 100 }, { id: "b", label: "Demo", count: 40 }, { id: "c", label: "Won", count: 10 }]} />);
    expect(screen.getByText("40% moved on")).toBeInTheDocument();
    expect(screen.getByText("25% moved on")).toBeInTheDocument();
  });
  it("StageFunnelMini copes with an empty first stage", () => {
    render(<StageFunnelMini stages={[{ id: "a", label: "Lead", count: 0 }, { id: "b", label: "Demo", count: 0 }]} />);
    expect(screen.queryByText(/NaN/)).toBeNull();
  });
  it("OwnerHandoffCard accepts and declines only while pending", () => {
    const a = vi.fn(), d = vi.fn();
    const { rerender } = render(<OwnerHandoffCard account="Acme" from="Asha Rao" to="Ravi Kumar" note="Watch renewal" onAccept={a} onDecline={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline" }));
    expect(a).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    rerender(<OwnerHandoffCard account="Acme" from="Asha Rao" to="Ravi Kumar" status="accepted" onAccept={a} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("Accepted")).toBeInTheDocument();
  });
  it("EngagementHeatStrip summarises the weeks", () => {
    render(<EngagementHeatStrip weeks={[0, 2, 5, 0, 1]} />);
    expect(screen.getByText("Active 3 of 5 weeks")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("0, 2, 5, 0, 1"));
  });
  it("RiskSignalList orders by level and dismisses", () => {
    const fn = vi.fn();
    render(<RiskSignalList onDismissSignal={fn} signals={[{ id: "l", label: "Low one", level: "low" }, { id: "h", label: "High one", level: "high" }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("High one");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss: High one" }));
    expect(fn).toHaveBeenCalledWith("h");
  });
  it("RiskSignalList shows an empty state", () => {
    render(<RiskSignalList signals={[]} />);
    expect(screen.getByText("No open signals.")).toBeInTheDocument();
  });
});
