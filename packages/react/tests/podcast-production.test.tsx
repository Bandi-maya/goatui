import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { EpisodeRecordingStatusRow } from "../src/components/episode-recording-status-row";
import { GuestBookingRow } from "../src/components/guest-booking-row";
import { ShowNotesSectionRow } from "../src/components/show-notes-section-row";
import { AudioLevelCheckRow } from "../src/components/audio-level-check-row";
import { EpisodePublishScheduleTile } from "../src/components/episode-publish-schedule-tile";
import { SponsorReadSlotRow } from "../src/components/sponsor-read-slot-row";
import { EditPassProgressRow } from "../src/components/edit-pass-progress-row";
import { TranscriptChapterMarkerRow } from "../src/components/transcript-chapter-marker-row";
import { ReleasePlatformStatusRow } from "../src/components/release-platform-status-row";
import { EquipmentKitRow } from "../src/components/equipment-kit-row";
import { ListenerRetentionDropRow } from "../src/components/listener-retention-drop-row";
import { ListenerReviewRow } from "../src/components/listener-review-row";

describe("EpisodeRecordingStatusRow", () => {
  it("shows status and hides minutes while planned", () => {
    const { rerender } = render(<EpisodeRecordingStatusRow status="recorded" recordedMinutes={47} />);
    expect(screen.getByText("Recorded")).toBeTruthy();
    expect(screen.getByText("47 min raw audio")).toBeTruthy();
    rerender(<EpisodeRecordingStatusRow status="planned" />);
    expect(screen.queryByText(/raw audio/)).toBeNull();
  });
});
describe("GuestBookingRow", () => {
  it("invites until confirmed", () => {
    const onInvite = vi.fn();
    const { rerender } = render(<GuestBookingRow onInvite={onInvite} />);
    fireEvent.click(screen.getByRole("button", { name: "Send invite" }));
    expect(onInvite).toHaveBeenCalledOnce();
    rerender(<GuestBookingRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
});
describe("ShowNotesSectionRow", () => {
  it("fires edit and shows draft", () => {
    const onEdit = vi.fn();
    render(<ShowNotesSectionRow onEdit={onEdit} />);
    expect(screen.getByText("Draft")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onEdit).toHaveBeenCalledOnce();
  });
});
describe("AudioLevelCheckRow", () => {
  it("flags clipping and low levels", () => {
    const { rerender } = render(<AudioLevelCheckRow peakDb={-0.4} lufs={-12} />);
    expect(screen.getByText("Clipping risk")).toBeTruthy();
    rerender(<AudioLevelCheckRow peakDb={-14} lufs={-26} />);
    expect(screen.getByText("Too quiet")).toBeTruthy();
    rerender(<AudioLevelCheckRow />);
    expect(screen.getByRole("meter", { name: /peak -6.2 dB/ })).toBeTruthy();
  });
});
describe("EpisodePublishScheduleTile", () => {
  it("shows date and platforms", () => {
    render(<EpisodePublishScheduleTile date="Tue, 9 Dec" time="6:00 AM" platformCount={5} />);
    expect(screen.getByText("Tue, 9 Dec, 6:00 AM")).toBeTruthy();
    expect(screen.getByText("5")).toBeTruthy();
  });
});
describe("SponsorReadSlotRow", () => {
  it("shows script status", () => {
    const { rerender } = render(<SponsorReadSlotRow scriptReady />);
    expect(screen.getByText("Script ready")).toBeTruthy();
    rerender(<SponsorReadSlotRow scriptReady={false} />);
    expect(screen.getByText("Needs script")).toBeTruthy();
  });
});
describe("EditPassProgressRow", () => {
  it("progressbar reflects percent", () => {
    render(<EditPassProgressRow pass="Pass 1" percent={60} />);
    expect(screen.getByRole("progressbar", { name: "Pass 1: 60% done" }).getAttribute("aria-valuenow")).toBe("60");
  });
});
describe("TranscriptChapterMarkerRow", () => {
  it("renders timestamp and chapter", () => {
    render(<TranscriptChapterMarkerRow timestamp="12:40" chapter="Cold open" lengthMinutes={3} />);
    expect(screen.getByText("12:40")).toBeTruthy();
    expect(screen.getByText("Cold open")).toBeTruthy();
  });
});
describe("ReleasePlatformStatusRow", () => {
  it("retries only on failure", () => {
    const onRetry = vi.fn();
    const { rerender } = render(<ReleasePlatformStatusRow status="live" onRetry={onRetry} />);
    expect(screen.queryByRole("button", { name: "Retry" })).toBeNull();
    rerender(<ReleasePlatformStatusRow status="failed" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledOnce();
  });
});
describe("EquipmentKitRow", () => {
  it("shows condition", () => {
    render(<EquipmentKitRow condition="needs-charge" />);
    expect(screen.getByText("Needs charge")).toBeTruthy();
  });
});
describe("ListenerRetentionDropRow", () => {
  it("shows retention and drop", () => {
    render(<ListenerRetentionDropRow stillListeningPct={61} dropPct={14} />);
    expect(screen.getByText("61% still listening")).toBeTruthy();
    expect(screen.getByText(/14 pts/)).toBeTruthy();
  });
});
describe("ListenerReviewRow", () => {
  it("renders rating label and quote", () => {
    render(<ListenerReviewRow rating={4} quote="Great show" />);
    expect(screen.getByRole("img", { name: "4 out of 5" })).toBeTruthy();
    expect(screen.getByText("Great show")).toBeTruthy();
  });
});
