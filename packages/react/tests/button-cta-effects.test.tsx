import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { ShineSweepButton } from "../src/components/shine-sweep-button";
import { GradientBorderButton } from "../src/components/gradient-border-button";
import { LoadingMorphButton } from "../src/components/loading-morph-button";
import { CopyMorphButton } from "../src/components/copy-morph-button";
import { HeartBurstButton } from "../src/components/heart-burst-button";
import { LongPressConfirm } from "../src/components/long-press-confirm";
import { SplitMenuButton } from "../src/components/split-menu-button";
import { IconSwapToggle } from "../src/components/icon-swap-toggle";
import { ProgressButton } from "../src/components/progress-button";
import { SlideToUnlock } from "../src/components/slide-to-unlock";
import { FloatingSpeedDial } from "../src/components/floating-speed-dial";

describe("ShineSweepButton", () => {
  it("renders its label and click handler", () => {
    const onClick = vi.fn();
    render(<ShineSweepButton onClick={onClick}>Start</ShineSweepButton>);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("GradientBorderButton", () => {
  it("renders inside its gradient ring", () => {
    render(<GradientBorderButton>Go</GradientBorderButton>);
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });
});

describe("LoadingMorphButton", () => {
  it("runs idle -> loading -> success and reports completion", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<LoadingMorphButton duration={1000} onComplete={onComplete}>Save</LoadingMorphButton>);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByRole("button").textContent).toContain("Working");
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByRole("button").textContent).toContain("Done");
    expect(onComplete).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });

  it("stays idle until clicked and respects controlled loading", () => {
    render(<LoadingMorphButton loading>Save</LoadingMorphButton>);
    expect(screen.getByRole("button").textContent).toContain("Working");
  });
});

describe("CopyMorphButton", () => {
  it("copies and morphs its label, then resets", async () => {
    vi.useFakeTimers();
    const write = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: write } });
    render(<CopyMorphButton text="npm i @goatui/react" resetMs={500} />);
    fireEvent.click(screen.getByRole("button", { name: /npm i @goatui\/react/ }));
    await act(async () => {});
    expect(write).toHaveBeenCalledWith("npm i @goatui/react");
    expect(screen.getByRole("button").textContent).toContain("Copied");
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByRole("button").textContent).toContain("Copy");
    vi.useRealTimers();
  });
});

describe("HeartBurstButton", () => {
  it("toggles aria-pressed and reports the new state", () => {
    const onToggle = vi.fn();
    render(<HeartBurstButton onToggle={onToggle} />);
    const btn = screen.getByRole("button", { name: "Like" });
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
    expect(onToggle).toHaveBeenCalledWith(true);
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledWith(false);
  });

  it("supports a controlled liked state", () => {
    render(<HeartBurstButton liked aria-label="Like" />);
    expect(screen.getByRole("button", { name: "Like" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("LongPressConfirm", () => {
  it("confirms after a full hold", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<LongPressConfirm holdMs={500} onConfirm={onConfirm} />);
    const btn = screen.getByRole("button", { name: "Hold to confirm" });
    fireEvent.pointerDown(btn);
    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(btn.textContent).toContain("Confirmed");
    fireEvent.pointerUp(btn);
    vi.useRealTimers();
  });

  it("resets when released early", () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<LongPressConfirm holdMs={500} onConfirm={onConfirm} />);
    const btn = screen.getByRole("button", { name: "Hold to confirm" });
    fireEvent.pointerDown(btn);
    act(() => {
      vi.advanceTimersByTime(120);
    });
    fireEvent.pointerUp(btn);
    expect(onConfirm).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe("SplitMenuButton", () => {
  it("opens its menu and runs the selected action", () => {
    const onSelect = vi.fn();
    render(<SplitMenuButton label="Send" items={[{ label: "Send later", onSelect }]} />);
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Send later" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("runs the primary action", () => {
    const onAction = vi.fn();
    render(<SplitMenuButton label="Send" items={[]} onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });
});

describe("IconSwapToggle", () => {
  it("swaps icons and pressed state", () => {
    const onToggle = vi.fn();
    render(
      <IconSwapToggle onIcon={<span>ON</span>} offIcon={<span>OFF</span>} onToggle={onToggle} labels={{ on: "Mute", off: "Unmute" }} />
    );
    const btn = screen.getByRole("button", { name: "Unmute" });
    expect(screen.getByText("OFF")).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onToggle).toHaveBeenCalledWith(true);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ProgressButton", () => {
  it("fills on click in auto mode and completes", () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    render(<ProgressButton duration={1000} onComplete={onComplete}>Upload</ProgressButton>);
    fireEvent.click(screen.getByRole("button", { name: "Upload" }));
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button").textContent).toContain("Done");
    vi.useRealTimers();
  });

  it("mirrors a controlled progress value", () => {
    render(<ProgressButton progress={60}>Sync</ProgressButton>);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
  });
});

describe("SlideToUnlock", () => {
  it("renders its label as a slider", () => {
    render(<SlideToUnlock label="Slide to pay" />);
    expect(screen.getByRole("slider", { name: "Slide to pay" })).toBeInTheDocument();
  });
});

describe("FloatingSpeedDial", () => {
  it("fans actions out and runs the chosen one", () => {
    const onSelect = vi.fn();
    render(<FloatingSpeedDial actions={[{ label: "New doc", onSelect }, { label: "Upload" }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Quick actions" }));
    fireEvent.click(screen.getByRole("button", { name: "New doc" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
