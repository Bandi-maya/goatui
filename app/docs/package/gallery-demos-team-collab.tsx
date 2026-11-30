"use client";

import * as React from "react";
import {
  LiveCursorBadge, PresenceRosterList, ShareAccessDialog, AccessRequestCard,
  VersionHistoryList, ApprovalRequestCard, ReviewStatusBadge, WatchersCard,
  EditingLockBanner, GuestAccessCard, StandupStatusCard, OnCallRosterCard,
} from "@goatui/react";

export const GALLERY_DEMOS_TEAM_COLLAB: Record<string, () => React.ReactElement> = {
  "live-cursor-badge": () => <LiveCursorBadge />,
  "presence-roster-list": () => <PresenceRosterList />,
  "share-access-dialog": () => <ShareAccessDialog />,
  "access-request-card": () => <AccessRequestCard />,
  "version-history-list": () => <VersionHistoryList />,
  "approval-request-card": () => <ApprovalRequestCard />,
  "review-status-badge": () => <ReviewStatusBadge />,
  "watchers-card": () => <WatchersCard />,
  "editing-lock-banner": () => <EditingLockBanner />,
  "guest-access-card": () => <GuestAccessCard />,
  "standup-status-card": () => <StandupStatusCard />,
  "on-call-roster-card": () => <OnCallRosterCard />,
};
