# Social UI family: wiring notes

New files only. Nothing shared was edited. `src/social.ts` is a barrel that re-exports the family so tests and the integrator can import it without touching `src/index.ts`.

## 1. src/index.ts (append at END)
```ts
export * from "./social";
```
(or copy the individual lines from src/social.ts). Names added: SocialPostCard, PollCard, StoryRow, FollowerList, FollowButton, ProfileHeader, SocialStats, ReactionPicker, DEFAULT_REACTIONS, ReactionSummary, ShareSheet, EventInviteCard, GroupMemberGrid, LiveRoomCard, SocialCommentList, SocialLinkPreview, formatCount, formatRelative, plus prop types.
Collision check: only against my own tree. Not checked against Cards, Feeds, Messaging, Editor from other workers. Likely clash candidates: `formatCount`, `formatRelative` (generic names), `ReactionPicker`. Rename `ReactionSummary` was chosen to avoid EmojiReactionBar.

## 2. app/docs/package/components-data.ts
Add near the other imports: `import { GALLERY_DOCS_E } from "./gallery-docs-e";` and before the marker: `  ...GALLERY_DOCS_E,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_E } from "./gallery-demos-e";` and in the map: `  ...GALLERY_DEMOS_E,`

## 4. app/docs/package/component-families.ts
Add `"Social",` to FAMILY_ORDER (after "Feedback"), and the type grows with it. Then in SLUG_FAMILY:
```ts
  // Social
  "social-post-card": "Social", "poll-card": "Social", "story-row": "Social", "follower-list": "Social", "follow-button": "Social",
  "profile-header": "Social", "social-stats": "Social", "reaction-picker": "Social", "reaction-summary": "Social", "share-sheet": "Social",
  "event-invite-card": "Social", "group-member-grid": "Social", "live-room-card": "Social", "social-comment-list": "Social", "social-link-preview": "Social",
```

## 5. README.md
Count 89 becomes 104. Add a line:
`- **Social**: \`SocialCommentList\`, \`EventInviteCard\`, \`FollowButton\`, \`FollowerList\`, \`GroupMemberGrid\`, \`SocialLinkPreview\`, \`LiveRoomCard\`, \`PollCard\`, \`ProfileHeader\`, \`ReactionPicker\`, \`ReactionSummary\`, \`ShareSheet\`, \`SocialPostCard\`, \`SocialStats\`, \`StoryRow\``
The exports-vs-docs test only passes once steps 1 to 5 are all applied together.

## 6. Dependencies on existing components
UserAvatar, Button, Sheet, AvatarGroup, ToggleGroup, StatusBadge. No new packages.
