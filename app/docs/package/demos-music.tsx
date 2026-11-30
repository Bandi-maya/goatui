"use client";

import * as React from "react";
import {
  AlbumTile, AudioPlayerBar, EpisodeShowCard, LevelMeterBars, LyricsView, NowPlayingSheet, PeaksSeekBar, PlaybackRateButton,
  PlayQueue, PlaylistHeaderWorker as PlaylistHeader, TrackRow, VolumeSlider,
} from "@goatui/react";

const PEAKS = Array.from({ length: 64 }, (_, i) => 0.2 + 0.7 * Math.abs(Math.sin(i * 0.5) * Math.cos(i * 0.13)));
const LINES = [{ time: 0, text: "Streetlights hum along the avenue" }, { time: 6, text: "I count the miles in the rear view" }, { time: 12, text: "Every turn I take leads back to you" }, { time: 18, text: "Night drive, keep the engine low" }, { time: 24, text: "Nowhere left that we need to go" }];

const Bar = () => { const [p, setP] = React.useState(false), [t, setT] = React.useState(64); return <AudioPlayerBar className="w-full max-w-2xl" title="Night Drive" artist="Neon Harbor" playing={p} position={t} duration={214} onPlayingChange={setP} onSeek={setT} />; };
const Peaks = () => { const [t, setT] = React.useState(70); return <PeaksSeekBar className="w-full max-w-md" peaks={PEAKS} position={t} duration={180} onSeek={setT} />; };
const Queue = () => { const [q, setQ] = React.useState([{ id: "a", title: "Low Tide", artist: "Neon Harbor", duration: 201 }, { id: "b", title: "Glass Rooms", artist: "Ana Vale", duration: 188 }, { id: "c", title: "Slow Fade", artist: "Oz", duration: 242 }]); return <PlayQueue className="w-full max-w-md" nowPlaying={{ id: "n", title: "Night Drive", artist: "Neon Harbor", duration: 214 }} upNext={q} onRemove={(id) => setQ((x) => x.filter((i) => i.id !== id))} onClear={() => setQ([])} onMove={(id, to) => setQ((x) => { const from = x.findIndex((i) => i.id === id), n = [...x]; const [m] = n.splice(from, 1); n.splice(to, 0, m); return n; })} />; };
const Sheet = () => { const [p, setP] = React.useState(true), [t, setT] = React.useState(80); return <NowPlayingSheet title="Night Drive" artist="Neon Harbor" album="After Hours" playing={p} position={t} duration={214} onPlayingChange={setP} onSeek={setT} />; };
const Lyrics = () => { const [t, setT] = React.useState(13); return <LyricsView className="w-full max-w-md" lines={LINES} position={t} onLineSelect={setT} />; };
const Meter = () => { const [l, setL] = React.useState(() => Array.from({ length: 16 }, (_, i) => 0.3 + 0.5 * Math.abs(Math.sin(i)))); React.useEffect(() => { const id = setInterval(() => setL(Array.from({ length: 16 }, () => 0.1 + Math.random() * 0.9)), 160); return () => clearInterval(id); }, []); return <LevelMeterBars className="w-full max-w-xs" levels={l} />; };
const Row = () => { const [on, setOn] = React.useState(2), [liked, setLiked] = React.useState<number[]>([1]); const T = [["Streetlights", "Neon Harbor", 201], ["Low Tide", "Neon Harbor", 188], ["Glass Rooms", "Ana Vale", 242]] as const; return <div className="w-full max-w-md">{T.map((r, i) => <TrackRow key={r[0]} index={i + 1} title={r[0]} artist={r[1]} duration={r[2]} playing={on === i + 1} explicit={i === 1} liked={liked.includes(i)} onPlay={() => setOn(i + 1)} onLikedChange={(v) => setLiked((x) => (v ? [...x, i] : x.filter((k) => k !== i)))} />)}</div>; };

export const MUSIC_DEMOS: Record<string, () => React.ReactElement> = {
  "audio-player-bar": () => <Bar />,
  "track-row": () => <Row />,
  "album-tile": () => <AlbumTile title="After Hours" artist="Neon Harbor" year={2024} tracks={11} onPlay={() => undefined} onOpen={() => undefined} />,
  "playlist-header": () => <PlaylistHeader className="w-full max-w-xl" title="Deep Focus" owner="Ana" description="Quiet instrumentals for long work sessions." trackCount={48} totalSeconds={11400} onPlay={() => undefined} onShuffle={() => undefined} />,
  "peaks-seek-bar": () => <Peaks />,
  "play-queue": () => <Queue />,
  "now-playing-sheet": () => <Sheet />,
  "episode-show-card": () => <EpisodeShowCard className="w-full max-w-md" show="The Build Log" title="Shipping small, shipping often" summary="Two founders talk about weekly releases, what they cut, and why the second version was smaller than the first." date="Nov 24" duration={2700} heard={900} />,
  "lyrics-view": () => <Lyrics />,
  "volume-slider": () => <VolumeSlider className="w-full max-w-xs" defaultValue={65} />,
  "level-meter-bars": () => <Meter />,
  "playback-rate-button": () => <PlaybackRateButton defaultValue={1.25} />,
};
