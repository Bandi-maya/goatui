import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  CoachFeedbackNoteRow,
  MatchReportSummaryTile,
  SportsDayEventHeatRow,
  CaptainAnnouncementRow,
  DrillPlanRow,
  TeamPhotoDayRow,
  JerseyNumberAssignRow,
  SwimGalaEventRow,
  CrossCountryFinishRow,
  FullTimeScoreEntryRow,
  SafeguardingCheckRow,
  PositionPreferenceRow,
} from "../src";

describe("kids school sports day and club team UI", () => {
  it("CoachFeedbackNoteRow marks the note read", () => {
    const onRead = vi.fn();
    render(<CoachFeedbackNoteRow onRead={onRead} />);
    expect(screen.getByText(/unread/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /mark as read/i }));
    expect(onRead).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/can see you have read this note/i)).toBeInTheDocument();
  });

  it("MatchReportSummaryTile expands the writeup", () => {
    render(<MatchReportSummaryTile />);
    expect(screen.getByText(/3 - 2/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /read the report/i }));
    expect(screen.getByText(/two goals down at half-time/i)).toBeInTheDocument();
  });

  it("SportsDayEventHeatRow checks in at the start line", () => {
    const onCheckIn = vi.fn();
    render(<SportsDayEventHeatRow onCheckIn={onCheckIn} />);
    expect(screen.getByText("2 of 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /check in at the start line/i }));
    expect(onCheckIn).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/listen for the whistle/i)).toBeInTheDocument();
  });

  it("CaptainAnnouncementRow sends congratulations once", () => {
    render(<CaptainAnnouncementRow />);
    fireEvent.click(screen.getByRole("button", { name: /send congratulations/i }));
    expect(screen.getByText(/congratulations sent to meera/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /send congratulations/i })).not.toBeInTheDocument();
  });

  it("DrillPlanRow completes drills in order", () => {
    render(<DrillPlanRow />);
    fireEvent.click(screen.getByRole("button", { name: /complete "rondo 4v2"/i }));
    expect(screen.getByText(/next up: first-touch gates/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /complete "first-touch gates"/i }));
    fireEvent.click(screen.getByRole("button", { name: /complete "small-sided game"/i }));
    expect(screen.getByText(/session complete/i)).toBeInTheDocument();
  });

  it("TeamPhotoDayRow confirms attendance", () => {
    render(<TeamPhotoDayRow />);
    fireEvent.click(screen.getByRole("button", { name: /we'll be there/i }));
    expect(screen.getByText(/photo confirmed/i)).toBeInTheDocument();
  });

  it("JerseyNumberAssignRow skips taken numbers and assigns", () => {
    const onAssign = vi.fn();
    render(<JerseyNumberAssignRow onAssign={onAssign} />);
    expect(screen.getByText("8")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /higher free number/i }));
    expect(screen.queryByText("9")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /assign number 12/i }));
    expect(onAssign).toHaveBeenCalledWith(12);
    expect(screen.getByText(/number 12 is vihaan/i)).toBeInTheDocument();
  });

  it("SwimGalaEventRow flags a goal under the PB", () => {
    render(<SwimGalaEventRow />);
    expect(screen.getByText(/0:41.3/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /slower goal/i }));
    expect(screen.getByText(/at or above the pb/i)).toBeInTheDocument();
  });

  it("CrossCountryFinishRow reveals kilometre splits", () => {
    render(<CrossCountryFinishRow />);
    expect(screen.getByText(/6 of 84/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /show kilometre splits/i }));
    expect(screen.getByText(/km2 4:58/)).toBeInTheDocument();
  });

  it("FullTimeScoreEntryRow steps the score and submits", () => {
    const onSubmit = vi.fn();
    render(<FullTimeScoreEntryRow onSubmitScore={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: /foxes one more goal/i }));
    fireEvent.click(screen.getByRole("button", { name: /foxes one more goal/i }));
    fireEvent.click(screen.getByRole("button", { name: /kestrels one more goal/i }));
    fireEvent.click(screen.getByRole("button", { name: /submit result/i }));
    expect(onSubmit).toHaveBeenCalledWith(2, 1);
    expect(screen.getByText(/result filed: u11 foxes 2 - 1 u11 kestrels/i)).toBeInTheDocument();
  });

  it("SafeguardingCheckRow sends the renewal reminder once", () => {
    render(<SafeguardingCheckRow />);
    expect(screen.getByText(/expiring soon/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /send renewal reminder/i }));
    expect(screen.getByText(/reminder sent with the renewal link/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /send renewal reminder/i })).not.toBeInTheDocument();
  });

  it("PositionPreferenceRow ranks by tap order", () => {
    const onRank = vi.fn();
    render(<PositionPreferenceRow onRank={onRank} />);
    fireEvent.click(screen.getByRole("button", { name: /midfield/i }));
    expect(screen.getByText(/first choice: midfield/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^forward$/i }));
    fireEvent.click(screen.getByRole("button", { name: /defence/i }));
    fireEvent.click(screen.getByRole("button", { name: /goalkeeper/i }));
    expect(onRank).toHaveBeenCalledWith(["Midfield", "Forward", "Defence", "Goalkeeper"]);
    expect(screen.getByText(/ranked: midfield, forward, defence, goalkeeper/i)).toBeInTheDocument();
  });
});
