import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { VideoControlBar, VideoSeekPreview, VideoQualityMenu, VideoSubtitlePicker, VideoEpisodeCard, ContinueWatchingRow, StreamLiveBadge, StreamChatOverlay, VideoPipFrame, AutoplayCountdown, VideoChapterBar, WatchPartyStrip, compactCount, watchedFraction, chapterSpans } from "../src/video";
import { ContinueWatchingRowWorker } from "../src/components/continue-watching-row-worker";

describe("video utils", () => {
  it("compacts counts", () => {
    expect(compactCount(0)).toBe("0");
    expect(compactCount(-4)).toBe("0");
    expect(compactCount(NaN)).toBe("0");
    expect(compactCount(999)).toBe("999");
    expect(compactCount(1200)).toBe("1.2K");
    expect(compactCount(2000)).toBe("2K");
    expect(compactCount(1500000)).toBe("1.5M");
    expect(compactCount(250000)).toBe("250K");
  });
  it("computes fractions and spans", () => {
    expect(watchedFraction(50, 200)).toBe(0.25);
    expect(watchedFraction(5, 0)).toBe(0);
    expect(watchedFraction(500, 200)).toBe(1);
    expect(chapterSpans([0, 50], 100)).toEqual([{ from: 0, to: 0.5 }, { from: 0.5, to: 1 }]);
    expect(chapterSpans([0, 200], 100)[1]).toEqual({ from: 1, to: 1 });
    expect(chapterSpans([0], 0)).toEqual([{ from: 0, to: 0 }]);
  });
});

describe("VideoControlBar", () => {
  it("plays, seeks, mutes, fullscreens, slots trailing", async () => {
    const pp = vi.fn(), seek = vi.fn(), mute = vi.fn(), fs = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(<VideoControlBar ref={ref} currentTime={30} duration={120} onPlayPause={pp} onSeek={seek} onMutedChange={mute} onFullscreenChange={fs} trailing={<button>Quality</button>} />);
    expect(screen.getByRole("slider", { name: "Seek" })).toHaveAttribute("aria-valuetext", "0:30 of 2:00");
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    fireEvent.change(screen.getByRole("slider"), { target: { value: "60" } });
    await userEvent.click(screen.getByRole("button", { name: "Mute" }));
    await userEvent.click(screen.getByRole("button", { name: "Fullscreen" }));
    expect(pp).toHaveBeenCalled();
    expect(seek).toHaveBeenCalledWith(60);
    expect(mute).toHaveBeenCalledWith(true);
    expect(fs).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Quality" })).toBeInTheDocument();
    expect(ref.current).not.toBeNull();
  });
  it("disables seek without duration and hides optional buttons", () => {
    render(<VideoControlBar />);
    expect(screen.getByRole("slider")).toBeDisabled();
    expect(screen.queryByRole("button", { name: "Mute" })).toBeNull();
  });
});

describe("VideoSeekPreview", () => {
  it("anchors with translate so it stays in bounds", () => {
    const { rerender } = render(<VideoSeekPreview fraction={0} time={5} thumbnailSrc="/t.jpg" label="Intro" />);
    const el = screen.getByRole("img", { name: "Preview at 0:05, Intro" });
    expect(el).toHaveStyle({ left: "0%", transform: "translateX(-0%)" });
    rerender(<VideoSeekPreview fraction={1} time={90} />);
    expect(screen.getByRole("img")).toHaveStyle({ left: "100%", transform: "translateX(-100%)" });
    rerender(<VideoSeekPreview fraction={9} time={0} />);
    expect(screen.getByRole("img")).toHaveStyle({ left: "100%" });
    rerender(<VideoSeekPreview fraction={0.5} time={0} visible={false} />);
    expect(screen.queryByRole("img")).toBeNull();
  });
});

