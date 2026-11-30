import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AgendaItemRow } from "../src/components/agenda-item-row";
import { ActionItemRow } from "../src/components/action-item-row";
import { RsvpAvatarStack } from "../src/components/rsvp-avatar-stack";
import { AgendaProgressBar } from "../src/components/agenda-progress-bar";
import { RecurrenceRulePicker } from "../src/components/recurrence-rule-picker";
import { RoomBookingCard } from "../src/components/room-booking-card";
import { MeetingCostTile } from "../src/components/meeting-cost-tile";
import { PollSlotVoteRow } from "../src/components/poll-slot-vote-row";
import { JoinLinkCard } from "../src/components/join-link-card";
import { ReminderOffsetChips } from "../src/components/reminder-offset-chips";
import { FreeBusyStrip } from "../src/components/free-busy-strip";
import { MeetingRecapCard } from "../src/components/meeting-recap-card";

describe("AgendaItemRow", () => {
  it("shows the time box, presenter and Now badge", () => {
    render(<AgendaItemRow start="09:30" duration={15} title="Welcome and goals" presenter="Bandi" current />);
    expect(screen.getByText("09:30")).toBeInTheDocument();
    expect(screen.getByText("15m")).toBeInTheDocument();
    expect(screen.getByText("Now")).toBeInTheDocument();
  });
});

describe("ActionItemRow", () => {
  it("toggles done", () => {
    const onToggle = vi.fn();
    render(<ActionItemRow title="Send pricing doc" owner="Bandi Maya" dueDate="Fri 5" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Send pricing doc" }));
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});

describe("RsvpAvatarStack", () => {
  it("counts statuses and shows overflow", () => {
    const people = [
      { name: "A A", status: "going" as const },
      { name: "B B", status: "going" as const },
      { name: "C C", status: "maybe" as const },
      { name: "D D", status: "declined" as const },
      { name: "E E", status: "pending" as const },
      { name: "F F", status: "going" as const },
      { name: "G G", status: "going" as const },
    ];
    render(<RsvpAvatarStack people={people} maxShown={5} />);
    expect(screen.getByText("+2")).toBeInTheDocument();
    expect(screen.getByText(/4 going · 1 maybe · 1 declined/)).toBeInTheDocument();
  });
});

describe("AgendaProgressBar", () => {
  it("labels covered minutes and the current item", () => {
    render(<AgendaProgressBar items={[{ title: "Welcome", minutes: 10, done: true }, { title: "Blockers", minutes: 30, current: true }]} />);
    expect(screen.getByRole("img", { name: "Agenda progress: 10 of 40 minutes covered" })).toBeInTheDocument();
    expect(screen.getByText("Blockers")).toBeInTheDocument();
    expect(screen.getByText("10/40 min")).toBeInTheDocument();
  });
});

describe("RecurrenceRulePicker", () => {
  it("picks a rule", () => {
    const onChange = vi.fn();
    render(<RecurrenceRulePicker value="none" onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "Weekly" }));
    expect(onChange).toHaveBeenCalledWith("weekly");
  });
});

describe("RoomBookingCard", () => {
  it("books when available and disables when not", () => {
    const onSelect = vi.fn();
    const { rerender } = render(<RoomBookingCard name="Kodaikanal" capacity={6} floor="Floor 3" availability="Free from 14:00" onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: "Book room" }));
    expect(onSelect).toHaveBeenCalled();
    rerender(<RoomBookingCard name="Kodaikanal" available={false} availability="Busy until 16:00" onSelect={onSelect} />);
    expect(screen.getByRole("button", { name: "Book room" })).toBeDisabled();
  });
});

describe("MeetingCostTile", () => {
  it("computes attendees x duration x rate", () => {
    render(<MeetingCostTile attendees={4} duration={60} hourlyRate={50} />);
    expect(screen.getByText("$200")).toBeInTheDocument();
  });
});

describe("PollSlotVoteRow", () => {
  it("toggles a vote", () => {
    const onToggle = vi.fn();
    render(<PollSlotVoteRow slot="Tue 3 Jun, 10:00" voters={["Priya Rao"]} onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("button", { name: "Vote" }));
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(screen.getByLabelText("1 votes")).toBeInTheDocument();
  });
});

describe("JoinLinkCard", () => {
  it("copies the link and joins", () => {
    const onCopy = vi.fn();
    const onJoin = vi.fn();
    render(<JoinLinkCard title="Weekly sync" url="https://meet.example.com/abc" onCopy={onCopy} onJoin={onJoin} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy join link for Weekly sync" }));
    expect(onCopy).toHaveBeenCalledWith("https://meet.example.com/abc");
    fireEvent.click(screen.getByRole("button", { name: "Join now" }));
    expect(onJoin).toHaveBeenCalled();
  });
});

describe("ReminderOffsetChips", () => {
  it("multi-selects offsets", () => {
    const onChange = vi.fn();
    render(<ReminderOffsetChips value={[15]} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "1h before" }));
    expect(onChange).toHaveBeenCalledWith([15, 60]);
  });
});

describe("FreeBusyStrip", () => {
  it("labels busy blocks", () => {
    render(<FreeBusyStrip busy={[{ start: 10, end: 11 }]} label="You" />);
    expect(screen.getByRole("img", { name: "You: busy 10-11 between 9:00 and 18:00" })).toBeInTheDocument();
  });
});

describe("MeetingRecapCard", () => {
  it("shows decisions and action items", () => {
    const onOpenNotes = vi.fn();
    render(<MeetingRecapCard title="Weekly sync" decisions={["Ship it"]} actionItemCount={3} onOpenNotes={onOpenNotes} />);
    expect(screen.getByText("Ship it")).toBeInTheDocument();
    expect(screen.getByText("3 action items")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Open notes" }));
    expect(onOpenNotes).toHaveBeenCalled();
  });
});
