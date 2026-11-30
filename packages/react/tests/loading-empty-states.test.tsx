import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SkeletonTextBlock,
  SkeletonCardGrid,
  ShimmerList,
  NotFoundBlock,
  OfflineBanner,
  PermissionDeniedCard,
  MaintenanceBlock,
  FormErrorSummary,
  RateLimitNotice,
  PartialLoadErrorRow,
  UploadFailedRow,
  FirstUseEmptyState,
} from "../src";

describe("SkeletonTextBlock", () => {
  it("renders lines with a ragged last line and status role", () => {
    const { container } = render(<SkeletonTextBlock lines={4} heading lastLineWidth={0.5} />);
    expect(screen.getByRole("status")).toBeTruthy();
    const bones = container.querySelectorAll('[aria-hidden="true"]');
    expect(bones.length).toBe(5);
    expect((bones[4] as HTMLElement).style.width).toBe("50%");
  });
});

describe("SkeletonCardGrid", () => {
  it("renders the requested number of cards", () => {
    render(<SkeletonCardGrid cards={4} columns={2} />);
    expect(screen.getAllByTestId("skeleton-card").length).toBe(4);
  });
});

describe("ShimmerList", () => {
  it("renders rows with a shimmer sweep", () => {
    render(<ShimmerList rows={3} />);
    expect(screen.getAllByTestId("shimmer-row").length).toBe(3);
    expect(screen.getByRole("status")).toBeTruthy();
  });
});

describe("NotFoundBlock", () => {
  it("renders the code, home link and optional back action", () => {
    const onBack = vi.fn();
    render(<NotFoundBlock onBack={onBack} />);
    expect(screen.getByText("404")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Go home" }).getAttribute("href")).toBe("/");
    fireEvent.click(screen.getByRole("button", { name: "Go back" }));
    expect(onBack).toHaveBeenCalled();
  });
});

describe("OfflineBanner", () => {
  it("shows retrying state and fires onRetry", () => {
    vi.useFakeTimers();
    const onRetry = vi.fn();
    render(<OfflineBanner onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("button", { name: /Retry/ }));
    expect(onRetry).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /Retrying/ })).toBeTruthy();
    act(() => vi.advanceTimersByTime(1600));
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
    vi.useRealTimers();
  });
});

describe("PermissionDeniedCard", () => {
  it("renders the 403 card and fires the action", () => {
    const onAction = vi.fn();
    render(<PermissionDeniedCard onAction={onAction} />);
    expect(screen.getByText("403")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Request access" }));
    expect(onAction).toHaveBeenCalled();
  });
});

describe("MaintenanceBlock", () => {
  it("renders eta and optional status link", () => {
    render(<MaintenanceBlock eta="Back by 03:00" statusHref="/status" />);
    expect(screen.getByText("Back by 03:00")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Status page" }).getAttribute("href")).toBe("/status");
  });
});

describe("FormErrorSummary", () => {
  it("lists errors and reports clicks with the field key", () => {
    const onErrorClick = vi.fn();
    render(
      <FormErrorSummary
        errors={[
          { field: "email", label: "Email", message: "Enter a valid address" },
          { field: "name", message: "Required" },
        ]}
        onErrorClick={onErrorClick}
      />,
    );
    expect(screen.getByText("2 errors in this form")).toBeTruthy();
    fireEvent.click(screen.getByText(/Enter a valid address/));
    expect(onErrorClick).toHaveBeenCalledWith("email");
  });

  it("renders nothing with no errors", () => {
    const { container } = render(<FormErrorSummary errors={[]} />);
    expect(container.firstChild).toBeNull();
  });
});

describe("RateLimitNotice", () => {
  it("counts down and enables retry at zero", () => {
    vi.useFakeTimers();
    const onReset = vi.fn();
    render(<RateLimitNotice retryAfter={3} onReset={onReset} />);
    expect(screen.getByTestId("rate-limit-countdown").textContent).toBe("3s");
    expect((screen.getByRole("button", { name: "Try again" }) as HTMLButtonElement).disabled).toBe(true);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByTestId("rate-limit-countdown").textContent).toBe("ready");
    expect((screen.getByRole("button", { name: "Try again" }) as HTMLButtonElement).disabled).toBe(false);
    expect(onReset).toHaveBeenCalled();
    vi.useRealTimers();
  });
});

describe("PartialLoadErrorRow", () => {
  it("shows the failed count and fires onRetry", () => {
    const onRetry = vi.fn();
    render(<PartialLoadErrorRow failedCount={3} onRetry={onRetry} />);
    expect(screen.getByText("3 items failed to load.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe("UploadFailedRow", () => {
  it("renders the failure and fires retry and remove", () => {
    const onRetry = vi.fn();
    const onRemove = vi.fn();
    render(<UploadFailedRow fileName="report.pdf" reason="Timeout" onRetry={onRetry} onRemove={onRemove} />);
    expect(screen.getByText(/Upload failed: Timeout/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
    fireEvent.click(screen.getByLabelText("Remove report.pdf"));
    expect(onRemove).toHaveBeenCalled();
  });
});

describe("FirstUseEmptyState", () => {
  it("renders numbered steps and fires cta and skip", () => {
    const onCta = vi.fn();
    const onSkip = vi.fn();
    render(<FirstUseEmptyState onCta={onCta} onSkip={onSkip} />);
    expect(screen.getAllByRole("listitem").length).toBe(3);
    expect(screen.getByText("Create a project")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Create project" }));
    expect(onCta).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "I'll explore first" }));
    expect(onSkip).toHaveBeenCalled();
  });
});
