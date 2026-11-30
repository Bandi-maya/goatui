import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AudioPlayerBar, TrackRow, AlbumTile, PlaylistHeader, PeaksSeekBar, PlayQueue, NowPlayingSheet, EpisodeShowCard, LyricsView, VolumeSlider, LevelMeterBars, PlaybackRateButton } from "../src";
import { PlaylistHeaderWorker } from "../src/components/playlist-header-worker";

describe("music family", () => {
  it("AudioPlayerBar toggles play and seeks", () => {
    const play = vi.fn(), seek = vi.fn();
    render(<AudioPlayerBar title="Song" artist="Band" playing={false} position={30} duration={200} onPlayingChange={play} onSeek={seek} />);
    fireEvent.click(screen.getByRole("button", { name: "Play" }));
    expect(play).toHaveBeenCalledWith(true);
    fireEvent.change(screen.getByRole("slider", { name: "Seek" }), { target: { value: "90" } });
    expect(seek).toHaveBeenCalledWith(90);
    expect(screen.getByText("3:20")).toBeTruthy();
  });
  it("TrackRow plays and likes", () => {
    const play = vi.fn(), like = vi.fn();
    render(<TrackRow index={1} title="Intro" artist="Band" duration={95} onPlay={play} onLikedChange={like} />);
    fireEvent.click(screen.getByRole("button", { name: "Play Intro" }));
    fireEvent.click(screen.getByRole("button", { name: "Like" }));
    expect(play).toHaveBeenCalled();
    expect(like).toHaveBeenCalledWith(true);
  });
  it("AlbumTile plays", () => {
    const fn = vi.fn();
    render(<AlbumTile title="Night Drive" artist="Neon" year={2024} onPlay={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Play Night Drive" }));
    expect(fn).toHaveBeenCalled();
  });
  it("PeaksSeekBar steps with arrow keys", () => {
    const fn = vi.fn();
    render(<PeaksSeekBar peaks={[0.2, 0.5, 0.9]} position={10} duration={60} onSeek={fn} />);
    fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" });
    expect(fn).toHaveBeenCalledWith(15);
  });
  it("PlayQueue moves and removes", () => {
    const mv = vi.fn(), rm = vi.fn();
    render(<PlayQueue onMove={mv} onRemove={rm} upNext={[{ id: "a", title: "One", artist: "X", duration: 60 }, { id: "b", title: "Two", artist: "Y", duration: 70 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Move Two up" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove One" }));
    expect(mv).toHaveBeenCalledWith("b", 0);
    expect(rm).toHaveBeenCalledWith("a");
  });
  it("NowPlayingSheet closes", () => {
    const fn = vi.fn();
    render(<NowPlayingSheet title="Song" artist="Band" playing position={10} duration={100} onClose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Close player" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Pause" })).toBeTruthy();
  });
  it("EpisodeShowCard says time left", () => {
    render(<EpisodeShowCard show="Show" title="Ep 1" summary="s" date="Nov 24" duration={3600} heard={1800} />);
    expect(screen.getByText("30 min left")).toBeTruthy();
    expect(screen.getByText("Resume")).toBeTruthy();
  });
  it("LyricsView marks the current line and seeks", () => {
    const fn = vi.fn();
    render(<LyricsView position={12} onLineSelect={fn} lines={[{ time: 0, text: "First" }, { time: 10, text: "Second" }, { time: 20, text: "Third" }]} />);
    expect(screen.getByText("Second").closest("li")?.getAttribute("aria-current")).toBe("true");
    fireEvent.click(screen.getByText("Third"));
    expect(fn).toHaveBeenCalledWith(20);
  });
  it("VolumeSlider mutes and restores", () => {
    const fn = vi.fn();
    render(<VolumeSlider defaultValue={60} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mute" }));
    expect(fn).toHaveBeenLastCalledWith(0);
    fireEvent.click(screen.getByRole("button", { name: "Unmute" }));
    expect(fn).toHaveBeenLastCalledWith(60);
  });
  it("LevelMeterBars describes bands", () => {
    render(<LevelMeterBars levels={[0.2, 0.8, 0.5]} />);
    expect(screen.getByRole("img", { name: "Level meter, 3 bands" })).toBeTruthy();
  });
  it("PlaybackRateButton cycles", () => {
    const fn = vi.fn();
    render(<PlaybackRateButton onValueChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(1.25);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const PlaylistHeader = PlaylistHeaderWorker;
  it("PlaylistHeader formats the length", () => {
    render(<PlaylistHeader title="Focus" owner="Ana" trackCount={30} totalSeconds={5400} />);
    expect(screen.getByText(/30 songs · 1 hr 30 min/)).toBeTruthy();
  });
});
