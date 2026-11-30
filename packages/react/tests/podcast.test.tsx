import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { EpisodeRow } from "../src/components/episode-row";
import { ShowHeader } from "../src/components/show-header";
import { PlaybackSpeedPicker } from "../src/components/playback-speed-picker";
import { SleepTimerSheet } from "../src/components/sleep-timer-sheet";
import { ChapterList } from "../src/components/chapter-list";
import { QueueItemRow } from "../src/components/queue-item-row";
import { TranscriptLine } from "../src/components/transcript-line";
import { MiniPlayerBar } from "../src/components/mini-player-bar";
import { SkipSilenceRow } from "../src/components/skip-silence-row";
import { DownloadManagerRow } from "../src/components/download-manager-row";
import { ShowNotesBlock } from "../src/components/show-notes-block";
import { EpisodeRatingRow } from "../src/components/episode-rating-row";
import { EpisodeRowPodcastWorker } from "../src/components/episode-row-podcast-worker";

describe("podcast family", () => {
  it("ShowHeader toggles subscribe", () => {
    const fn = vi.fn();
    render(<ShowHeader title="Deep Work" host="Sam" subscribers={12400} onSubscribedChange={fn} />);
    expect(screen.getByText(/12k subscribers|12.4k subscribers/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Subscribed" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("PlaybackSpeedPicker sets and resets", () => {
    const fn = vi.fn();
    render(<PlaybackSpeedPicker onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "1.5" }));
    expect(fn).toHaveBeenLastCalledWith(1.5);
    expect(screen.getByRole("status").textContent).toBe("1.5x");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(fn).toHaveBeenLastCalledWith(1);
  });
  it("SleepTimerSheet picks and turns off", () => {
    const pick = vi.fn(), off = vi.fn();
    render(<SleepTimerSheet value="15" secondsLeft={754} choices={[{ id: "15", label: "15 minutes" }, { id: "eoe", label: "End of episode" }]} onChoose={pick} onTurnOff={off} />);
    expect(screen.getByRole("status").textContent).toBe("Stops in 12:34");
    fireEvent.click(screen.getByRole("button", { name: /End of episode/ }));
    expect(pick).toHaveBeenCalledWith("eoe");
    fireEvent.click(screen.getByRole("button", { name: "Turn off timer" }));
    expect(off).toHaveBeenCalled();
  });
  it("ChapterList marks the current chapter", () => {
    const fn = vi.fn();
    render(<ChapterList position={130} onChapterSelect={fn} chapters={[{ id: "a", title: "Intro", start: 0 }, { id: "b", title: "Main talk", start: 120 }, { id: "c", title: "Q and A", start: 3700 }]} />);
    expect(screen.getByRole("button", { name: /Main talk/ }).getAttribute("aria-current")).toBe("true");
    expect(screen.getByText("Now playing")).toBeTruthy();
    expect(screen.getByText("1:01:40")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Q and A/ }));
    expect(fn).toHaveBeenCalledWith("c", 3700);
  });
  it("QueueItemRow moves and removes", () => {
    const mv = vi.fn(), rm = vi.fn();
    render(<ul><QueueItemRow title="Ep 3" meta="Show" position={1} total={3} onMove={mv} onRemove={rm} /></ul>);
    expect((screen.getByRole("button", { name: "Move Ep 3 up" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Move Ep 3 down" }));
    expect(mv).toHaveBeenCalledWith("down");
    fireEvent.click(screen.getByRole("button", { name: "Remove Ep 3 from queue" }));
    expect(rm).toHaveBeenCalled();
    expect(screen.getByLabelText("Ep 3, 1 of 3")).toBeTruthy();
  });
  it("TranscriptLine seeks and marks matches", () => {
    const fn = vi.fn();
    const { container } = render(<TranscriptLine time={95} speaker="Sam" text="We talked about focus today" highlight="focus" active onSeek={fn} />);
    expect(screen.getByText("1:35")).toBeTruthy();
    expect(container.querySelector("mark")?.textContent).toBe("focus");
    expect(screen.getByRole("button").getAttribute("aria-current")).toBe("true");
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(95);
  });
  it("MiniPlayerBar controls", () => {
    const play = vi.fn(), back = vi.fn(), fwd = vi.fn(), open = vi.fn();
    render(<MiniPlayerBar title="Ep 12" show="Deep Work" progress={0.25} onPlayToggle={play} onSkipBack={back} onSkipForward={fwd} onExpand={open} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("25");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.click(screen.getByRole("button", { name: "Skip back 15 seconds" }));
    fireEvent.click(screen.getByRole("button", { name: "Skip forward 30 seconds" }));
    fireEvent.click(screen.getByRole("button", { name: "Open player: Ep 12" }));
    expect(play).toHaveBeenCalled(); expect(back).toHaveBeenCalled(); expect(fwd).toHaveBeenCalled(); expect(open).toHaveBeenCalled();
  });
  it("SkipSilenceRow reports savings when on", () => {
    const fn = vi.fn();
    render(<SkipSilenceRow savedMinutes={6} totalSavedMinutes={95} onCheckedChange={fn} />);
    expect(screen.getByText(/Trims pauses/)).toBeTruthy();
    fireEvent.click(screen.getByRole("switch", { name: "Skip silence" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Saved 6 min in this episode, 1 h 35 min in total")).toBeTruthy();
  });
  it("DownloadManagerRow shows actions by status", () => {
    const pause = vi.fn(), retry = vi.fn();
    const { rerender } = render(<DownloadManagerRow title="Ep 9" status="downloading" progress={0.4} size="48 MB" speed="2 MB/s" onPause={pause} onCancel={() => undefined} />);
    expect(screen.getByText(/Downloading/).textContent).toContain("Downloading");
    fireEvent.click(screen.getByRole("button", { name: "Pause Ep 9" }));
    expect(pause).toHaveBeenCalled();
    rerender(<DownloadManagerRow title="Ep 9" status="failed" error="No connection" onRetry={retry} />);
    fireEvent.click(screen.getByRole("button", { name: "Retry Ep 9" }));
    expect(retry).toHaveBeenCalled();
    expect(screen.getByText(/No connection/)).toBeTruthy();
    rerender(<DownloadManagerRow title="Ep 9" status="done" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("ShowNotesBlock folds", () => {
    render(<ShowNotesBlock paragraphs={["First.", "Second.", "Third."]} links={[{ id: "l", label: "Book", href: "https://example.com" }]} />);
    const b = screen.getByRole("button", { name: /Show more \(2 more paragraphs and links\)/ });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(b);
    expect(screen.getByRole("button", { name: "Show less" }).getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("link", { name: "Book" })).toBeTruthy();
  });
  it("EpisodeRatingRow votes and clears", () => {
    const fn = vi.fn();
    render(<EpisodeRatingRow upCount={9} downCount={1} onValueChange={fn} />);
    expect(screen.getByRole("status").textContent).toContain("90% of 10 listeners");
    fireEvent.click(screen.getByRole("button", { name: "Liked it" }));
    expect(fn).toHaveBeenLastCalledWith("up");
    expect(screen.getByRole("status").textContent).toContain("91% of 11");
    fireEvent.click(screen.getByRole("button", { name: "Liked it" }));
    expect(fn).toHaveBeenLastCalledWith(null);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const EpisodeRow = EpisodeRowPodcastWorker;
  it("EpisodeRow plays, shows time left and download state", () => {
    const play = vi.fn(), dl = vi.fn();
    const { rerender } = render(<EpisodeRow title="Ep 12" meta="Show, 3 Nov" minutes={40} playedMinutes={10} onPlay={play} onDownload={dl} />);
    expect(screen.getByText("30 min left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Play Ep 12" }));
    expect(play).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(dl).toHaveBeenCalled();
    rerender(<EpisodeRow title="Ep 12" meta="m" minutes={40} download="downloading" downloadProgress={0.5} />);
    expect((screen.getByRole("button", { name: "Downloading, 50 percent" }) as HTMLButtonElement).disabled).toBe(true);
    rerender(<EpisodeRow title="Ep 12" meta="m" minutes={40} playedMinutes={40} download="downloaded" />);
    expect(screen.getByText("Played")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Downloaded" })).toBeTruthy();
  });
});
