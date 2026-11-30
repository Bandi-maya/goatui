# Gallery migration notes: Admin and data-management UI

Fifteen admin/data-management components for `@goatui/react`. The gallery has
no Admin category, so these are new designs in the package's editorial card
style (same precedent as the Page transitions batch: new designs where the
catalog has none), cleared name-by-name against the Tables, Search/filter,
Settings and Feeds workers.

## Components
BulkActionBar, ColumnVisibilityMenu, RolesPermissionsPanel, AuditLogViewer,
UserInviteList, ApiUsageTable, WebhookDeliveryList, DomainVerifyList,
FeatureFlagList, DeploymentList, ModerationQueue, IpAllowlistPanel,
DeviceSessionList, DataExportPanel, BackupRestoreList.

## Assignment items deliberately not built (covered elsewhere)
- KanbanBoard: shipped by the Group 3 worker (drag + keyboard); KanbanPage
  (Layout worker) and GlassKanbanColumn (glass worker) also exist.
- Inline edit cell: InlineEdit (worker A, Inputs) and CellEditTable (Tables
  worker) cover it.
- Row selection toolbar: RowSelectTable (Tables worker) owns row selection,
  and a standalone toolbar would duplicate BulkActionBar visually.
- Roles/permissions as a checkbox grid: that design already exists in the
  package as CheckboxMatrix (batch 9, the gallery PermissionGrid port).
  RolesPermissionsPanel is a deliberately different design: role tabs plus
  grouped switch rows.

## Wiring for the integrator

Paste this block at the END of `packages/react/src/index.ts`:

```ts
// Gallery migration: Admin and data-management UI
export { BulkActionBar, type BulkActionBarProps, type BulkAction } from "./components/bulk-action-bar";
export { ColumnVisibilityMenu, type ColumnVisibilityMenuProps, type VisibilityColumn } from "./components/column-visibility-menu";
export { RolesPermissionsPanel, type RolesPermissionsPanelProps, type RoleSummary, type PermissionGroup } from "./components/roles-permissions-panel";
export { AuditLogViewer, type AuditLogViewerProps, type AuditEntry, type AuditAction } from "./components/audit-log-viewer";
export { UserInviteList, type UserInviteListProps, type PendingInvite } from "./components/user-invite-list";
export { ApiUsageTable, type ApiUsageTableProps, type ApiUsageRow } from "./components/api-usage-table";
export { WebhookDeliveryList, type WebhookDeliveryListProps, type WebhookDelivery } from "./components/webhook-delivery-list";
export { DomainVerifyList, type DomainVerifyListProps, type DomainEntry, type DomainStatus } from "./components/domain-verify-list";
export { FeatureFlagList, type FeatureFlagListProps, type FeatureFlag } from "./components/feature-flag-list";
export { DeploymentList, type DeploymentListProps, type Deployment, type DeployStatus } from "./components/deployment-list";
export { ModerationQueue, type ModerationQueueProps, type ModerationItem } from "./components/moderation-queue";
export { IpAllowlistPanel, type IpAllowlistPanelProps, type AllowlistEntry } from "./components/ip-allowlist-panel";
export { DeviceSessionList, type DeviceSessionListProps, type DeviceSession } from "./components/device-session-list";
export { DataExportPanel, type DataExportPanelProps, type ExportJob } from "./components/data-export-panel";
export { BackupRestoreList, type BackupRestoreListProps, type BackupPoint } from "./components/backup-restore-list";
```
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Admin and data-management UI`.
- Docs entries: `app/docs/package/gallery-docs-admin-data.ts`
  (`GALLERY_DOCS_ADMIN_DATA`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-admin-data.tsx`
  (`GALLERY_DEMOS_ADMIN_DATA`) - keyed by slug, one per component.
- Tests: `packages/react/tests/admin-data-ui.test.tsx` (15 tests).

## Notes
- New icons appended to `src/lib/icons.tsx`: EyeIcon, EyeOffIcon,
  RefreshIcon, DownloadIcon, GlobeIcon, TrashIcon, ShieldIcon.
- RolesPermissionsPanel and FeatureFlagList reuse the package Switch
  primitive; ColumnVisibilityMenu renames nothing but Omit()s the native
  `hidden` attribute to keep its own `hidden?: string[]` prop.
- All state is uncontrolled with onChange callbacks; tone tokens only
  (bg-destructive/bg-success/bg-warning/bg-primary), no palette colors.
- Nearest-neighbor flags for the dedup pass: ColumnVisibilityMenu vs
  ChoiceMenu (menus worker), AuditLogViewer vs FilterableActivityFeed
  (Feeds), DeploymentList vs ChangelogList (Feeds), ModerationQueue vs
  QueueList (Feeds), DeviceSessionList vs AuthSessionCard (Auth worker),
  ApiUsageTable vs SettingsApiKeysPanel (Settings worker). All are
  deliberately different designs (tables/panels vs feeds/cards/panels with
  different content and interactions).

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, motion-reduce guards via useReducedMotion.
