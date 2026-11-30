import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EpisodePublishStatusRow, DownloadCountTrendTile, GuestBookingRowHx as GuestBookingRow, RecordingSessionSlotRow, SponsorReadScheduleRow, ListenerReviewRowHx as ListenerReviewRow, EpisodeChapterMarkerRow, AudioEditTaskRow, ShowNotesChecklistRow, RssFeedHealthTile, SubscriberGrowthTileHx as SubscriberGrowthTile, EpisodeLengthChip } from "../src";

describe("EpisodePublishStatusRow", () => {
  it("writes each status", () => {
    const { rerender } = render(<EpisodePublishStatusRow title="Ep 12" status="draft" />);
    expect(screen.getByText("Draft")).toBeInTheDocument();
    rerender(<EpisodePublishStatusRow title="Ep 12" status="scheduled" when="Mar 12, 8 am" />);
    expect(screen.getByText("Scheduled")).toBeInTheDocument();
    expect(screen.getByText("Mar 12, 8 am")).toBeInTheDocument();
    rerender(<EpisodePublishStatusRow title="Ep 12" status="published" />);
    expect(screen.getByText("Published")).toBeInTheDocument();
  });
});
describe("DownloadCountTrendTile", () => {
  it("writes Up, Down and Flat", () => {
    const { rerender } = render(<DownloadCountTrendTile downloads={12480} changePercent={12} />);
    expect(screen.getByText("12,480")).toBeInTheDocument();
    expect(screen.getByText("Up 12%")).toBeInTheDocument();
    rerender(<DownloadCountTrendTile downloads={900} changePercent={-4} period="last month" />);
    expect(screen.getByText("Down 4%")).toBeInTheDocument();
    expect(screen.getByText("last month")).toBeInTheDocument();
    rerender(<DownloadCountTrendTile downloads={900} changePercent={0} />);
    expect(screen.getByText("Flat")).toBeInTheDocument();
  });
});
describe("GuestBookingRow", () => {
  it("confirms an invited guest", () => {
    const f = vi.fn();
    const { rerender } = render(<GuestBookingRow guest="Mina Cole" topic="Home studios" status="invited" onConfirm={f} />);
    expect(screen.getByText("Invited")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Mina Cole confirmed" }));
    expect(f).toHaveBeenCalled();
    rerender(<GuestBookingRow guest="Mina Cole" status="confirmed" onConfirm={f} />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<GuestBookingRow guest="Mina Cole" status="declined" />);
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
});
describe("RecordingSessionSlotRow", () => {
  it("books an open slot", () => {
    const f = vi.fn();
    const { rerender } = render(<RecordingSessionSlotRow when="Thu 4 pm to 6 pm" booked={false} onBook={f} />);
    expect(screen.getByText("Open")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Book Thu 4 pm to 6 pm" }));
    expect(f).toHaveBeenCalled();
    rerender(<RecordingSessionSlotRow when="Thu 4 pm to 6 pm" booked bookedBy="Mina" onBook={f} />);
    expect(screen.getByText("Booked by Mina")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("SponsorReadScheduleRow", () => {
  it("writes position and read state", () => {
    const { rerender } = render(<SponsorReadScheduleRow sponsor="Kettle Co" position="mid-roll" episode="Ep 12" read={false} />);
    expect(screen.getByText("Mid-roll \u00b7 Ep 12")).toBeInTheDocument();
    expect(screen.getByText("To read")).toBeInTheDocument();
    rerender(<SponsorReadScheduleRow sponsor="Kettle Co" position="pre-roll" read />);
    expect(screen.getByText("Pre-roll")).toBeInTheDocument();
    expect(screen.getByText("Read")).toBeInTheDocument();
  });
});
describe("ListenerReviewRow", () => {
  it("writes the rating in words and clamps it", () => {
    const { rerender } = render(<ListenerReviewRow listener="Jo" rating={4} text="Great pacing." />);
    expect(screen.getByText("4 out of 5")).toBeInTheDocument();
    expect(screen.getByText("Great pacing.")).toBeInTheDocument();
    rerender(<ListenerReviewRow listener="Jo" rating={9} text="x" />);
    expect(screen.getByText("5 out of 5")).toBeInTheDocument();
  });
});
describe("EpisodeChapterMarkerRow", () => {
  it("jumps or shows Playing", () => {
    const f = vi.fn();
    const { rerender } = render(<EpisodeChapterMarkerRow time="12:30" title="Mic choice" onJump={f} />);
    fireEvent.click(screen.getByRole("button", { name: "Jump to Mic choice" }));
    expect(f).toHaveBeenCalled();
    rerender(<EpisodeChapterMarkerRow time="12:30" title="Mic choice" playing onJump={f} />);
    expect(screen.getByText("Playing")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("AudioEditTaskRow", () => {
  it("writes each status and marks done", () => {
    const f = vi.fn();
    const { rerender } = render(<AudioEditTaskRow task="Cut the cough" status="todo" note="At 14:02" onDone={f} />);
    expect(screen.getByText("To do")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark Cut the cough done" }));
    expect(f).toHaveBeenCalled();
    rerender(<AudioEditTaskRow task="Cut the cough" status="doing" />);
    expect(screen.getByText("In progress")).toBeInTheDocument();
    rerender(<AudioEditTaskRow task="Cut the cough" status="done" onDone={f} />);
    expect(screen.getByText("Done", { selector: "span" })).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
describe("ShowNotesChecklistRow", () => {
  it("counts items and reports changes", () => {
    const f = vi.fn();
    render(<ShowNotesChecklistRow items={[{ label: "Add links", done: true }, { label: "Add timestamps", done: false }]} onItemChange={f} />);
    expect(screen.getByText("1 of 2 done")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Add timestamps"));
    expect(f).toHaveBeenCalledWith("Add timestamps", true);
    expect(screen.getAllByRole("checkbox")).toHaveLength(2);
  });
});
describe("RssFeedHealthTile", () => {
  it("writes each state", () => {
    const { rerender } = render(<RssFeedHealthTile status="healthy" issues={0} checked="10 min ago" />);
    expect(screen.getByText("Feed healthy")).toBeInTheDocument();
    expect(screen.getByText("0 issues \u00b7 Checked 10 min ago")).toBeInTheDocument();
    rerender(<RssFeedHealthTile status="warning" issues={1} />);
    expect(screen.getByText("Feed has warnings")).toBeInTheDocument();
    expect(screen.getByText("1 issue")).toBeInTheDocument();
    rerender(<RssFeedHealthTile status="broken" />);
    expect(screen.getByText("Feed broken")).toBeInTheDocument();
  });
});
describe("SubscriberGrowthTile", () => {
  it("writes Gained, Lost and No change", () => {
    const { rerender } = render(<SubscriberGrowthTile total={4210} change={48} />);
    expect(screen.getByText("4,210")).toBeInTheDocument();
    expect(screen.getByText("Gained 48")).toBeInTheDocument();
    rerender(<SubscriberGrowthTile total={4210} change={-3} />);
    expect(screen.getByText("Lost 3")).toBeInTheDocument();
    rerender(<SubscriberGrowthTile total={4210} change={0} />);
    expect(screen.getByText("No change")).toBeInTheDocument();
  });
});
describe("EpisodeLengthChip", () => {
  it("formats seconds, minutes and hours", () => {
    const { rerender } = render(<EpisodeLengthChip seconds={45} />);
    expect(screen.getByText("45 sec")).toBeInTheDocument();
    rerender(<EpisodeLengthChip seconds={2520} />);
    expect(screen.getByText("42 min")).toBeInTheDocument();
    rerender(<EpisodeLengthChip seconds={3900} />);
    expect(screen.getByText("1 h 5 min")).toBeInTheDocument();
    rerender(<EpisodeLengthChip seconds={7200} />);
    expect(screen.getByText("2 h")).toBeInTheDocument();
  });
});
