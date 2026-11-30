"use client";

import * as React from "react";
import {
  BulkActionBarCatalog as BulkActionBar, ColumnVisibilityMenuCatalog as ColumnVisibilityMenu, RolesPermissionsPanel, AuditLogViewer, UserInviteList,
  ApiUsageTable, WebhookDeliveryList, DomainVerifyList, FeatureFlagList, DeploymentList,
  ModerationQueue, IpAllowlistPanel, DeviceSessionList, DataExportPanel, BackupRestoreList,
} from "@goatui/react";

export const GALLERY_DEMOS_ADMIN_DATA: Record<string, () => React.ReactElement> = {
  "bulk-action-bar": () => <BulkActionBar />,
  "column-visibility-menu": () => <ColumnVisibilityMenu />,
  "roles-permissions-panel": () => <RolesPermissionsPanel />,
  "audit-log-viewer": () => <AuditLogViewer />,
  "user-invite-list": () => <UserInviteList />,
  "api-usage-table": () => <ApiUsageTable />,
  "webhook-delivery-list": () => <WebhookDeliveryList />,
  "domain-verify-list": () => <DomainVerifyList />,
  "feature-flag-list": () => <FeatureFlagList />,
  "deployment-list": () => <DeploymentList />,
  "moderation-queue": () => <ModerationQueue />,
  "ip-allowlist-panel": () => <IpAllowlistPanel />,
  "device-session-list": () => <DeviceSessionList />,
  "data-export-panel": () => <DataExportPanel />,
  "backup-restore-list": () => <BackupRestoreList />,
};
