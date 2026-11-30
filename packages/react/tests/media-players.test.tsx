import { describe, expect, it, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { AudioPlayer } from "../src/components/audio-player";
import { WaveformPlayer } from "../src/components/waveform-player";
import { VideoPlayerControls } from "../src/components/video-player-controls";
import { EpisodeList } from "../src/components/episode-list";
import { Playlist } from "../src/components/playlist";
import { MiniPlayer } from "../src/components/mini-player";
import { MiniPlayerWorker } from "../src/components/mini-player-worker";

afterEach(() => vi.useRealTimers());

describe("AudioPlayer", () => {
  it("plays, advances time and stops at the end", () => {
    vi.useFakeTimers();
    const onPlayingChange = vi.fn();
    render(<AudioPlayer title="Night Drive" duration={2} onPlayingChange={onPlayingChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(onPlayingChange).toHaveBeenCalledWith(true);
    act(() => { vi.advanceTimersByTime(2100); });
    expect(screen.getAllByText("0:02").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });
  it("seeks with the range input and disables missing prev/next", () => {
    render(<AudioPlayer title="T" duration={100} />);
    fireEvent.change(screen.getByRole("slider", { name: "Seek" }), { target: { value: "42" } });
    expect(screen.getByText("0:42")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous track" })).toBeDisabled();
  });
  it("is fully controlled when time and playing are given", () => {
    render(<AudioPlayer title="T" duration={100} time={10} playing autoAdvance={false} />);
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    expect(screen.getByText("0:10")).toBeInTheDocument();
  });
});

describe("WaveformPlayer", () => {
  it("exposes a keyboard-seekable slider", () => {
    const onTimeChange = vi.fn();
    render(<WaveformPlayer title="Memo" duration={60} peaks={[0.2, 0.8, 0.5, 0.9]} defaultTime={10} onTimeChange={onTimeChange} />);
    const s = screen.getByRole("slider", { name: "Seek" });
    expect(s).toHaveAttribute("aria-valuenow", "10");
    fireEvent.keyDown(s, { key: "ArrowRight" });
    expect(onTimeChange).toHaveBeenCalledWith(15);
  });
});

describe("VideoPlayerControls", () => {
  it("toggles mute and captions with pressed state", () => {
    render(<VideoPlayerControls duration={120} title="Trailer" />);
    const mute = screen.getByRole("button", { name: "Mute" });
    fireEvent.click(mute);
    expect(screen.getByRole("button", { name: "Unmute" })).toHaveAttribute("aria-pressed", "true");
    const cc = screen.getByRole("button", { name: "Captions" });
    fireEvent.click(cc);
    expect(cc).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("group", { name: "Video player: Trailer" })).toBeInTheDocument();
  });
});

describe("EpisodeList", () => {
  it("marks the current row and routes play and pause", () => {
    const onPlay = vi.fn();
    const onPause = vi.fn();
    render(<EpisodeList episodes={[{ id: "a", title: "One", duration: 600 }, { id: "b", title: "Two", duration: 1200, played: true }]} currentId="a" playing onPlay={onPlay} onPause={onPause} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Pause One" }));
    expect(onPause).toHaveBeenCalledWith("a");
    fireEvent.click(screen.getByRole("button", { name: "Play Two" }));
    expect(onPlay).toHaveBeenCalledWith("b");
  });
});

describe("Playlist", () => {
  const tracks = [{ id: "1", title: "A", duration: 60 }, { id: "2", title: "B", duration: 90 }];
  it("selects, reorders and toggles shuffle", () => {
    const onSelect = vi.fn();
    const onReorder = vi.fn();
    render(<Playlist title="Mix" tracks={tracks} currentId="1" onSelect={onSelect} onReorder={onReorder} />);
    fireEvent.click(screen.getByText("B"));
    expect(onSelect).toHaveBeenCalledWith("2");
    expect(screen.getByRole("button", { name: "Move A up" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move A down" }));
    expect(onReorder).toHaveBeenCalledWith(["2", "1"]);
    const sh = screen.getByRole("button", { name: "Shuffle" });
    fireEvent.click(sh);
    expect(sh).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("2 tracks · 2:30")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const MiniPlayer = MiniPlayerWorker;
  it("toggles play and closes", () => {
    const onClose = vi.fn();
    render(<MiniPlayer title="Song" duration={100} defaultTime={25} onClose={onClose} autoAdvance={false} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close player" }));
    expect(onClose).toHaveBeenCalled();
  });
});
