import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  ClipShareCard,
  NewEpisodesStrip,
  EpisodeNoteCard,
  AutoDownloadRuleCard,
  UpNextPreviewCard,
  ListeningMilestoneCard,
  PodcastQaPromptCard,
  OpmlImportCard,
  GuestInviteCard,
  PodcastGiftingCard,
  BacklogTrimCard,
  WakeUpShowCard,
} from "../src";

describe("podcast & audio library components (distinct purposes)", () => {
  it("ClipShareCard shows range, computes clip length and copies", () => {
    const onShare = vi.fn();
    render(<ClipShareCard startSec={754} endSec={844} onShare={onShare} />);
    expect(screen.getByText("12:34")).toBeInTheDocument();
    expect(screen.getByText("14:04")).toBeInTheDocument();
    expect(screen.getByText("90s")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /copy clip link/i }));
    expect(screen.getByRole("button", { name: /clip link copied/i })).toBeInTheDocument();
    expect(onShare).toHaveBeenCalled();
  });

  it("NewEpisodesStrip badges only new episodes", () => {
    render(<NewEpisodesStrip />);
    expect(screen.getAllByText("NEW")).toHaveLength(3);
  });

  it("EpisodeNoteCard saves the note and jumps to the timestamp", () => {
    const onSave = vi.fn();
    const onJump = vi.fn();
    render(<EpisodeNoteCard onSave={onSave} onJump={onJump} />);
    expect(screen.getByRole("button", { name: "12:34" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "12:34" }));
    expect(onJump).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /save note/i }));
    expect(screen.getByText(/note saved/i)).toBeInTheDocument();
    expect(onSave).toHaveBeenCalled();
  });

  it("AutoDownloadRuleCard toggles the rule", () => {
    const onChange = vi.fn();
    render(<AutoDownloadRuleCard onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: /auto-download builder's diary/i });
    expect(sw).toHaveAttribute("aria-checked", "true");
    fireEvent.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "false");
    expect(onChange).toHaveBeenCalledWith(false);
  });

  it("UpNextPreviewCard skips the next episode", () => {
    const onSkip = vi.fn();
    render(<UpNextPreviewCard onSkip={onSkip} />);
    fireEvent.click(screen.getByRole("button", { name: /skip/i }));
    expect(screen.getByText(/skipped\./i)).toBeInTheDocument();
    expect(onSkip).toHaveBeenCalled();
  });

  it("ListeningMilestoneCard renders hours with Indian grouping", () => {
    render(<ListeningMilestoneCard hours={500} />);
    expect(screen.getByText("500 hours")).toBeInTheDocument();
  });

  it("PodcastQaPromptCard sends a question", () => {
    const onSubmit = vi.fn();
    render(<PodcastQaPromptCard onSubmit={onSubmit} />);
    fireEvent.change(screen.getByLabelText(/your question for the host/i), {
      target: { value: "How do you pick guests?" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send question/i }));
    expect(screen.getByText(/question sent/i)).toBeInTheDocument();
    expect(onSubmit).toHaveBeenCalled();
  });

  it("OpmlImportCard imports the shows", () => {
    render(<OpmlImportCard />);
    fireEvent.click(screen.getByRole("button", { name: /choose \.opml file/i }));
    expect(screen.getByText(/imported 23 shows/i)).toBeInTheDocument();
  });

  it("GuestInviteCard shows invite statuses", () => {
    render(<GuestInviteCard />);
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    expect(screen.getByText("Awaiting reply")).toBeInTheDocument();
  });

  it("PodcastGiftingCard shows gift price", () => {
    render(<PodcastGiftingCard />);
    expect(screen.getByText("Rs 299")).toBeInTheDocument();
  });

  it("BacklogTrimCard trims old episodes", () => {
    render(<BacklogTrimCard />);
    fireEvent.click(screen.getByRole("button", { name: /trim 61 episodes/i }));
    expect(screen.getByText(/removed 61 old episodes/i)).toBeInTheDocument();
  });

  it("WakeUpShowCard selects a wake show", () => {
    render(<WakeUpShowCard />);
    const radio = screen.getByRole("radio", { name: /news in slow tamil/i });
    fireEvent.click(radio);
    expect(radio).toBeChecked();
  });
});
