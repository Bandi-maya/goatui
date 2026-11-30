import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { NowPlayingBar } from "../src/components/now-playing-bar";
import { QueueRow } from "../src/components/queue-row";
import { PlaylistHeader } from "../src/components/playlist-header";
import { LyricsSyncLines } from "../src/components/lyrics-sync-lines";
import { EpisodeRow } from "../src/components/episode-row";
import { PlaybackSpeedMenu } from "../src/components/playback-speed-menu";
import { SleepTimerPicker } from "../src/components/sleep-timer-picker";
import { EqualizerBars } from "../src/components/equalizer-bars";
import { AlbumGridTile } from "../src/components/album-grid-tile";
import { ArtistChipRow } from "../src/components/artist-chip-row";
import { MiniPlayer } from "../src/components/mini-player";
import { WaveformScrubber } from "../src/components/waveform-scrubber";
import { EpisodeRowWorker } from "../src/components/episode-row-worker";

describe("NowPlayingBar", () => {
  it("shows track, progress and toggles play", () => {
    const onTogglePlay = vi.fn();
    render(<NowPlayingBar title="Midnight Sun" artist="Aurora Vale" playing progress={0.37} timeLine="1:24 / 3:45" onTogglePlay={onTogglePlay} />);
    expect(screen.getByText("Midnight Sun")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: /Midnight Sun/ })).toHaveAttribute("aria-valuenow", "37");
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(onTogglePlay).toHaveBeenCalledOnce();
  });
});

describe("QueueRow", () => {
  it("marks the playing track and removes rows", () => {
    const onRemove = vi.fn();
    render(<QueueRow title="Glasswing" artist="Novo" duration="3:12" active onRemove={onRemove} />);
    expect(screen.getByText("Playing")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Glasswing/ })).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Remove Glasswing from queue" }));
    expect(onRemove).toHaveBeenCalledOnce();
  });
});

describe("PlaylistHeader", () => {
  it("shows counts and plays", () => {
    const onPlay = vi.fn();
    render(<PlaylistHeader name="Rainy Day Focus" owner="Bandi" trackCount={42} totalLength="3 h 12 min" onPlay={onPlay} />);
    expect(screen.getByText(/42 tracks/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlay).toHaveBeenCalledOnce();
  });
});

describe("LyricsSyncLines", () => {
  it("highlights the active line and picks a line", () => {
    const onPickLine = vi.fn();
    render(<LyricsSyncLines lines={[{ id: "a", text: "First line" }, { id: "b", text: "Second line" }]} activeIndex={1} onPickLine={onPickLine} />);
    expect(screen.getByText("Second line").closest("[role=listitem]")).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByText("First line"));
    expect(onPickLine).toHaveBeenCalledWith(0);
  });
});


describe("PlaybackSpeedMenu", () => {
  it("selects a speed", () => {
    const onValueChange = vi.fn();
    render(<PlaybackSpeedMenu speeds={[1, 1.5, 2]} defaultValue={1} onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: "1x" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "1.5x" }));
    expect(onValueChange).toHaveBeenCalledWith(1.5);
  });
});

describe("SleepTimerPicker", () => {
  it("selects minutes, end of episode and off", () => {
    const onValueChange = vi.fn();
    render(<SleepTimerPicker options={[15, 30]} defaultValue="off" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("radio", { name: "30 min" }));
    expect(onValueChange).toHaveBeenCalledWith("30");
    fireEvent.click(screen.getByRole("radio", { name: "End of episode" }));
    expect(onValueChange).toHaveBeenCalledWith("episode");
  });
});

describe("EqualizerBars", () => {
  it("labels playing and paused states", () => {
    const { rerender } = render(<EqualizerBars playing label="Midnight Sun" />);
    expect(screen.getByRole("img", { name: "Midnight Sun" })).toBeInTheDocument();
    rerender(<EqualizerBars playing={false} label="Midnight Sun" />);
    expect(screen.getByRole("img", { name: "Midnight Sun (paused)" })).toBeInTheDocument();
  });
});

describe("AlbumGridTile", () => {
  it("renders and selects", () => {
    const onSelect = vi.fn();
    render(<AlbumGridTile title="Afterglow" artist="Novo" year="2024" onSelect={onSelect} />);
    expect(screen.getByText(/2024/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Afterglow/ }));
    expect(onSelect).toHaveBeenCalledOnce();
  });
});

describe("ArtistChipRow", () => {
  it("selects an artist chip", () => {
    const onSelect = vi.fn();
    render(<ArtistChipRow artists={[{ id: "a", name: "Novo" }, { id: "b", name: "Aurora Vale" }]} selectedId="a" onSelect={onSelect} />);
    expect(screen.getByRole("option", { name: "Novo" })).toHaveAttribute("aria-selected", "true");
    fireEvent.click(screen.getByRole("option", { name: "Aurora Vale" }));
    expect(onSelect).toHaveBeenCalledWith("b");
  });
});

describe("MiniPlayer", () => {
  it("collapses and expands", () => {
    const onExpand = vi.fn();
    const { rerender } = render(<MiniPlayer title="Midnight Sun" artist="Aurora Vale" onTogglePlay={() => {}} onCollapse={() => {}} />);
    expect(screen.getByRole("button", { name: "Collapse player" })).toBeInTheDocument();
    rerender(<MiniPlayer title="Midnight Sun" collapsed onExpand={onExpand} />);
    fireEvent.click(screen.getByRole("button", { name: /Expand player/ }));
    expect(onExpand).toHaveBeenCalledOnce();
  });
});

describe("WaveformScrubber", () => {
  it("seeks with arrow keys", () => {
    const onSeek = vi.fn();
    render(<WaveformScrubber amplitudes={[0.2, 0.6, 1, 0.4]} progress={0.5} onSeek={onSeek} />);
    const slider = screen.getByRole("slider", { name: "Seek" });
    expect(slider).toHaveAttribute("aria-valuenow", "50");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onSeek).toHaveBeenCalledWith(0.55);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const EpisodeRow = EpisodeRowWorker;
  it("shows played state and partial progress", () => {
    render(<EpisodeRow title="The Long Now" date="Nov 24" duration="42 min" progress={0.5} onPlay={() => {}} />);
    expect(screen.getByText(/42 min/)).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByRole("button", { name: "Play The Long Now" })).toBeInTheDocument();
  });

  it("shows Played for finished episodes", () => {
    render(<EpisodeRow title="Old One" played onPlay={() => {}} />);
    expect(screen.getByText("Played")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Replay Old One" })).toBeInTheDocument();
  });
});