describe("VideoQualityMenu and VideoSubtitlePicker", () => {
  it("quality selects with keys and shows auto resolution", async () => {
    const fn = vi.fn();
    render(<VideoQualityMenu onValueChange={fn} autoResolution="720p" options={[{ id: "auto", label: "Auto" }, { id: "1080", label: "1080p", detail: "HD" }, { id: "480", label: "480p" }]} />);
    expect(screen.getByRole("radio", { name: /Auto \(720p\)/ })).toBeChecked();
    screen.getByRole("radio", { name: /Auto/ }).focus();
    await userEvent.keyboard("{ArrowDown}");
    expect(fn).toHaveBeenLastCalledWith("1080");
    await userEvent.keyboard("{End}");
    expect(fn).toHaveBeenLastCalledWith("480");
  });
  it("subtitles default off, pick and return to off", async () => {
    const fn = vi.fn();
    render(<VideoSubtitlePicker onValueChange={fn} tracks={[{ id: "en", label: "English" }, { id: "hi", label: "Hindi", auto: true }]} />);
    expect(screen.getByRole("radio", { name: "Off" })).toBeChecked();
    await userEvent.click(screen.getByRole("radio", { name: /Hindi/ }));
    expect(fn).toHaveBeenLastCalledWith("hi");
    await userEvent.click(screen.getByRole("radio", { name: "Off" }));
    expect(fn).toHaveBeenLastCalledWith(null);
  });
});

