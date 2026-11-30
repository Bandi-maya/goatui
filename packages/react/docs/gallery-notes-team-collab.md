# Gallery migration notes: Team and collaboration UI

Twelve team/collaboration components for `@goatui/react`, all new designs in
the package's editorial card style. Seven of the originally named items were
already claimed and were replaced: presence avatar stack
(OverflowGroupAvatar/AvatarStackFan/GlassAvatarGroup/AssigneeStack all
exist), comment thread panel (Messaging's CommentThread + Editor's
CommentComposer/ReplyContextBar), mention picker (UserSuggestionList +
MentionTextarea/MentionAutocompleteMenu), activity log row (AuditLogViewer +
ActivityFeed), approval queue (ApprovalQueueWidget - this ships the single
request card), task assignee picker (AssigneeCombobox exists), invite members
row (UserInviteList + InviteTeammatesForm), permission role table
(RolesPermissionsPanel + CheckboxMatrix).

## Components
LiveCursorBadge, PresenceRosterList, ShareAccessDialog, AccessRequestCard,
VersionHistoryList, ApprovalRequestCard, ReviewStatusBadge, WatchersCard,
EditingLockBanner, GuestAccessCard, StandupStatusCard, OnCallRosterCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Team and collaboration UI`:

```ts
export { LiveCursorBadge, type LiveCursorBadgeProps, type LiveCursor } from "./components/live-cursor-badge";
export { PresenceRosterList, type PresenceRosterListProps, type PresencePerson, type PresenceState } from "./components/presence-roster-list";
export { ShareAccessDialog, type ShareAccessDialogProps, type SharePerson, type AccessLevel } from "./components/share-access-dialog";
export { AccessRequestCard, type AccessRequestCardProps, type AccessRequest, type GrantLevel } from "./components/access-request-card";
export { VersionHistoryList, type VersionHistoryListProps, type DocVersion } from "./components/version-history-list";
export { ApprovalRequestCard, type ApprovalRequestCardProps, type ApprovalRequest } from "./components/approval-request-card";
export { ReviewStatusBadge, type ReviewStatusBadgeProps, type ReviewStatus } from "./components/review-status-badge";
export { WatchersCard, type WatchersCardProps, type Watcher } from "./components/watchers-card";
export { EditingLockBanner, type EditingLockBannerProps, type EditingLock } from "./components/editing-lock-banner";
export { GuestAccessCard, type GuestAccessCardProps, type GuestAccess } from "./components/guest-access-card";
export { StandupStatusCard, type StandupStatusCardProps, type StandupEntry } from "./components/standup-status-card";
export { OnCallRosterCard, type OnCallRosterCardProps, type OnCallShift } from "./components/on-call-roster-card";
```

- Docs entries: `app/docs/package/gallery-docs-team-collab.ts`
  (`GALLERY_DOCS_TEAM_COLLAB`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-team-collab.tsx`
  (`GALLERY_DEMOS_TEAM_COLLAB`) - keyed by slug, one per component.
- Tests: `packages/react/tests/team-collab-ui.test.tsx` (14 tests).

## Design decisions vs nearest neighbors
- LiveCursorBadge is a canvas with labeled name flags, not a cursor effect
  (CursorTrail/CursorSpotlight).
- PresenceRosterList is a roster list with activities, not an avatar stack
  and not AgentStatusList (support capacity bars).
- ShareAccessDialog is an access-management surface, not Mobile's
  ShareActionsSheet (share destinations).
- ApprovalRequestCard is one request with comment, not the
  ApprovalQueueWidget queue.
- VersionHistoryList is document versions with restore, not ChangelogList
  (release notes).
- No new icons: reuses Check, X, ChevronDown, Clock, Refresh, Globe, Eye.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, aria roles (dialog, status,
switch, menu/menuitemradio, progressbar) on the interactive parts.
