"use client";

import { useState, type ReactNode } from "react";
import { ConnectionPill, SyncProgressToast, OfflineQueueList, ConflictResolutionCard, UploadQueue, DownloadRow, StorageUsageBar, BackupStatusCard, RateLimitMeter, ServiceStatusRow, IncidentTimeline, MaintenanceBanner, type ConnectionState } from "../../../packages/react/src";

const box = (node: ReactNode) => <div className="mx-auto w-full max-w-xl">{node}</div>;

function PillDemo() {
  const [s, setS] = useState<ConnectionState>("offline");
  return <div className="flex flex-wrap items-center gap-3"><ConnectionPill state={s} onRetry={() => setS("connecting")} /><button type="button" onClick={() => setS(s === "online" ? "offline" : "online")} className="min-h-11 rounded-xl border border-border bg-card px-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Toggle connection</button></div>;
}
function BackupDemo() {
  const [s, setS] = useState<"ok" | "running" | "failed">("ok");
  return <BackupStatusCard state={s} lastBackup="Today, 03:00" nextBackup="Tomorrow, 03:00" size="4.2 GB" error="Destination is full." onBackupNow={() => { setS("running"); window.setTimeout(() => setS("ok"), 2000); }} />;
}
function DownloadDemo() {
  const [paused, setPaused] = useState(false);
  return <DownloadRow name="design-assets.zip" size={52_000_000} received={21_000_000} speed={2_400_000} paused={paused} onPauseChange={setPaused} />;
}

/** Live examples for the status and collaboration docs pages. */
export const STATUS_DEMOS: Record<string, () => ReactNode> = {
  "connection-pill": () => box(<PillDemo />),
  "sync-progress-toast": () => box(<SyncProgressToast done={14} total={20} />),
  "offline-queue-list": () => box(<OfflineQueueList items={[{ id: "1", label: "Edit invoice 2026-014", queuedAt: "2 min ago" }, { id: "2", label: "Add comment on report", queuedAt: "5 min ago" }]} />),
  "conflict-resolution-card": () => box(<ConflictResolutionCard title="Meeting notes" mine={{ source: "You", modified: "10:02", content: "Ship on Friday." }} theirs={{ source: "Sam", modified: "10:04", content: "Ship on Monday." }} />),
  "upload-queue": () => box(<UploadQueue items={[{ id: "a", name: "hero.png", size: 4_000_000, sent: 2_600_000, status: "uploading" }, { id: "b", name: "report.pdf", size: 9_000_000, sent: 900_000, status: "failed" }, { id: "c", name: "logo.svg", size: 40_000, sent: 40_000, status: "done" }]} />),
  "download-row": () => box(<DownloadDemo />),
  "storage-usage-bar": () => box(<StorageUsageBar used={8_600_000_000} quota={10_000_000_000} onUpgrade={() => {}} />),
  "backup-status-card": () => box(<BackupDemo />),
  "rate-limit-meter": () => box(<RateLimitMeter used={820} limit={1000} resetInSeconds={754} label="API requests" />),
  "service-status-row": () => box(<div className="space-y-2"><ServiceStatusRow name="API" state="operational" uptime={99.98} history={["operational", "operational", "degraded", "operational", "operational", "operational", "operational"]} /><ServiceStatusRow name="Dashboard" state="degraded" uptime={99.4} history={["operational", "outage", "degraded", "degraded"]} /></div>),
  "incident-timeline": () => box(<IncidentTimeline title="Slow dashboard loads" updates={[{ id: "3", stage: "monitoring", time: "11:20", message: "A fix is live. We are watching load times." }, { id: "2", stage: "identified", time: "10:45", message: "A slow database query is the cause." }, { id: "1", stage: "investigating", time: "10:10", message: "We are looking into slow dashboard loads." }]} />),
  "maintenance-banner": () => box(<MaintenanceBanner start="2099-01-10T01:00:00Z" end="2099-01-10T03:00:00Z" message="Uploads will pause for a short time." />),
};
