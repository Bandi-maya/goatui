import type { ComponentDoc } from "./components-data";

/** Docs entries for the status and collaboration family, spread at the end of COMPONENT_DOCS. */
export const STATUS_DOCS: ComponentDoc[] = [
  {
    "slug": "connection-pill",
    "name": "ConnectionPill",
    "description": "Connection status pill with words and a Retry action when offline.",
    "usage": "import { ConnectionPill } from \"@goatui/react\";\n\n<ConnectionPill state={state} />",
    "propsTitle": "ConnectionPill",
    "props": [
      {
        "name": "state",
        "type": "ConnectionState",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onRetry",
        "type": "() => void",
        "default": "undefined",
        "description": "Called when the pill is pressed while offline, to retry. When omitted the pill is not a button."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "sync-progress-toast",
    "name": "SyncProgressToast",
    "description": "Sync toast with progress, done and error with Retry.",
    "usage": "import { SyncProgressToast } from \"@goatui/react\";\n\n<SyncProgressToast done={done} />",
    "propsTitle": "SyncProgressToast",
    "props": [
      {
        "name": "done",
        "type": "number",
        "default": "required",
        "description": "Items synced so far."
      },
      {
        "name": "total",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "error",
        "type": "string",
        "default": "undefined",
        "description": "Set when sync failed. Shows the message and a Retry button."
      },
      {
        "name": "onRetry",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onDismiss",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "offline-queue-list",
    "name": "OfflineQueueList",
    "description": "Actions waiting for a connection, with Discard and Send now.",
    "usage": "import { OfflineQueueList } from \"@goatui/react\";\n\n<OfflineQueueList items={items} />",
    "propsTitle": "OfflineQueueList",
    "props": [
      {
        "name": "items",
        "type": "readonly QueuedAction[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onItemsChange",
        "type": "(items: QueuedAction[]) => void",
        "default": "undefined",
        "description": "Called with the remaining ids after a discard."
      },
      {
        "name": "onFlush",
        "type": "(items: QueuedAction[]) => void",
        "default": "undefined",
        "description": "Called with the queue when Send now is pressed. Items stay until you update them."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "conflict-resolution-card",
    "name": "ConflictResolutionCard",
    "description": "Two versions side by side; keep one.",
    "usage": "import { ConflictResolutionCard } from \"@goatui/react\";\n\n<ConflictResolutionCard title={title} />",
    "propsTitle": "ConflictResolutionCard",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "mine",
        "type": "ConflictVersion",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "theirs",
        "type": "ConflictVersion",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onResolve",
        "type": "(choice: \"mine\" | \"theirs\", content: string) => void",
        "default": "undefined",
        "description": "Called with the chosen side and its content."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "upload-queue",
    "name": "UploadQueue",
    "description": "Upload queue with Pause, Resume, Retry and Remove.",
    "usage": "import { UploadQueue } from \"@goatui/react\";\n\n<UploadQueue items={items} />",
    "propsTitle": "UploadQueue",
    "props": [
      {
        "name": "items",
        "type": "readonly UploadItem[]",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "onItemsChange",
        "type": "(items: UploadItem[]) => void",
        "default": "undefined",
        "description": "Called with the new list after Pause, Resume, Retry or Remove. Your uploader reacts to the status."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "download-row",
    "name": "DownloadRow",
    "description": "Download manager row with speed, time left, Pause and Cancel.",
    "usage": "import { DownloadRow } from \"@goatui/react\";\n\n<DownloadRow name={name} />",
    "propsTitle": "DownloadRow",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "size",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "received",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "speed",
        "type": "number",
        "default": "undefined",
        "description": "Speed in bytes per second, shown while active."
      },
      {
        "name": "paused",
        "type": "boolean",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onPauseChange",
        "type": "(paused: boolean) => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onCancel",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onOpen",
        "type": "() => void",
        "default": "undefined",
        "description": "Shown when finished."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "storage-usage-bar",
    "name": "StorageUsageBar",
    "description": "Storage meter that turns warning and critical.",
    "usage": "import { StorageUsageBar } from \"@goatui/react\";\n\n<StorageUsageBar used={used} />",
    "propsTitle": "StorageUsageBar",
    "props": [
      {
        "name": "used",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "quota",
        "type": "number",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "warnAt",
        "type": "number",
        "default": "undefined",
        "description": "Fraction at which the bar turns to a warning. Default 0.8."
      },
      {
        "name": "criticalAt",
        "type": "number",
        "default": "undefined",
        "description": "Fraction at which it turns critical. Default 0.95."
      },
      {
        "name": "onUpgrade",
        "type": "() => void",
        "default": "undefined",
        "description": "Shown when the warning level is reached."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "backup-status-card",
    "name": "BackupStatusCard",
    "description": "Backup status with last and next run and Back up now.",
    "usage": "import { BackupStatusCard } from \"@goatui/react\";\n\n<BackupStatusCard state={state} />",
    "propsTitle": "BackupStatusCard",
    "props": [
      {
        "name": "lastBackup",
        "type": "string",
        "default": "undefined",
        "description": "Last successful backup, as display text."
      },
      {
        "name": "nextBackup",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "state",
        "type": "\"ok\" | \"running\" | \"failed\"",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "error",
        "type": "string",
        "default": "undefined",
        "description": "Failure message."
      },
      {
        "name": "size",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "onBackupNow",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "service-status-row",
    "name": "ServiceStatusRow",
    "description": "Status page row with state, uptime and recent days.",
    "usage": "import { ServiceStatusRow } from \"@goatui/react\";\n\n<ServiceStatusRow name={name} />",
    "propsTitle": "ServiceStatusRow",
    "props": [
      {
        "name": "name",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "state",
        "type": "ServiceState",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "uptime",
        "type": "number",
        "default": "undefined",
        "description": "Uptime over the period shown, as a percent."
      },
      {
        "name": "history",
        "type": "readonly ServiceState[]",
        "default": "undefined",
        "description": "Daily states for the last days, oldest first."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "incident-timeline",
    "name": "IncidentTimeline",
    "description": "Incident updates in order with stage words.",
    "usage": "import { IncidentTimeline } from \"@goatui/react\";\n\n<IncidentTimeline title={title} />",
    "propsTitle": "IncidentTimeline",
    "props": [
      {
        "name": "title",
        "type": "string",
        "default": "required",
        "description": "Optional setting."
      },
      {
        "name": "updates",
        "type": "readonly IncidentUpdate[]",
        "default": "required",
        "description": "Updates, newest first."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  },
  {
    "slug": "maintenance-banner",
    "name": "MaintenanceBanner",
    "description": "Maintenance notice that follows its time window.",
    "usage": "import { MaintenanceBanner } from \"@goatui/react\";\n\n<MaintenanceBanner start={start} />",
    "propsTitle": "MaintenanceBanner",
    "props": [
      {
        "name": "start",
        "type": "string",
        "default": "required",
        "description": "Start time as an ISO string."
      },
      {
        "name": "end",
        "type": "string",
        "default": "required",
        "description": "End time as an ISO string."
      },
      {
        "name": "message",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "now",
        "type": "Date",
        "default": "undefined",
        "description": "Overrides the current time, for tests and previews."
      },
      {
        "name": "onDismiss",
        "type": "() => void",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Optional setting."
      },
      {
        "name": "className",
        "type": "string",
        "default": "undefined",
        "description": "Merged last onto the root element."
      }
    ]
  }
];
