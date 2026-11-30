"use client";

import * as React from "react";
import {
  AppIconGrid, DeviceBatteryRow, FocusModeChips, LockClockBlock, NextEventWidget, NotificationBundleCard, NowPlayingWidget, QuickToggleGrid, ScreenTimeWidget,
  StepsGoalWidget, TempGlanceWidget, VerticalLevelSlider,
} from "@goatui/react";

export const PHONE_DEMOS: Record<string, () => React.ReactElement> = {
  "now-playing-widget": () => <NowPlayingWidget title="Slow Tide" artist="Mira Vale" position={65} duration={210} defaultPlaying />,
  "steps-goal-widget": () => <div className="flex flex-wrap gap-3"><StepsGoalWidget steps={6200} goal={8000} activeMinutes={34} distanceKm={4.6} /><StepsGoalWidget steps={8400} goal={8000} activeMinutes={52} distanceKm={6.1} /></div>,
  "temp-glance-widget": () => <div className="flex flex-wrap gap-3"><TempGlanceWidget place="Harbor Town" temp={18} condition="Light rain" high={21} low={14} rainChance={60} /><TempGlanceWidget place="Hill Station" temp={9} condition="Clear" high={12} low={3} /></div>,
  "next-event-widget": () => <div className="flex flex-col gap-3"><NextEventWidget title="Design review" time="10:30 to 11:00" place="Room 4" minutesUntil={25} moreToday={2} /><NextEventWidget title="Dentist" time="15:00 to 15:45" minutesUntil={-5} moreToday={0} /></div>,
  "device-battery-row": () => <DeviceBatteryRow devices={[{ id: "p", name: "Phone", percent: 82, charging: true }, { id: "b", name: "Buds", percent: 14 }, { id: "w", name: "Watch", percent: 57 }, { id: "c", name: "Case", percent: 90 }]} />,
  "quick-toggle-grid": () => <QuickToggleGrid toggles={[{ id: "w", label: "Wi-Fi", detail: "Home net", on: true }, { id: "b", label: "Bluetooth", on: true }, { id: "a", label: "Airplane" }, { id: "f", label: "Torch" }, { id: "r", label: "Rotation lock" }, { id: "d", label: "Hotspot" }]} />,
  "vertical-level-slider": () => <div className="flex gap-6"><VerticalLevelSlider label="Brightness" defaultValue={70} /><VerticalLevelSlider label="Volume" defaultValue={35} /></div>,
  "notification-bundle-card": () => <NotificationBundleCard app="Messages" notes={[{ id: "1", from: "Sam", text: "Are we still on for lunch?", when: "2 min" }, { id: "2", from: "Priya", text: "Sent you the file.", when: "9 min" }, { id: "3", from: "Group: Trip", text: "Who has the tickets?", when: "21 min" }, { id: "4", from: "Dev", text: "Call me when free.", when: "1 h" }]} />,
  "focus-mode-chips": () => <FocusModeChips modes={["Work", "Sleep", "Driving", "Reading"]} defaultValue="Work" />,
  "lock-clock-block": () => <LockClockBlock time="09:41" date="Friday 29 November" extra="Next alarm 07:00 tomorrow" />,
  "app-icon-grid": () => <AppIconGrid apps={[{ id: "m", label: "Mail", glyph: "Ma", badge: 3 }, { id: "c", label: "Camera", glyph: "Ca" }, { id: "n", label: "Notes", glyph: "No" }, { id: "g", label: "Maps", glyph: "Mp" }, { id: "t", label: "Chat", glyph: "Ch", badge: 128 }, { id: "p", label: "Photos", glyph: "Ph" }, { id: "s", label: "Music", glyph: "Mu" }, { id: "k", label: "Clock", glyph: "Ck" }]} />,
  "screen-time-widget": () => <ScreenTimeWidget apps={[{ id: "r", name: "Reader", minutes: 74 }, { id: "c", name: "Chat", minutes: 52 }, { id: "m", name: "Maps", minutes: 21 }, { id: "n", name: "Notes", minutes: 9 }]} yesterdayMinutes={190} />,
};
