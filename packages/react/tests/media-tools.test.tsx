import { describe, expect, it, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { PdfViewerToolbar } from "../src/components/pdf-viewer-toolbar";
import { ImageEditorToolbar } from "../src/components/image-editor-toolbar";
import { VoiceRecorder } from "../src/components/voice-recorder";
import { HoverPreviewPlayer } from "../src/components/hover-preview-player";
import { KaraokeLyrics } from "../src/components/karaoke-lyrics";
import { TimelineScrubber } from "../src/components/timeline-scrubber";
import { VolumeControl } from "../src/components/volume-control";
import { PlaybackSpeedMenu } from "../src/components/playback-speed-menu";
import { VideoCaptions } from "../src/components/video-captions";

afterEach(() => vi.useRealTimers());

describe("PdfViewerToolbar", () => {
  it("pages within bounds, jumps by typing and zooms", () => {
    const onPageChange = vi.fn();
    render(<PdfViewerToolbar pageCount={5} onPageChange={onPageChange} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "99" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onPageChange).toHaveBeenLastCalledWith(5);
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByText("125%")).toBeInTheDocument();
  });
});

describe("ImageEditorToolbar", () => {
  it("is a radio group with arrow-key movement and undo state", () => {
    const onToolChange = vi.fn();
    const onUndo = vi.fn();
    render(<ImageEditorToolbar tools={[{ id: "crop", label: "Crop", icon: "c" }, { id: "draw", label: "Draw", icon: "d" }]} onToolChange={onToolChange} canUndo onUndo={onUndo} />);
    const crop = screen.getByRole("radio", { name: "Crop" });
    expect(crop).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(crop, { key: "ArrowRight" });
    expect(onToolChange).toHaveBeenCalledWith("draw");
    expect(screen.getByRole("button", { name: "Redo" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onUndo).toHaveBeenCalled();
  });
});

describe("VoiceRecorder", () => {
  it("records, counts seconds, stops and discards", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<VoiceRecorder onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: "Start recording" }));
    expect(screen.getByRole("status")).toHaveTextContent("Recording");
    act(() => { vi.advanceTimersByTime(3000); });
    expect(screen.getByText("0:03")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Stop recording" }));
    expect(onComplete).toHaveBeenCalledWith(3);
    fireEvent.click(screen.getByRole("button", { name: "Discard recording" }));
    expect(screen.getByText("0:00")).toBeInTheDocument();
  });
  it("stops at the max length", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<VoiceRecorder defaultState="recording" maxSeconds={2} onComplete={onComplete} />);
    act(() => { vi.advanceTimersByTime(2100); });
    expect(onComplete).toHaveBeenCalledWith(2);
  });
});

describe("HoverPreviewPlayer", () => {
  it("swaps in the preview on hover and plays on click", () => {
    const onPlay = vi.fn();
    render(<HoverPreviewPlayer title="Trailer" duration={95} poster={<i data-testid="poster" />} preview={<i data-testid="clip" />} onPlay={onPlay} />);
    const btn = screen.getByRole("button", { name: "Play Trailer, 1:35" });
    expect(screen.getByTestId("poster")).toBeInTheDocument();
    fireEvent.mouseEnter(btn);
    expect(screen.getByTestId("clip")).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onPlay).toHaveBeenCalled();
  });
});

describe("KaraokeLyrics", () => {
  it("highlights the line at the current time and seeks on click", () => {
    const onSeek = vi.fn();
    render(<KaraokeLyrics time={7} lines={[{ at: 0, text: "First" }, { at: 5, text: "Second" }, { at: 10, text: "Third" }]} onSeek={onSeek} />);
    expect(screen.getByText("Second").closest("li")).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByText("Third"));
    expect(onSeek).toHaveBeenCalledWith(10);
  });
});

describe("TimelineScrubber", () => {
  it("shows the current chapter and jumps to a marker", () => {
    const onTimeChange = vi.fn();
    render(<TimelineScrubber duration={100} time={55} onTimeChange={onTimeChange} markers={[{ at: 0, label: "Intro" }, { at: 50, label: "Demo" }]} />);
    expect(screen.getAllByText("Demo").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Intro, 0:00" }));
    expect(onTimeChange).toHaveBeenCalledWith(0);
  });
});

describe("VolumeControl", () => {
  it("mutes, and unmutes when the slider moves above zero", () => {
    const onMutedChange = vi.fn();
    render(<VolumeControl onMutedChange={onMutedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Mute" }));
    expect(onMutedChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("slider", { name: "Volume" })).toHaveAttribute("aria-valuetext", "0%");
    fireEvent.change(screen.getByRole("slider", { name: "Volume" }), { target: { value: "40" } });
    expect(onMutedChange).toHaveBeenLastCalledWith(false);
  });
});


describe("VideoCaptions", () => {
  it("shows the cue covering the time and hides on request", () => {
    const cues = [{ start: 0, end: 2, text: "Hello" }, { start: 2, end: 4, text: "World" }];
    const { rerender } = render(<VideoCaptions cues={cues} time={2.5} />);
    expect(screen.getByText("World")).toBeInTheDocument();
    rerender(<VideoCaptions cues={cues} time={2.5} hidden />);
    expect(screen.queryByText("World")).toBeNull();
  });
});
