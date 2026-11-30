import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PodcastEpisodeRow, AudioMiniPlayer, WaveformScrubber, PlaybackSpeedMenu, EpisodeChapterList, SleepTimerMenu, PodcastShowHeader, AudioQueueList, AudioVolumeSlider, TranscriptViewer, PodcastSubscribeGroup, AudioLevelMeter, formatClock, formatTimeLeft, activeIndexAt, resamplePeaks, levelToDb } from "../src/audio";

describe("audio utils", () => {
  it("formats clock and time left", () => {
    expect(formatClock(75)).toBe("1:15");
    expect(formatClock(3725)).toBe("1:02:05");
    expect(formatClock(-5)).toBe("0:00");
    expect(formatClock(NaN)).toBe("0:00");
    expect(formatTimeLeft(600, 0)).toBe("10 min left");
    expect(formatTimeLeft(600, 570)).toBe("30 sec left");
    expect(formatTimeLeft(600, 600)).toBe("Played");
    expect(formatTimeLeft(7200, 0)).toBe("2 hr 0 min left");
  });
  it("finds active index by binary search", () => {
    expect(activeIndexAt([0, 10, 20], -1)).toBe(-1);
    expect(activeIndexAt([0, 10, 20], 10)).toBe(1);
    expect(activeIndexAt([0, 10, 20], 99)).toBe(2);
    expect(activeIndexAt([], 5)).toBe(-1);
  });
  it("resamples peaks and converts dB", () => {
    expect(resamplePeaks([0.1, 0.9, 0.2, 0.4], 2)).toEqual([0.9, 0.4]);
    expect(resamplePeaks([], 3)).toEqual([0, 0, 0]);
    expect(resamplePeaks([2], 2)).toEqual([1, 1]);
    expect(levelToDb(1)).toBe(0);
    expect(levelToDb(0)).toBe(-Infinity);
    expect(levelToDb(0.5)).toBeCloseTo(-6.02, 1);
  });
});

