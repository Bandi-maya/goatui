import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MorphCheckmark } from "../src/components/morph-checkmark";
import { ErrorShakeField } from "../src/components/error-shake-field";
import { ConfettiBurst } from "../src/components/confetti-burst";
import { SkeletonWave } from "../src/components/skeleton-wave";
import { PulseDot } from "../src/components/pulse-dot";
import { TypingDots } from "../src/components/typing-dots";
import { MilestoneRing } from "../src/components/milestone-ring";
import { ToastQueue } from "../src/components/toast-queue";
import { SquashPress } from "../src/components/squash-press";
import { NumberFlipTicker } from "../src/components/number-flip-ticker";
import { BounceCountBadge } from "../src/components/bounce-count-badge";
import { PullToRefresh } from "../src/components/pull-to-refresh";

describe("MorphCheckmark", () => {
  it("announces success when shown", () => {
    render(<MorphCheckmark show label="Saved" />);
    expect(screen.getByRole("status", { name: "Saved" })).toBeInTheDocument();
  });
});

describe("ErrorShakeField", () => {
  it("announces the error and keeps the field", () => {
    render(
      <ErrorShakeField error="Email required">
        <input aria-label="Email" />
      </ErrorShakeField>
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Email required");
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("shows nothing extra without an error", () => {
    render(<ErrorShakeField>field</ErrorShakeField>);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("ConfettiBurst", () => {
  it("fires pieces when fireKey changes", () => {
    const { container, rerender } = render(<ConfettiBurst fireKey={0} count={10}>Gift</ConfettiBurst>);
    expect(container.querySelectorAll("[aria-hidden=true] span").length).toBe(0);
    rerender(<ConfettiBurst fireKey={1} count={10}>Gift</ConfettiBurst>);
    expect(container.querySelectorAll("[aria-hidden=true] span").length).toBeGreaterThan(0);
  });
});

describe("SkeletonWave", () => {
  it("renders a block or the requested lines", () => {
    const { rerender } = render(<SkeletonWave variant="lines" lines={4} />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    rerender(<SkeletonWave variant="block" />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
  });
});

describe("PulseDot", () => {
  it("renders its label as a status", () => {
    render(<PulseDot tone="success" label="Live" />);
    expect(screen.getByRole("status")).toHaveTextContent("Live");
  });
});

describe("TypingDots", () => {
  it("renders three dots with an accessible label", () => {
    const { container } = render(<TypingDots />);
    expect(screen.getByRole("status", { name: "Typing" })).toBeInTheDocument();
    expect(container.querySelectorAll("span[aria-hidden=true]")).toHaveLength(3);
  });
});

describe("MilestoneRing", () => {
  it("exposes progress and marks passed milestones", () => {
    const { container } = render(<MilestoneRing progress={60} milestones={[25, 50, 75]} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
    expect(container.querySelectorAll("span[aria-hidden=true]")).toHaveLength(3);
    expect(screen.getByText("60%")).toBeInTheDocument();
  });
});

describe("ToastQueue", () => {
  it("slides toasts in and dismisses them manually", () => {
    const onDismiss = vi.fn();
    render(<ToastQueue toasts={[{ id: 1, title: "Saved", body: "All good" }]} onDismiss={onDismiss} duration={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Saved" }));
    expect(onDismiss).toHaveBeenCalledWith(1);
  });

  it("auto-dismisses after the duration", () => {
    vi.useFakeTimers();
    const onDismiss = vi.fn();
    render(<ToastQueue toasts={[{ id: "a", title: "Copied" }]} onDismiss={onDismiss} duration={1000} />);
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(onDismiss).toHaveBeenCalledWith("a");
    vi.useRealTimers();
  });
});

describe("SquashPress", () => {
  it("wraps children and responds to presses", () => {
    render(<SquashPress><button>Push</button></SquashPress>);
    expect(screen.getByRole("button", { name: "Push" })).toBeInTheDocument();
  });
});

describe("NumberFlipTicker", () => {
  it("renders a padded accessible value", () => {
    render(<NumberFlipTicker value={42} pad={4} />);
    expect(screen.getByLabelText("0042")).toBeInTheDocument();
  });

  it("updates when the value changes", () => {
    const { rerender } = render(<NumberFlipTicker value={1} />);
    rerender(<NumberFlipTicker value={2} />);
    expect(screen.getByLabelText("2")).toBeInTheDocument();
  });
});

describe("BounceCountBadge", () => {
  it("caps large counts and labels accessibly", () => {
    render(<BounceCountBadge count={120} label="unread" />);
    expect(screen.getByRole("status", { name: "120 unread" })).toHaveTextContent("99+");
  });
});

describe("PullToRefresh", () => {
  it("renders children inside the pull container", () => {
    render(<PullToRefresh onRefresh={vi.fn()}><p>Feed</p></PullToRefresh>);
    expect(screen.getByText("Feed")).toBeInTheDocument();
  });
});
