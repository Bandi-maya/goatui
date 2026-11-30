"use client";

import * as React from "react";
import { AutoplayCountdown, ContinueWatchingRowWorker as ContinueWatchingRow, StreamChatOverlay, StreamLiveBadge, VideoChapterBar, VideoControlBar, VideoEpisodeCard, VideoPipFrame, VideoQualityMenu, VideoSeekPreview, VideoSubtitlePicker, WatchPartyStrip, type StreamChatMessage } from "@goatui/react";

const DURATION = 600;
const CHAPTERS = [{ id: "a", title: "Intro", start: 0 }, { id: "b", title: "The setup", start: 90 }, { id: "c", title: "Main event", start: 300 }, { id: "d", title: "Wrap up", start: 520 }];

function PlayerDemo() {
  const [t, setT] = React.useState(120);
  const [playing, setPlaying] = React.useState(false);
  const [muted, setMuted] = React.useState(false);
  const [fs, setFs] = React.useState(false);
  const [hover, setHover] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => Math.min(DURATION, x + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  const chapter = [...CHAPTERS].reverse().find((c) => c.start <= (hover ?? t) * 1);
  return (
    <div className="grid max-w-xl gap-3">
      <div className="relative" onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setHover(Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * DURATION); }} onPointerLeave={() => setHover(null)}>
        <VideoSeekPreview visible={hover !== null} fraction={(hover ?? 0) / DURATION} time={hover ?? 0} label={chapter?.title} />
        <VideoChapterBar duration={DURATION} currentTime={t} chapters={CHAPTERS} onSeek={setT} />
      </div>
      <VideoControlBar playing={playing} currentTime={t} duration={DURATION} onPlayPause={() => setPlaying((p) => !p)} onSeek={setT} muted={muted} onMutedChange={setMuted} fullscreen={fs} onFullscreenChange={setFs} />
    </div>
  );
}

function ChatDemo() {
  const [msgs, setMsgs] = React.useState<StreamChatMessage[]>([{ id: "1", author: "Asha", badge: "HOST", text: "Welcome in." }, { id: "2", author: "Ravi", text: "Sound is great today." }]);
  return <StreamChatOverlay messages={msgs} onSend={(text) => setMsgs((m) => [...m, { id: String(m.length + 1), author: "You", text }])} />;
}

/** Demos keyed by docs slug: Video and streaming UI. */
export const GALLERY_DEMOS_I: Record<string, () => React.ReactElement> = {
  "video-control-bar": () => <PlayerDemo />,
  "video-seek-preview": () => <div className="relative h-40 max-w-md"><VideoSeekPreview fraction={0.4} time={240} label="The setup" className="!bottom-8" /><div className="absolute inset-x-0 bottom-0 h-2 rounded-full bg-muted" /></div>,
  "video-quality-menu": () => <VideoQualityMenu autoResolution="720p" options={[{ id: "auto", label: "Auto" }, { id: "1080", label: "1080p", detail: "HD" }, { id: "720", label: "720p" }, { id: "480", label: "480p" }]} />,
  "video-subtitle-picker": () => <VideoSubtitlePicker defaultValue="en" tracks={[{ id: "en", label: "English" }, { id: "hi", label: "Hindi" }, { id: "es", label: "Spanish", auto: true }]} />,
  "video-episode-card": () => <div className="grid max-w-sm gap-3"><VideoEpisodeCard title="Pilot" number="S1 E1" description="A quiet town gets a loud visitor." duration={1500} position={600} current onPlay={() => {}} /><VideoEpisodeCard title="The setup" number="S1 E2" duration={1620} onPlay={() => {}} /></div>,
  "continue-watching-row": () => <div className="max-w-xl"><ContinueWatchingRow onResume={() => {}} onRemove={() => {}} items={[{ id: "a", title: "Harbour lights", subtitle: "S2 E4", position: 1200, duration: 2700 }, { id: "b", title: "Night shift", position: 5400, duration: 7200 }, { id: "c", title: "Paper boats", subtitle: "S1 E1", position: 200, duration: 1500 }]} /></div>,
  "stream-live-badge": () => <div className="flex gap-3"><StreamLiveBadge viewers={1280} /><StreamLiveBadge live={false} /></div>,
  "stream-chat-overlay": () => <ChatDemo />,
  "video-pip-frame": () => <VideoPipFrame title="Harbour lights" onExpand={() => {}} onClose={() => {}} onPlayPause={() => {}} playing><div className="flex h-full items-center justify-center text-xs text-muted-foreground">video</div></VideoPipFrame>,
  "autoplay-countdown": () => <AutoplayCountdown title="S2 E5 · Low tide" seconds={8} onPlayNow={() => {}} />,
  "video-chapter-bar": () => <div className="max-w-xl"><VideoChapterBar duration={DURATION} currentTime={200} chapters={CHAPTERS} /></div>,
  "watch-party-strip": () => <div className="max-w-md"><WatchPartyStrip onInvite={() => {}} members={[{ id: "1", name: "Asha", host: true }, { id: "2", name: "Ravi", state: "buffering" }, { id: "3", name: "Meera" }, { id: "4", name: "Dev", state: "away" }]} /></div>,
};
