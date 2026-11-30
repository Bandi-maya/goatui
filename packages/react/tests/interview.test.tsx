import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InterviewSlotChoiceRow } from "../src/components/interview-slot-choice-row";
import { PracticeQuestionCard } from "../src/components/practice-question-card";
import { StarOutlineChips } from "../src/components/star-outline-chips";
import { CompanyNotesCard } from "../src/components/company-notes-card";
import { PanelistRow } from "../src/components/panelist-row";
import { ThankYouReminderRow } from "../src/components/thank-you-reminder-row";
import { OfferCompareRow } from "../src/components/offer-compare-row";
import { SalaryRangeTile } from "../src/components/salary-range-tile";
import { MockScoreTile } from "../src/components/mock-score-tile";
import { PrepProgressRow } from "../src/components/prep-progress-row";
import { VenueTipRow } from "../src/components/venue-tip-row";
import { FollowUpStatusChip } from "../src/components/follow-up-status-chip";

describe("interview family", () => {
  it("InterviewSlotChoiceRow is a radio that shows both zones and disables taken slots", () => {
    const fn = vi.fn();
    const { rerender } = render(<InterviewSlotChoiceRow day="Tue 12 Mar" time="15:00 to 15:45" zone="CET" yourTime="19:30" format="video" onClick={fn} />);
    expect(screen.getByText("Tue 12 Mar, 15:00 to 15:45 CET")).toBeTruthy();
    expect(screen.getByText("19:30")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio"));
    expect(fn).toHaveBeenCalled();
    rerender(<InterviewSlotChoiceRow day="Tue 12 Mar" time="15:00" zone="CET" yourTime="19:30" format="video" chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
    rerender(<InterviewSlotChoiceRow day="Tue 12 Mar" time="15:00" zone="CET" yourTime="19:30" format="phone" taken />);
    expect((screen.getByRole("radio") as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("PracticeQuestionCard words the timer state and wires the buttons", () => {
    const s = vi.fn(), p = vi.fn(), n = vi.fn();
    const { rerender } = render(<PracticeQuestionCard question="Tell me about a conflict." category="Behavioural" remaining={120} allowed={120} running={false} onStart={s} onPause={p} onNext={n} />);
    expect(screen.getByText("Ready")).toBeTruthy();
    expect(screen.getByRole("timer").textContent).toBe("2:00");
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(s).toHaveBeenCalled();
    rerender(<PracticeQuestionCard question="q" category="c" remaining={75} allowed={120} running onPause={p} onNext={n} />);
    expect(screen.getByText("Running")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(p).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    expect(n).toHaveBeenCalled();
    rerender(<PracticeQuestionCard question="q" category="c" remaining={0} allowed={120} running={false} />);
    expect(screen.getByText("Time is up")).toBeTruthy();
  });
  it("StarOutlineChips toggles parts and counts them", () => {
    const fn = vi.fn();
    render(<StarOutlineChips onDoneChange={fn} />);
    expect(screen.getByText("0 of 4 parts outlined.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Situation/ }));
    expect(fn).toHaveBeenLastCalledWith({ situation: true, task: false, action: false, result: false });
    fireEvent.click(screen.getByRole("button", { name: /Result/ }));
    expect(screen.getByText("2 of 4 parts outlined.")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Situation/ }).getAttribute("aria-pressed")).toBe("true");
  });
  it("CompanyNotesCard lists facts and numbered questions", () => {
    render(<CompanyNotesCard company="Northwind Labs" summary="Builds route planning software." facts={[{ label: "Size", value: "240 people" }, { label: "Stage", value: "Series B" }]} questions={["How is success measured?", "What changed this year?"]} />);
    expect(screen.getByText("240 people")).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(2);
    expect(screen.getByText("Questions to ask")).toBeTruthy();
  });
  it("PanelistRow toggles researched and says so", () => {
    const fn = vi.fn();
    render(<PanelistRow name="Dana Cole" role="Engineering manager" focus="Team leadership" common="Both studied at Leeds" onResearchedChange={fn} />);
    expect(screen.getByText("To research")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Dana Cole researched" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Researched")).toBeTruthy();
    expect(screen.getByText("Likely focus: Team leadership")).toBeTruthy();
  });
  it("ThankYouReminderRow words due, overdue and sent", () => {
    const d = vi.fn(), m = vi.fn();
    const { rerender } = render(<ThankYouReminderRow person="Dana" interview="Tue 12 Mar, first round" hoursLeft={5} onDraft={d} onMarkSent={m} />);
    expect(screen.getByText("Due in 5 h")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Draft note" }));
    fireEvent.click(screen.getByRole("button", { name: "Mark sent" }));
    expect(d).toHaveBeenCalled();
    expect(m).toHaveBeenCalled();
    rerender(<ThankYouReminderRow person="Dana" interview="x" hoursLeft={-3} />);
    expect(screen.getByText("Overdue by 3 h")).toBeTruthy();
    rerender(<ThankYouReminderRow person="Dana" interview="x" hoursLeft={-3} sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("OfferCompareRow totals the parts and tags the best offer", () => {
    render(<OfferCompareRow company="Northwind" role="Senior engineer" base={120000} bonus={15000} equity={30000} best />);
    expect(screen.getByText("$165k")).toBeTruthy();
    expect(screen.getByText("Highest total")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Base 120k, bonus 15k, equity 30k");
  });
  it("SalaryRangeTile words the gap between offer and target", () => {
    const { rerender } = render(<SalaryRangeTile low={90000} high={140000} target={125000} offer={115000} />);
    expect(screen.getByText("The offer is 8% below your target.")).toBeTruthy();
    rerender(<SalaryRangeTile low={90000} high={140000} target={125000} offer={125000} />);
    expect(screen.getByText("The offer is at your target.")).toBeTruthy();
    rerender(<SalaryRangeTile low={90000} high={140000} target={100000} offer={110000} />);
    expect(screen.getByText("The offer is 10% above your target.")).toBeTruthy();
    expect(screen.getByText("Target 100k")).toBeTruthy();
  });
  it("MockScoreTile words bands and the change", () => {
    render(<MockScoreTile score={72} change={6} parts={[{ label: "Clarity", score: 84 }, { label: "Structure", score: 70 }, { label: "Confidence", score: 52 }]} />);
    expect(screen.getByText("Fair")).toBeTruthy();
    expect(screen.getByText(/6 up since last/)).toBeTruthy();
    expect(screen.getByText("84, Strong")).toBeTruthy();
    expect(screen.getByText("52, Needs work")).toBeTruthy();
    expect(screen.getAllByRole("meter").length).toBe(3);
  });
  it("PrepProgressRow counts items and drops Continue when ready", () => {
    const fn = vi.fn();
    const { rerender } = render(<PrepProgressRow label="Final round" done={3} total={8} next="Rehearse the case study" onContinue={fn} />);
    expect(screen.getByText("3 of 8 done")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("3");
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(fn).toHaveBeenCalled();
    rerender(<PrepProgressRow label="Final round" done={8} total={8} />);
    expect(screen.getByText("Ready")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("VenueTipRow shows the kind label, tip and extra line", () => {
    render(<VenueTipRow kind="dress" heading="Smart casual" detail="No tie needed, a clean shirt and dark trousers." meta="Team wears jeans on Fridays" />);
    expect(screen.getByText("Dress code")).toBeTruthy();
    expect(screen.getByText("Smart casual")).toBeTruthy();
    expect(screen.getByText("Team wears jeans on Fridays")).toBeTruthy();
  });
  it("FollowUpStatusChip words every state and the days", () => {
    const { rerender } = render(<FollowUpStatusChip status="sent" days={3} />);
    expect(screen.getByRole("status").textContent).toBe("Sent, 3 days");
    rerender(<FollowUpStatusChip status="no-reply" days={1} />);
    expect(screen.getByRole("status").textContent).toBe("No reply, 1 day");
    rerender(<FollowUpStatusChip status="replied" days={9} />);
    expect(screen.getByRole("status").textContent).toBe("Replied");
    rerender(<FollowUpStatusChip status="to-send" />);
    expect(screen.getByRole("status").textContent).toBe("To send");
  });
});
