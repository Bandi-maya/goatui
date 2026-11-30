# Gallery migration notes: Social profile and feed extras

Twelve social profile/feed components for `@goatui/react`, all new designs
in the package's editorial card style. Ten of the named items were already
claimed and were replaced, nine of them by the Social family's 8:01
delivery (15 components): profile header with stats row, follow button,
post card with media grid, story ring row, comment thread (also Messaging's
CommentThread + Editor's CommentComposer/ReplyContextBar), like and share
action bar (reaction picker/summary + share sheet + EmojiReactionBar),
suggested people card (follower list is the same design at grid size), poll
post card and mention autocomplete (Editor's UserSuggestionList + existing
MentionTextarea/MentionAutocompleteMenu); plus notification grouped row
(Notifications' ActivityGroupList/NotificationCenterList).

## Components
TrendingTopicRow, HashtagChipRow, AudiencePickerRow, FollowRequestCard,
BioLinkCard, InterestPickerGrid, ContentWarningCover, WhyThisPostRow,
MilestoneCelebrationCard, VerificationRequestCard, CommunityRulesCard,
BlockedAccountsRow.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Social profile and feed extras`:

```ts
export { TrendingTopicRow, type TrendingTopicRowProps, type TrendingTopic } from "./components/trending-topic-row";
export { HashtagChipRow, type HashtagChipRowProps, type Hashtag } from "./components/hashtag-chip-row";
export { AudiencePickerRow, type AudiencePickerRowProps, type AudienceOption } from "./components/audience-picker-row";
export { FollowRequestCard, type FollowRequestCardProps, type FollowRequest } from "./components/follow-request-card";
export { BioLinkCard, type BioLinkCardProps, type BioLink } from "./components/bio-link-card";
export { InterestPickerGrid, type InterestPickerGridProps, type Interest } from "./components/interest-picker-grid";
export { ContentWarningCover, type ContentWarningCoverProps } from "./components/content-warning-cover";
export { WhyThisPostRow, type WhyThisPostRowProps } from "./components/why-this-post-row";
export { MilestoneCelebrationCard, type MilestoneCelebrationCardProps } from "./components/milestone-celebration-card";
export { VerificationRequestCard, type VerificationRequestCardProps, type VerificationRequirement } from "./components/verification-request-card";
export { CommunityRulesCard, type CommunityRulesCardProps, type CommunityRule } from "./components/community-rules-card";
export { BlockedAccountsRow, type BlockedAccountsRowProps, type BlockedAccount } from "./components/blocked-accounts-row";
```

- Docs entries: `app/docs/package/gallery-docs-social-feed-extras.ts`
  (`GALLERY_DOCS_SOCIAL_FEED_EXTRAS`) - spread into the docs data like the
  other `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-social-feed-extras.tsx`
  (`GALLERY_DEMOS_SOCIAL_FEED_EXTRAS`) - keyed by slug, one per component.
- Tests: `packages/react/tests/social-feed-extras.test.tsx` (12 tests).

## Design decisions vs nearest neighbors
- HashtagChipRow is a wrapping row of selectable #tags with counts, not
  FilterChipsBar's removable filter chips.
- FollowRequestCard resolves requests (approve/decline), not the follower
  list's follow-back rows.
- TrendingTopicRow ranks topics with deltas; LeaderboardList ranks people.
- ContentWarningCover is a reveal gate over a post, not a post card.
- CommunityRulesCard is a numbered rules accordion; not FAQ accordions.
- BlockedAccountsRow manages blocked/muted lists; SettingsPanels manage
  settings.
- No new icons: reuses ArrowUp, ArrowDown, Globe, Check, ChevronDown, Eye,
  EyeOff, Shield.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, tone tokens only, tabular-nums on counts,
aria roles (group, radiogroup/radio, status, pressed, expanded) on the
interactive parts.