describe("VideoEpisodeCard and ContinueWatchingRow", () => {
  it("episode: resume label, progress, current, watched", async () => {
    const fn = vi.fn();
    const { rerender } = render(<VideoEpisodeCard title="Pilot" number="S1 E1" duration={1500} position={750} current onPlay={fn} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByText(/Now playing/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Resume Pilot" }));
    expect(fn).toHaveBeenCalled();
    rerender(<VideoEpisodeCard title="Pilot" duration={1500} position={1490} />);
    expect(screen.queryByRole("progressbar")).toBeNull();
    expect(screen.getByText("Watched")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play Pilot" })).toBeInTheDocument();
  });
});

describe("StreamLiveBadge", () => {
  it("shows live with count and offline", () => {
    const { rerender } = render(<StreamLiveBadge viewers={1200} />);
    expect(screen.getByText(/Live/)).toBeInTheDocument();
    expect(screen.getByText(/1\.2K watching/)).toBeInTheDocument();
    rerender(<StreamLiveBadge live={false} />);
    expect(screen.getByText("Offline")).toBeInTheDocument();
  });
});

describe("StreamChatOverlay", () => {
  it("sends trimmed text, clears, blocks blanks, caps visible messages", async () => {
    const fn = vi.fn();
    const msgs = Array.from({ length: 5 }, (_, i) => ({ id: String(i), author: `u${i}`, text: `m${i}` }));
    render(<StreamChatOverlay messages={msgs} maxVisible={3} onSend={fn} />);
    expect(screen.getByRole("log")).toBeInTheDocument();
    expect(screen.queryByText("m0")).toBeNull();
    expect(screen.getByText("m4")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Chat message"), "  hello  {Enter}");
    expect(fn).toHaveBeenCalledWith("hello");
    expect(screen.getByLabelText("Chat message")).toHaveValue("");
    await userEvent.type(screen.getByLabelText("Chat message"), "   {Enter}");
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("disabled shows text and empty shows empty text", () => {
    const { rerender } = render(<StreamChatOverlay messages={[]} />);
    expect(screen.getByText("No messages yet.")).toBeInTheDocument();
    rerender(<StreamChatOverlay messages={[]} disabled />);
    expect(screen.getByText("Chat is off.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Chat message")).toBeNull();
  });
});

describe("VideoPipFrame", () => {
  it("renders controls and callbacks", async () => {
    const ex = vi.fn(), cl = vi.fn(), pp = vi.fn();
    render(<VideoPipFrame title="Match" onExpand={ex} onClose={cl} onPlayPause={pp} corner="bottom-right"><div>video</div></VideoPipFrame>);
    const region = screen.getByRole("region", { name: "Mini player: Match" });
    expect(region).toHaveClass("fixed", "bottom-4", "right-4");
    await userEvent.click(screen.getByRole("button", { name: "Expand" }));
    await userEvent.click(screen.getByRole("button", { name: "Close mini player" }));
    await userEvent.click(screen.getByRole("button", { name: "Play" }));
    expect([ex, cl, pp].every((f) => f.mock.calls.length === 1)).toBe(true);
  });
});

describe("AutoplayCountdown", () => {
  afterEach(() => vi.useRealTimers());
  it("counts down, completes once, and does not complete after cancel", () => {
    vi.useFakeTimers();
    const done = vi.fn(), cancel = vi.fn();
    const { unmount } = render(<AutoplayCountdown title="Next" seconds={3} onComplete={done} onCancel={cancel} onPlayNow={() => {}} />);
    expect(screen.getByRole("timer")).toHaveTextContent("Starts in 3s");
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("timer")).toHaveTextContent("Starts in 2s");
    for (let i = 0; i < 4; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(done).toHaveBeenCalledTimes(1);
    unmount();
    const done2 = vi.fn();
    render(<AutoplayCountdown title="Next" seconds={3} onComplete={done2} onCancel={cancel} />);
    act(() => { screen.getByRole("button", { name: "Cancel" }).click(); });
    for (let i = 0; i < 6; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(cancel).toHaveBeenCalledTimes(1);
    expect(done2).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Autoplay cancelled.");
  });
  it("pauses and resumes without losing time", () => {
    vi.useFakeTimers();
    const { rerender } = render(<AutoplayCountdown title="N" seconds={5} paused />);
    act(() => { vi.advanceTimersByTime(4000); });
    expect(screen.getByRole("timer")).toHaveTextContent("Starts in 5s");
    rerender(<AutoplayCountdown title="N" seconds={5} />);
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("timer")).toHaveTextContent("Starts in 4s");
  });
});

describe("VideoChapterBar", () => {
  it("renders proportional segments, marks active, seeks", async () => {
    const fn = vi.fn();
    render(<VideoChapterBar duration={100} currentTime={60} onSeek={fn} chapters={[{ id: "a", title: "Intro", start: 0 }, { id: "b", title: "Main", start: 50 }]} />);
    const items = screen.getAllByRole("listitem");
    expect(items[1]).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("Main")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Intro, 0:00" }));
    expect(fn).toHaveBeenCalledWith(0);
  });
  it("handles no chapters and zero duration", () => {
    render(<VideoChapterBar duration={0} chapters={[]} />);
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
  });
});

describe("WatchPartyStrip", () => {
  it("summarises sync, buffering and away states in text", async () => {
    const inv = vi.fn();
    const m = (id: string, state?: "watching" | "buffering" | "away") => ({ id, name: id, state });
    const { rerender } = render(<WatchPartyStrip members={[m("Asha"), m("Ravi")]} onInvite={inv} />);
    expect(screen.getByRole("status")).toHaveTextContent("Everyone is in sync");
    await userEvent.click(screen.getByRole("button", { name: "Invite" }));
    expect(inv).toHaveBeenCalled();
    rerender(<WatchPartyStrip members={[m("Asha"), m("Ravi", "buffering")]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Waiting for Ravi to buffer");
    expect(screen.getByText("Ravi, buffering")).toBeInTheDocument();
    rerender(<WatchPartyStrip members={[m("Asha", "away")]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Everyone is away");
    rerender(<WatchPartyStrip members={[]} />);
    expect(screen.getByRole("status")).toHaveTextContent("Nobody is here yet.");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ContinueWatchingRow = ContinueWatchingRowWorker;
  it("continue row: labels with time left, resumes, removes, empty", async () => {
    const res = vi.fn(), rm = vi.fn();
    const ref = createRef<HTMLElement>();
    const { rerender } = render(<ContinueWatchingRow ref={ref} onResume={res} onRemove={rm} items={[{ id: "a", title: "Film", position: 3600, duration: 7200 }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Resume Film, 1 hr 0 min left" }));
    await userEvent.click(screen.getByRole("button", { name: /Remove Film/ }));
    expect(res).toHaveBeenCalledWith("a");
    expect(rm).toHaveBeenCalledWith("a");
    expect(ref.current).not.toBeNull();
    rerender(<ContinueWatchingRow items={[]} />);
    expect(screen.getByText("Nothing to continue.")).toBeInTheDocument();
  });
});
