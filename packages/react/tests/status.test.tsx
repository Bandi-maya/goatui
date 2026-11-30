import { describe, expect, it, vi, afterEach } from "vitest";

afterEach(() => { vi.useRealTimers(); });
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ConnectionPill, SyncProgressToast, OfflineQueueList, ConflictResolutionCard, UploadQueue, DownloadRow, StorageUsageBar, BackupStatusCard, RateLimitMeter, ServiceStatusRow, IncidentTimeline, MaintenanceBanner } from "../src";

describe("ConnectionPill", () => {
  it("shows state words and retries when offline", async () => {
    const onRetry = vi.fn();
    const { rerender } = render(<ConnectionPill state="online" />);
    expect(screen.getByRole("status")).toHaveTextContent("Connected");
    rerender(<ConnectionPill state="offline" onRetry={onRetry} />);
    await userEvent.click(screen.getByRole("button", { name: /retry/i }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe("SyncProgressToast", () => {
  it("shows progress, done and error with retry", async () => {
    const onRetry = vi.fn();
    const { rerender } = render(<SyncProgressToast done={2} total={4} />);
    expect(screen.getByRole("progressbar", { name: "Sync progress" })).toHaveAttribute("aria-valuenow", "2");
    rerender(<SyncProgressToast done={4} total={4} />);
    expect(screen.getByText("All changes synced")).toBeInTheDocument();
    rerender(<SyncProgressToast done={2} total={4} error="Network lost" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("Network lost");
    await userEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalled();
  });
});

describe("OfflineQueueList", () => {
  it("discards items and flushes the rest", async () => {
    const onFlush = vi.fn();
    render(<OfflineQueueList items={[{ id: "1", label: "Edit A", queuedAt: "1m" }, { id: "2", label: "Edit B", queuedAt: "2m" }]} onFlush={onFlush} />);
    await userEvent.click(screen.getByRole("button", { name: "Discard Edit A" }));
    await userEvent.click(screen.getByRole("button", { name: "Send now" }));
    expect(onFlush).toHaveBeenCalledWith([expect.objectContaining({ id: "2" })]);
  });
});

describe("ConflictResolutionCard", () => {
  it("resolves with the chosen content once", async () => {
    const onResolve = vi.fn();
    render(<ConflictResolutionCard title="Notes" mine={{ source: "You", modified: "now", content: "A" }} theirs={{ source: "Sam", modified: "1m", content: "B" }} onResolve={onResolve} />);
    await userEvent.click(screen.getByRole("button", { name: /keep their version/i }));
    expect(onResolve).toHaveBeenCalledWith("theirs", "B");
    expect(screen.getByRole("status")).toHaveTextContent("Kept their version.");
    expect(screen.getByRole("button", { name: /keep your version/i })).toBeDisabled();
  });
});

describe("UploadQueue", () => {
  it("pauses, resumes, retries and removes", async () => {
    const onItemsChange = vi.fn();
    render(<UploadQueue onItemsChange={onItemsChange} items={[{ id: "a", name: "a.png", size: 1000, sent: 400, status: "uploading" }, { id: "b", name: "b.png", size: 1000, sent: 100, status: "failed" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Pause a.png" }));
    expect(screen.getByRole("button", { name: "Resume a.png" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Resume a.png" }));
    await userEvent.click(screen.getByRole("button", { name: "Retry b.png" }));
    expect(onItemsChange).toHaveBeenLastCalledWith(expect.arrayContaining([expect.objectContaining({ id: "b", status: "queued", sent: 0 })]));
    await userEvent.click(screen.getByRole("button", { name: "Remove a.png" }));
    expect(screen.queryByText("a.png")).toBeNull();
  });
});

describe("DownloadRow", () => {
  it("toggles pause and shows Open when done", async () => {
    const onPauseChange = vi.fn();
    const onOpen = vi.fn();
    const { rerender } = render(<DownloadRow name="f.zip" size={1000} received={500} speed={100} onPauseChange={onPauseChange} />);
    expect(screen.getByText(/5s left/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(onPauseChange).toHaveBeenCalledWith(true);
    rerender(<DownloadRow name="f.zip" size={1000} received={1000} onOpen={onOpen} />);
    await userEvent.click(screen.getByRole("button", { name: "Open" }));
    expect(onOpen).toHaveBeenCalled();
  });
});

describe("StorageUsageBar", () => {
  it("changes level and offers upgrade", async () => {
    const onUpgrade = vi.fn();
    const { rerender } = render(<StorageUsageBar used={50} quota={100} onUpgrade={onUpgrade} />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<StorageUsageBar used={96} quota={100} onUpgrade={onUpgrade} />);
    expect(screen.getByText("Almost full")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Get more storage" }));
    expect(onUpgrade).toHaveBeenCalled();
  });
});

describe("BackupStatusCard", () => {
  it("disables Back up now while running", async () => {
    const onBackupNow = vi.fn();
    const { rerender } = render(<BackupStatusCard state="ok" lastBackup="today" onBackupNow={onBackupNow} />);
    await userEvent.click(screen.getByRole("button", { name: "Back up now" }));
    expect(onBackupNow).toHaveBeenCalled();
    rerender(<BackupStatusCard state="running" />);
    expect(screen.getByRole("button", { name: /Backing up/ })).toBeDisabled();
    rerender(<BackupStatusCard state="failed" error="Disk full" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Disk full");
  });
});

describe("RateLimitMeter", () => {
  it("counts down to reset", () => {
    vi.useFakeTimers();
    render(<RateLimitMeter used={90} limit={100} resetInSeconds={5} />);
    expect(screen.getByText("10 left")).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByText("3s")).toBeInTheDocument();
    vi.useRealTimers();
  });
});

describe("ServiceStatusRow and IncidentTimeline", () => {
  it("show states in words", () => {
    render(<><ServiceStatusRow name="API" state="degraded" uptime={99.9} history={["operational", "outage"]} /><IncidentTimeline title="Slow API" updates={[{ id: "2", stage: "monitoring", time: "10:30", message: "Fix deployed." }, { id: "1", stage: "investigating", time: "10:00", message: "Looking." }]} /></>);
    expect(screen.getByText("Degraded")).toBeInTheDocument();
    expect(screen.getByLabelText("Outage")).toBeInTheDocument();
    expect(screen.getAllByText("Monitoring").length).toBeGreaterThan(0);
  });
});

describe("MaintenanceBanner", () => {
  it("is scheduled, then in progress, then gone; dismiss works", async () => {
    const start = "2026-12-01T10:00:00Z", end = "2026-12-01T12:00:00Z";
    const { rerender, container } = render(<MaintenanceBanner start={start} end={end} now={new Date("2026-12-01T09:00:00Z")} />);
    expect(screen.getByText("Scheduled maintenance.")).toBeInTheDocument();
    rerender(<MaintenanceBanner start={start} end={end} now={new Date("2026-12-01T11:00:00Z")} />);
    expect(screen.getByText("Maintenance in progress.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Dismiss maintenance notice" }));
    expect(container).toBeEmptyDOMElement();
    const r2 = render(<MaintenanceBanner start={start} end={end} now={new Date("2026-12-02T00:00:00Z")} />);
    expect(r2.container).toBeEmptyDOMElement();
  });
});
