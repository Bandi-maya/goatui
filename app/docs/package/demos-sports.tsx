"use client";

import * as React from "react";
import {
  FixtureCard, FixtureList, GameClock, KnockoutBracket, LineupPitch, LiveScoreStrip, PlayByPlayFeed, PlayerStatRow,
  StandingsTable, TeamFormChips, WinProbabilityBar,
} from "@goatui/react";

const XI = [
  { id: "1", name: "Ruiz", number: 1, line: 0, x: 0.5 },
  { id: "2", name: "Okoro", number: 2, line: 1, x: 0.9 }, { id: "3", name: "Silva", number: 4, line: 1, x: 0.65 }, { id: "4", name: "Berg", number: 5, line: 1, x: 0.35 }, { id: "5", name: "Mori", number: 3, line: 1, x: 0.1 },
  { id: "6", name: "Dale", number: 8, line: 2, x: 0.75 }, { id: "7", name: "Kane", number: 6, line: 2, x: 0.5 }, { id: "8", name: "Pires", number: 10, line: 2, x: 0.25 },
  { id: "9", name: "Hale", number: 7, line: 3, x: 0.85 }, { id: "10", name: "Odom", number: 9, line: 3, x: 0.5 }, { id: "11", name: "Cruz", number: 11, line: 3, x: 0.15 },
];
const Pitch = () => { const [s, setS] = React.useState<string | null>("10"); return <LineupPitch players={XI} lines={4} formation="4-3-3" selectedId={s} onPlayerSelect={setS} />; };

export const SPORTS_DEMOS: Record<string, () => React.ReactElement> = {
  "fixture-card": () => <div className="grid w-full max-w-md gap-2"><FixtureCard home={{ name: "Riverside", score: 2 }} away={{ name: "Harbor Town", score: 1 }} state="live" when="67'" competition="Premier Division" /><FixtureCard home={{ name: "Northgate", score: 0 }} away={{ name: "Eastfield", score: 3 }} state="final" competition="Premier Division" /><FixtureCard home={{ name: "Westham", code: "WES" }} away={{ name: "Dunmore", code: "DUN" }} state="upcoming" when="Sat 17:30" venue="Westham Park" /></div>,
  "standings-table": () => <StandingsTable className="w-full max-w-lg" qualify={2} relegate={1} highlightId="c" rows={[{ id: "a", team: "Riverside", played: 10, won: 7, drawn: 2, lost: 1, gf: 21, ga: 8 }, { id: "b", team: "Harbor Town", played: 10, won: 6, drawn: 2, lost: 2, gf: 17, ga: 9 }, { id: "c", team: "Northgate", played: 10, won: 4, drawn: 3, lost: 3, gf: 13, ga: 12 }, { id: "d", team: "Eastfield", played: 10, won: 3, drawn: 2, lost: 5, gf: 10, ga: 15 }, { id: "e", team: "Westham", played: 10, won: 1, drawn: 1, lost: 8, gf: 6, ga: 23 }]} />,
  "knockout-bracket": () => <KnockoutBracket className="w-full max-w-xl" rounds={[{ name: "Semi-finals", matches: [{ id: "s1", a: { name: "Riverside", score: 2 }, b: { name: "Westham", score: 0 } }, { id: "s2", a: { name: "Harbor Town", score: 1 }, b: { name: "Northgate", score: 1 } }] }, { name: "Final", matches: [{ id: "f", a: { name: "Riverside" } }] }]} />,
  "player-stat-row": () => <PlayerStatRow className="w-full max-w-md" name="Sam Odom" position="Forward" number={9} stats={[{ label: "Goals", value: 12, share: 1 }, { label: "Ast", value: 5, share: 0.5 }, { label: "Apps", value: 14, share: 0.9 }]} />,
  "live-score-strip": () => <LiveScoreStrip className="w-full max-w-md" games={[{ id: "1", home: "Riverside", away: "Harbor", homeScore: 2, awayScore: 1, status: "67'", live: true }, { id: "2", home: "Northgate", away: "Eastfield", homeScore: 0, awayScore: 3, status: "FT" }, { id: "3", home: "Westham", away: "Dunmore", status: "17:30" }, { id: "4", home: "Stone", away: "Marsh", homeScore: 1, awayScore: 1, status: "HT" }]} />,
  "fixture-list": () => <FixtureList className="w-full max-w-md" team="Riverside" fixtures={[{ id: "1", day: "Sat 23 Nov", time: "15:00", home: "Riverside", away: "Westham", homeScore: 3, awayScore: 0 }, { id: "2", day: "Sat 30 Nov", time: "17:30", home: "Harbor Town", away: "Riverside" }, { id: "3", day: "Sat 30 Nov", time: "15:00", home: "Stone", away: "Marsh" }, { id: "4", day: "Wed 4 Dec", time: "19:45", home: "Riverside", away: "Dunmore" }]} />,
  "lineup-pitch": () => <Pitch />,
  "play-by-play-feed": () => <PlayByPlayFeed className="w-full max-w-md" events={[{ id: "1", minute: "12'", kind: "chance", text: "Odom heads wide from a corner.", team: "Riverside" }, { id: "2", minute: "23'", kind: "goal", text: "Pires finishes low into the corner. 1-0.", team: "Riverside" }, { id: "3", minute: "41'", kind: "card", text: "Yellow card for a late tackle by Berg.", team: "Harbor" }, { id: "4", minute: "58'", kind: "sub", text: "Cruz comes on for Hale.", team: "Riverside" }, { id: "5", minute: "64'", kind: "goal", text: "Equaliser from a free kick. 1-1.", team: "Harbor" }]} />,
  "team-form-chips": () => <TeamFormChips recent={["L", "W", "W", "D", "W"]} />,
  "game-clock": () => <GameClock seconds={4020} running period="2nd half" added={3} />,
  "win-probability-bar": () => <WinProbabilityBar className="w-full max-w-md" home="Riverside" away="Harbor Town" homeWin={52} draw={26} awayWin={22} />,
};
