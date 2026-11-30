import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChoirRiserPositionRow } from "../src/components/choir-riser-position-row";
import { PitchStartNoteChip } from "../src/components/pitch-start-note-chip";
import { MemorizationDeadlineRow } from "../src/components/memorization-deadline-row";
import { ConductorCueNoteRow } from "../src/components/conductor-cue-note-row";
import { LyricSheetPrintCountRow } from "../src/components/lyric-sheet-print-count-row";
import { RehearsalAttendanceRow } from "../src/components/rehearsal-attendance-row";
import { VoicePartSectionTile } from "../src/components/voice-part-section-tile";
import { SheetMusicAssignmentRow } from "../src/components/sheet-music-assignment-row";
import { HymnSetlistRow } from "../src/components/hymn-setlist-row";
import { AbsenceNoticeRow } from "../src/components/absence-notice-row";
import { AccompanistAvailabilityRow } from "../src/components/accompanist-availability-row";
import { WarmUpReminderChip } from "../src/components/warm-up-reminder-chip";

describe("choir rehearsal", () => {
  it("riser position", () => {
    render(<ChoirRiserPositionRow position={7} member="Ann" />);
    expect(screen.getByText("7")).toBeTruthy();
  });
  it("pitch chip", () => {
    render(<PitchStartNoteChip pieceKey="G major" startNote="B" />);
    expect(screen.getByText("starts on B")).toBeTruthy();
  });
  it("off book toggle", () => {
    const fn = vi.fn();
    render(<MemorizationDeadlineRow onOffBookChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark off book" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Off book" })).toBeTruthy();
  });
  it("cue resolve", () => {
    const fn = vi.fn();
    render(<ConductorCueNoteRow onResolvedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Resolve" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("lyric print short and enough", () => {
    const { rerender } = render(<LyricSheetPrintCountRow printed={40} needed={52} />);
    expect(screen.getByText("12 short")).toBeTruthy();
    rerender(<LyricSheetPrintCountRow printed={60} needed={52} />);
    expect(screen.getByText("Enough")).toBeTruthy();
  });
  it("attendance radio", () => {
    const fn = vi.fn();
    render(<RehearsalAttendanceRow onStatusChange={fn} />);
    expect(screen.getByRole("radio", { name: "present" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("radio", { name: "late" }));
    expect(fn).toHaveBeenCalledWith("late");
    expect(screen.getByRole("radio", { name: "late" }).getAttribute("aria-checked")).toBe("true");
  });
  it("section turnout", () => {
    render(<VoicePartSectionTile present={6} total={12} />);
    expect(screen.getByRole("img", { name: "50 percent present" })).toBeTruthy();
    expect(screen.getByText("6 of 12")).toBeTruthy();
  });
  it("sheet music issue", () => {
    const fn = vi.fn();
    render(<SheetMusicAssignmentRow onIssuedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Issue" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("hymn row", () => {
    render(<HymnSetlistRow hymn="Abide With Me" hymnNumber={27} />);
    expect(screen.getByText("Abide With Me")).toBeTruthy();
    expect(screen.getByText(/No\. 27/)).toBeTruthy();
  });
  it("absence acknowledge", () => {
    const fn = vi.fn();
    render(<AbsenceNoticeRow onAcknowledge={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }));
    expect(fn).toHaveBeenCalledOnce();
    expect(screen.getByText("Acknowledged")).toBeTruthy();
  });
  it("accompanist days", () => {
    render(<AccompanistAvailabilityRow />);
    expect(screen.getAllByRole("listitem").length).toBe(4);
    expect(screen.getByText("Unavailable")).toBeTruthy();
  });
  it("warm up chip", () => {
    const { rerender } = render(<WarmUpReminderChip minutes={20} />);
    expect(screen.getByText("Warm up in 20 min")).toBeTruthy();
    rerender(<WarmUpReminderChip minutes={0} />);
    expect(screen.getByText("Warm up now")).toBeTruthy();
  });
});
