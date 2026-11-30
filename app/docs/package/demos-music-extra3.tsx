"use client";

import * as React from "react";
import {
  AlbumTrackRow, ArtistFollowTile, CrossfadeSliderRow, DeviceConnectRow, EqPresetChips, GenreShareBars, LyricLineRow, NowPlayingMiniBar,
  PlaylistMosaicTile, QueueMoveRow, SleepAfterChips, TrackListRow,
} from "@goatui/react";

export const MUSIC_DEMOS_EXTRA3: Record<string, () => React.ReactElement> = {
  "now-playing-mini-bar": () => { const [p, setP] = React.useState(true); return <div className="flex w-full max-w-md flex-col gap-3"><NowPlayingMiniBar track="Slow Harbor" artist="Mira Vale" playing={p} position={65} duration={220} onPlayPause={() => setP(!p)} /><NowPlayingMiniBar track="Glass Roads" artist="Orin Hale" playing={false} position={0} duration={198} /></div>; },
  "track-list-row": () => <div className="flex w-full max-w-md flex-col"><TrackListRow track="Glass Roads" artist="Orin Hale" length="3:42" explicit download="done" playing /><TrackListRow track="Night Ferry" artist="Mira Vale" length="4:01" download={40} /><TrackListRow track="Paper Moons" artist="The Low Tides" length="2:58" explicit /><TrackListRow track="Slow Harbor" artist="Mira Vale" length="3:40" download="done" /></div>,
  "playlist-mosaic-tile": () => <div className="flex flex-wrap gap-3"><PlaylistMosaicTile name="Morning Drive" tracks={42} owner="You" covers={["M", "D", "R", "V"]} /><PlaylistMosaicTile name="Rainy Focus" tracks={1} owner="Mira Vale" covers={["R", "F", "A", "I"]} /></div>,
  "queue-move-row": () => { const [q, setQ] = React.useState(["Glass Roads", "Night Ferry", "Paper Moons", "Slow Harbor"]); const mv = (i: number, d: number) => { const n = [...q]; [n[i], n[i + d]] = [n[i + d], n[i]]; setQ(n); }; return <div className="flex w-full max-w-md flex-col">{q.map((t, i) => <QueueMoveRow key={t} track={t} artist="Various" index={i + 1} total={q.length} onMoveUp={() => mv(i, -1)} onMoveDown={() => mv(i, 1)} onRemove={() => setQ(q.filter((x) => x !== t))} />)}</div>; },
  "lyric-line-row": () => <div className="flex flex-col"><LyricLineRow time="1:02" line="We drove the coast road home" state="past" /><LyricLineRow time="1:07" line="Salt on the glass and the radio low" state="past" /><LyricLineRow time="1:12" line="Every light along the harbor knew your name" state="current" /><LyricLineRow time="1:19" line="Hold the wheel, I will hold the map" state="upcoming" /><LyricLineRow time="1:25" line="We are nowhere and it is enough" state="upcoming" /></div>,
  "eq-preset-chips": () => <EqPresetChips defaultValue="bass" presets={[{ id: "flat", label: "Flat", bands: [2, 2, 2, 2, 2] }, { id: "bass", label: "Bass boost", bands: [4, 3, 2, 1, 1] }, { id: "vocal", label: "Vocal", bands: [1, 2, 4, 3, 1] }, { id: "treble", label: "Treble", bands: [1, 1, 2, 3, 4] }]} />,
  "sleep-after-chips": () => <div className="flex flex-col gap-4"><SleepAfterChips /><SleepAfterChips defaultValue="30" remaining={12} /></div>,
  "artist-follow-tile": () => <div className="flex w-full max-w-sm flex-col gap-2"><ArtistFollowTile artist="Mira Vale" listeners={2400000} /><ArtistFollowTile artist="Orin Hale" listeners={18500} defaultFollowing /><ArtistFollowTile artist="The Low Tides" listeners={840} /></div>,
  "album-track-row": () => <div className="flex w-full max-w-md flex-col"><AlbumTrackRow number={1} track="Slow Harbor" length="3:40" plays="4.1M" /><AlbumTrackRow number={2} track="Night Ferry" length="4:01" plays="1.2M" playing /><AlbumTrackRow number={3} track="Salt Glass" length="2:55" plays="860K" /><AlbumTrackRow number={4} track="Coast Road" length="5:12" plays="640K" /></div>,
  "crossfade-slider-row": () => <div className="flex w-full max-w-md flex-col gap-3"><CrossfadeSliderRow defaultSeconds={6} /><CrossfadeSliderRow /></div>,
  "genre-share-bars": () => <GenreShareBars period="Last 30 days" genres={[{ genre: "Indie", percent: 38 }, { genre: "Soul", percent: 27 }, { genre: "Jazz", percent: 18 }, { genre: "Electronic", percent: 11 }, { genre: "Folk", percent: 6 }]} />,
  "device-connect-row": () => <div className="flex w-full max-w-md flex-col gap-2"><DeviceConnectRow name="Living room speaker" kind="speaker" state="connected" onDisconnect={() => {}} /><DeviceConnectRow name="Anya's phone" kind="phone" state="available" onConnect={() => {}} /><DeviceConnectRow name="Car stereo" kind="car" state="connecting" /><DeviceConnectRow name="Bedroom TV" kind="tv" state="unavailable" /></div>,
};
