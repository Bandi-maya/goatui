# Video and streaming UI: wiring notes

New files only. `src/video.ts` is a local barrel for tests; per the parent, append exports at the END of `src/index.ts` instead.

**Order dependency:** these files import `components/audio-utils.ts` (Audio patch: formatClock, formatTimeLeft, activeIndexAt) and `components/creative-utils.ts` (Creative patch: useRovingKeys). Apply Creative, then Audio, then this patch. They also use the existing StatusBadge and UserAvatar.

## 1. src/index.ts (append at END)
```ts
export * from "./video";
```
Names: VideoControlBar, VideoSeekPreview, VideoQualityMenu, VideoSubtitlePicker, VideoEpisodeCard, ContinueWatchingRow, StreamLiveBadge, StreamChatOverlay, VideoPipFrame, AutoplayCountdown, VideoChapterBar, WatchPartyStrip, compactCount, watchedFraction, chapterSpans, plus types (VideoQualityOption, SubtitleTrack, ContinueWatchingItem, StreamChatMessage, PipCorner, VideoChapter, WatchPartyMember, WatchPartyState).
Collision check was against my own tree only (Media, Music, Gaming not visible to me). Names use Video, Stream and Watch prefixes. Likeliest clashes: `compactCount` (the Social family has `formatCount`, a different name on purpose), `SubtitleTrack`, `AutoplayCountdown`, `WatchPartyStrip`. If the Audio `EpisodeChapterList` and `VideoChapterBar` both stay, note they are separate on purpose. Rename with `as` at export if needed.

## 2. app/docs/package/components-data.ts
`import { GALLERY_DOCS_I } from "./gallery-docs-i";` and before the marker `  ...GALLERY_DOCS_I,`

## 3. app/docs/package/component-demo.tsx
`import { GALLERY_DEMOS_I } from "./gallery-demos-i";` and `  ...GALLERY_DEMOS_I,`

## 4. app/docs/package/component-families.ts
Add `"Video",` to FAMILY_ORDER (before "Other"). Add to SLUG_FAMILY:
```ts
  // Video
  "video-control-bar": "Video", "video-seek-preview": "Video", "video-quality-menu": "Video", "video-subtitle-picker": "Video", "video-episode-card": "Video", "continue-watching-row": "Video",
  "stream-live-badge": "Video", "stream-chat-overlay": "Video", "video-pip-frame": "Video", "autoplay-countdown": "Video", "video-chapter-bar": "Video", "watch-party-strip": "Video",
```

## 5. README.md
Add the line (and bump the count by 12):
`- **Video**: AutoplayCountdown, ContinueWatchingRow, StreamChatOverlay, StreamLiveBadge, VideoChapterBar, VideoControlBar, VideoEpisodeCard, VideoPipFrame, VideoQualityMenu, VideoSeekPreview, VideoSubtitlePicker, WatchPartyStrip`

## 6. Notes
- UI only. Nothing plays video, loads subtitles, streams chat or syncs a party. Wire your player and backend to the props and callbacks.
- VideoPipFrame is an in-page frame, not the browser Picture-in-Picture window, and it is not draggable.
- Quality and subtitle pickers are inline radio groups, not popover menus. Put them in a Popover or the control bar's `trailing` slot.
- Chat messages render as plain text. Do not pass user HTML. Moderation and rate limits are the backend's job.
- AutoplayCountdown fires `onComplete` once and never after Cancel. Its countdown restarts when `seconds` or `title` change.
- Pointer hover for VideoSeekPreview is wired by the host (see the control bar demo). Not covered by jsdom tests.
