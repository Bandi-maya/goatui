// Video and streaming UI family barrel. Not wired into src/index.ts: see docs/video-notes.md for the exact lines.
export { VideoControlBar, type VideoControlBarProps } from "./components/video-control-bar";
export { VideoSeekPreview, type VideoSeekPreviewProps } from "./components/video-seek-preview";
export { VideoQualityMenu, type VideoQualityMenuProps, type VideoQualityOption } from "./components/video-quality-menu";
export { VideoSubtitlePicker, type VideoSubtitlePickerProps, type SubtitleTrack } from "./components/video-subtitle-picker";
export { VideoEpisodeCard, type VideoEpisodeCardProps } from "./components/video-episode-card";
export { ContinueWatchingRow, type ContinueWatchingRowProps, type ContinueWatchingItem } from "./components/continue-watching-row";
export { StreamLiveBadge, type StreamLiveBadgeProps } from "./components/stream-live-badge";
export { StreamChatOverlay, type StreamChatOverlayProps, type StreamChatMessage } from "./components/stream-chat-overlay";
export { VideoPipFrame, type VideoPipFrameProps, type PipCorner } from "./components/video-pip-frame";
export { AutoplayCountdown, type AutoplayCountdownProps } from "./components/autoplay-countdown";
export { VideoChapterBar, type VideoChapterBarProps, type VideoChapter } from "./components/video-chapter-bar";
export { WatchPartyStrip, type WatchPartyStripProps, type WatchPartyMember, type WatchPartyState } from "./components/watch-party-strip";
export { compactCount, watchedFraction, chapterSpans } from "./components/video-utils";