describe("PodcastEpisodeRow", () => {
  it("plays, queues, shows time left and progress", async () => {
    const play = vi.fn(), q = vi.fn();
    const ref = createRef<HTMLElement>();
    render(<PodcastEpisodeRow ref={ref} title="Ep 1" show="Show" published="Nov 28" duration={600} position={300} onPlayPause={play} onAddToQueue={q} />);
    expect(screen.getByText("5 min left")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    await userEvent.click(screen.getByRole("button", { name: "Play Ep 1" }));
    await userEvent.click(screen.getByRole("button", { name: "Add Ep 1 to queue" }));
    expect(play).toHaveBeenCalled();
    expect(q).toHaveBeenCalled();
    expect(ref.current).not.toBeNull();
  });
  it("shows duration when unstarted and Pause when playing, Played at end", () => {
    const { rerender } = render(<PodcastEpisodeRow title="E" duration={90} playing />);
    expect(screen.getByText("1:30")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Pause E" })).toHaveAttribute("aria-pressed", "true");
    rerender(<PodcastEpisodeRow title="E" duration={90} position={90} />);
    expect(screen.getByText("Played")).toBeInTheDocument();
  });
});

describe("AudioMiniPlayer", () => {
  it("controls and labels", async () => {
    const pp = vi.fn(), back = vi.fn(), fwd = vi.fn(), open = vi.fn();
    render(<AudioMiniPlayer title="Ep" subtitle="Show" currentTime={30} duration={120} onPlayPause={pp} onSkipBack={back} onSkipForward={fwd} onExpand={open} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "25");
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    await userEvent.click(screen.getByRole("button", { name: "Back 15 seconds" }));
    await userEvent.click(screen.getByRole("button", { name: "Forward 30 seconds" }));
    await userEvent.click(screen.getByRole("button", { name: /Open player/ }));
    expect([pp, back, fwd, open].every((f) => f.mock.calls.length === 1)).toBe(true);
  });
  it("zero duration is 0%", () => {
    render(<AudioMiniPlayer title="x" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("WaveformScrubber", () => {
  it("clamps and handles empty peaks and zero duration", () => {
    render(<WaveformScrubber peaks={[]} duration={0} value={50} bars={8} />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "0");
  });
});

describe("PlaybackSpeedMenu and SleepTimerMenu", () => {
  it("sleep timer picks, shows remaining only for minute timers", async () => {
    const fn = vi.fn();
    const { rerender } = render(<SleepTimerMenu onValueChange={fn} />);
    expect(screen.getByRole("radio", { name: /Off/ })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: /15 min/ }));
    expect(fn).toHaveBeenLastCalledWith(15);
    await userEvent.click(screen.getByRole("radio", { name: /End of episode/ }));
    expect(fn).toHaveBeenLastCalledWith("end");
    rerender(<SleepTimerMenu value={15} remainingSeconds={605} />);
    expect(screen.getByRole("timer")).toHaveTextContent("10:05 left");
    rerender(<SleepTimerMenu value="end" remainingSeconds={605} />);
    expect(screen.queryByRole("timer")).toBeNull();
  });
});

describe("EpisodeChapterList and TranscriptViewer", () => {
  const chapters = [{ id: "a", title: "Intro", start: 0 }, { id: "b", title: "Main", start: 60 }];
  it("marks current chapter and seeks, shows empty", async () => {
    const fn = vi.fn();
    const { rerender } = render(<EpisodeChapterList chapters={chapters} currentTime={75} onSeek={fn} />);
    expect(screen.getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "true");
    await userEvent.click(screen.getByRole("button", { name: /Intro/ }));
    expect(fn).toHaveBeenCalledWith(0);
    rerender(<EpisodeChapterList chapters={[]} />);
    expect(screen.getByText("No chapters.")).toBeInTheDocument();
  });
  const cues = [{ id: "1", start: 0, text: "Welcome to the show", speaker: "Asha" }, { id: "2", start: 12, text: "Today we talk about shows" }];
  it("transcript marks current line, highlights, seeks, follows safely", async () => {
    const fn = vi.fn();
    const { container } = render(<TranscriptViewer cues={cues} currentTime={13} onSeek={fn} query="show" follow />);
    expect(screen.getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "true");
    expect(container.querySelectorAll("mark")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: /Welcome/ }));
    expect(fn).toHaveBeenCalledWith(0);
  });
  it("transcript empty state", () => {
    render(<TranscriptViewer cues={[]} />);
    expect(screen.getByText("No transcript available.")).toBeInTheDocument();
  });
});

describe("PodcastShowHeader", () => {
  it("expands long descriptions only", async () => {
    const long = "x".repeat(200);
    const { rerender } = render(<PodcastShowHeader title="Show" author="Asha" episodeCount={1} description={long} categories={["Tech"]} actions={<button>Go</button>} />);
    expect(screen.getByText("Asha · 1 episode")).toBeInTheDocument();
    const b = screen.getByRole("button", { name: "Show more" });
    expect(b).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(b);
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
    rerender(<PodcastShowHeader title="Show" description="short" />);
    expect(screen.queryByRole("button", { name: /Show/ })).toBeNull();
  });
});

describe("AudioQueueList", () => {
  const items = [{ id: "a", title: "One", duration: 60 }, { id: "b", title: "Two" }];
  it("plays, reorders, removes, clears, marks now playing", async () => {
    const play = vi.fn(), mv = vi.fn(), rm = vi.fn(), clear = vi.fn();
    const { rerender } = render(<AudioQueueList items={items} nowPlayingId="a" onPlay={play} onMove={mv} onRemove={rm} onClear={clear} />);
    expect(screen.getAllByRole("listitem")[0]).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("button", { name: "Move One up" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move Two down" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Move One down" }));
    await userEvent.click(screen.getByRole("button", { name: "Remove Two" }));
    await userEvent.click(screen.getByRole("button", { name: "Two" }));
    expect(play).toHaveBeenCalledWith("b");
    await userEvent.click(screen.getByRole("button", { name: "Clear" }));
    expect(mv).toHaveBeenCalledWith("a", "down");
    expect(rm).toHaveBeenCalledWith("b");
    expect(clear).toHaveBeenCalled();
    rerender(<AudioQueueList items={[]} />);
    expect(screen.getByText("Your queue is empty.")).toBeInTheDocument();
  });
});

describe("AudioVolumeSlider", () => {
  it("mutes, shows 0 while muted, unmutes when dragged up", async () => {
    const vol = vi.fn(), mute = vi.fn();
    render(<AudioVolumeSlider defaultValue={0.5} onValueChange={vol} onMutedChange={mute} />);
    const slider = screen.getByRole("slider", { name: "Volume" });
    expect(slider).toHaveValue("50");
    await userEvent.click(screen.getByRole("button", { name: "Mute" }));
    expect(mute).toHaveBeenLastCalledWith(true);
    expect(slider).toHaveValue("0");
    fireEvent.change(slider, { target: { value: "30" } });
    expect(vol).toHaveBeenLastCalledWith(0.3);
    expect(mute).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole("button", { name: "Mute" })).toBeInTheDocument();
  });
});

describe("PodcastSubscribeGroup", () => {
  it("toggles and renders safe external links", async () => {
    const fn = vi.fn();
    render(<PodcastSubscribeGroup onSubscribedChange={fn} platforms={[{ id: "rss", label: "RSS", href: "https://x.test/rss" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Subscribed" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "RSS" })).toHaveAttribute("rel", "noopener noreferrer");
  });
});

describe("AudioLevelMeter", () => {
  it("reads dB, lights segments, warns on clipping", () => {
    const { container, rerender } = render(<AudioLevelMeter level={0.5} segments={10} recording elapsedSeconds={65} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "-6 decibels");
    expect(container.querySelectorAll("[data-on]")).toHaveLength(5);
    expect(screen.getByText("REC")).toBeInTheDocument();
    expect(screen.getByText("1:05")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).toBeNull();
    rerender(<AudioLevelMeter level={0.3} peak={0.98} segments={10} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Clipping");
  });
  it("silent and out-of-range input", () => {
    const { rerender } = render(<AudioLevelMeter level={0} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "silent");
    rerender(<AudioLevelMeter level={5} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "1");
    rerender(<AudioLevelMeter level={NaN} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "0");
  });
});
